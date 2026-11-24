// Client for the Pixpi AI API (backend: /api/public/chat).
// Visitors are anonymous: the backend issues a random session token which is kept in
// localStorage and sent as X-Chat-Session, so each browser only sees its own conversations.
import { API_URL } from './api';

const CHAT_URL = `${API_URL}/public/chat`;
const SESSION_KEY = 'pixoxiq_chat_session';

export interface ChatStatus {
  enabled: boolean;
  assistantName: string;
  welcomeMessage: string;
  suggestedQuestions: string[];
  maxMessageLength: number;
}

export interface ChatSource {
  title: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: ChatSource[];
  interrupted?: boolean;
  createdAt?: string;
  /** Client-only: answer is still streaming */
  pending?: boolean;
  /** Client-only: generation failed with this message */
  error?: string;
}

export interface ChatConversation {
  id: string;
  title: string;
  messageCount: number;
  lastMessageAt: string;
  createdAt: string;
}

/** Messages counted against this visitor's cap in the rolling usage window */
export interface ChatUsage {
  used: number;
  limit: number;
  remaining: number;
  windowHours: number;
}

export class ChatApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

// localStorage can throw (private mode, blocked storage); fall back to memory for the tab
let memoryToken: string | null = null;
const storage = {
  get: () => {
    try {
      return localStorage.getItem(SESSION_KEY) || memoryToken;
    } catch {
      return memoryToken;
    }
  },
  set: (token: string) => {
    memoryToken = token;
    try {
      localStorage.setItem(SESSION_KEY, token);
    } catch {
      /* memory only */
    }
  },
  clear: () => {
    memoryToken = null;
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
  },
};

const EMAIL_KEY = 'pixoxiq_chat_email';
let memoryEmail: string | null = null;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const chatEmail = {
  get: (): string | null => {
    try {
      return localStorage.getItem(EMAIL_KEY) || memoryEmail;
    } catch {
      return memoryEmail;
    }
  },
  set: (email: string) => {
    memoryEmail = email;
    try {
      localStorage.setItem(EMAIL_KEY, email);
    } catch {
      /* memory only */
    }
  },
};

// Logged-in website account (set by AuthContext) so admins can see who asked
const readUserToken = (): string | null => {
  try {
    return localStorage.getItem('pixoxiq_user_token');
  } catch {
    return null;
  }
};

let sessionPromise: Promise<string> | null = null;

const getSession = async (): Promise<string> => {
  const existing = storage.get();
  if (existing) return existing;
  if (!sessionPromise) {
    sessionPromise = fetch(`${CHAT_URL}/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: chatEmail.get() || undefined }),
    })
      .then(async (res) => {
        const body = await res.json().catch(() => ({}));
        if (!res.ok || !body.data?.token) throw new ChatApiError(body.message || 'Could not start a chat session', res.status);
        storage.set(body.data.token);
        return body.data.token as string;
      })
      .finally(() => {
        sessionPromise = null;
      });
  }
  return sessionPromise;
};

const authedFetch = async (path: string, init: RequestInit = {}, retry = true): Promise<Response> => {
  const token = await getSession();
  const res = await fetch(`${CHAT_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'X-Chat-Session': token,
      ...(chatEmail.get() ? { 'X-Chat-Email': chatEmail.get()! } : {}),
      ...(readUserToken() ? { Authorization: `Bearer ${readUserToken()}` } : {}),
      ...init.headers,
    },
  });
  // Token rejected (e.g. storage tampered with): start a fresh session once
  if (res.status === 401 && retry) {
    storage.clear();
    return authedFetch(path, init, false);
  }
  return res;
};

const json = async <T>(res: Response): Promise<T> => {
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.success === false) throw new ChatApiError(body.message || `Request failed (${res.status})`, res.status);
  return body.data as T;
};

export interface StreamHandlers {
  onConversation?: (c: ChatConversation) => void;
  onSources?: (s: ChatSource[]) => void;
  onDelta?: (text: string) => void;
  onDone?: (message: ChatMessage, conversation: ChatConversation) => void;
  onError?: (message: string, conversation?: ChatConversation) => void;
}

// Reads the Server-Sent Events stream of an answer
const readStream = async (res: Response, h: StreamHandlers) => {
  if (!res.ok || !res.headers.get('content-type')?.includes('text/event-stream')) {
    const body = await res.json().catch(() => ({}));
    throw new ChatApiError(body.message || `Request failed (${res.status})`, res.status);
  }
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let finished = false;

  const dispatch = (block: string) => {
    let event = 'message';
    const data: string[] = [];
    block.split('\n').forEach((line) => {
      if (line.startsWith('event:')) event = line.slice(6).trim();
      else if (line.startsWith('data:')) data.push(line.slice(5).trimStart());
    });
    if (!data.length) return;
    let payload;
    try {
      payload = JSON.parse(data.join('\n'));
    } catch {
      return;
    }
    if (event === 'meta') h.onConversation?.(payload.conversation);
    else if (event === 'sources') h.onSources?.(payload);
    else if (event === 'delta') h.onDelta?.(payload.text);
    else if (event === 'done') {
      finished = true;
      h.onDone?.(payload.message, payload.conversation);
    } else if (event === 'error') {
      finished = true;
      h.onError?.(payload.message, payload.conversation);
    }
  };

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');
    let idx;
    while ((idx = buffer.indexOf('\n\n')) !== -1) {
      dispatch(buffer.slice(0, idx));
      buffer = buffer.slice(idx + 2);
    }
  }
  if (buffer.trim()) dispatch(buffer);
  if (!finished) h.onError?.('The connection was interrupted. Please try again.');
};

export const chatApi = {
  status: async (): Promise<ChatStatus> => {
    const res = await fetch(`${CHAT_URL}/status`);
    return json<ChatStatus>(res);
  },
  usage: async () => json<ChatUsage>(await authedFetch('/usage')),
  conversations: async () => json<ChatConversation[]>(await authedFetch('/conversations')),
  conversation: async (id: string) =>
    json<{ conversation: ChatConversation; messages: ChatMessage[] }>(await authedFetch(`/conversations/${encodeURIComponent(id)}`)),
  deleteConversation: async (id: string) =>
    json<{ id: string }>(await authedFetch(`/conversations/${encodeURIComponent(id)}`, { method: 'DELETE' })),
  send: async (message: string, conversationId: string | null, handlers: StreamHandlers, signal?: AbortSignal) => {
    const res = await authedFetch('/messages', {
      method: 'POST',
      body: JSON.stringify({ message, ...(conversationId ? { conversationId } : {}) }),
      signal,
    });
    await readStream(res, handlers);
  },
  regenerate: async (conversationId: string, handlers: StreamHandlers, signal?: AbortSignal) => {
    const res = await authedFetch(`/conversations/${encodeURIComponent(conversationId)}/regenerate`, { method: 'POST', signal });
    await readStream(res, handlers);
  },
};
