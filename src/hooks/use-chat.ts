import { useCallback, useEffect, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ChatApiError, chatApi, type ChatConversation, type ChatMessage, type StreamHandlers } from '@/lib/chatApi';

// Assistant availability + texts (name, welcome message...). Hidden when disabled/unconfigured.
export const useChatStatus = () =>
  useQuery({ queryKey: ['chat-status'], queryFn: chatApi.status, staleTime: 5 * 60 * 1000, retry: 1, refetchOnWindowFocus: false });

const CHAT_USAGE_KEY = ['chat-usage'];

// Daily message usage for this visitor. Fetched only while the chat is open; refreshed after every reply.
export const useChatUsage = (active: boolean) =>
  useQuery({ queryKey: CHAT_USAGE_KEY, queryFn: chatApi.usage, enabled: active, staleTime: 60 * 1000, retry: 1, refetchOnWindowFocus: false });


const errorInfo = (err: unknown) => ({
  message: err instanceof Error ? err.message : '',
  status: err instanceof ChatApiError ? err.status : undefined,
});

const tempId = () =>`tmp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

/**
 * Conversation state for the chat UI: history list, active conversation, streaming answers.
 * @param active  load the conversation list only once the chat is actually opened
 */
export const useChat = (active: boolean) => {
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [loadingConversation, setLoadingConversation] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const loadedList = useRef(false);
  const queryClient = useQueryClient();

  const refreshList = useCallback(async () => {
    setLoadingList(true);
    try {
      setConversations(await chatApi.conversations());
    } catch {
      /* history is non-critical */
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    if (active && !loadedList.current) {
      loadedList.current = true;
      refreshList();
    }
  }, [active, refreshList]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const upsertConversation = (c?: ChatConversation) => {
    if (!c) return;
    setConversations((list) => [c, ...list.filter((x) => x.id !== c.id)]);
  };

  const updatePending = (fn: (m: ChatMessage) => ChatMessage) =>
    setMessages((list) => list.map((m) => (m.pending ? fn(m) : m)));

  // Runs a streaming request and fills the placeholder assistant message
  const stream = async (run: (h: StreamHandlers, signal: AbortSignal) => Promise<void>) => {
    const controller = new AbortController();
    abortRef.current = controller;
    setStreaming(true);
    setError(null);
    try {
      await run(
        {
          onConversation: (c) => {
            setConversationId(c.id);
            upsertConversation(c);
          },
          onSources: (sources) => updatePending((m) => ({ ...m, sources })),
          onDelta: (text) => updatePending((m) => ({ ...m, content: m.content + text })),
          onDone: (message, c) => {
            updatePending(() => message);
            upsertConversation(c);
          },
          onError: (message, c) => {
            updatePending((m) => ({ ...m, pending: false, error: message }));
            upsertConversation(c);
          },
        },
        controller.signal
      );
    } catch (err) {
      if (controller.signal.aborted) {
        updatePending((m) => (m.content ? { ...m, pending: false, interrupted: true } : { ...m, pending: false, error: 'Stopped' }));
      } else {
        const { message: raw } = errorInfo(err);
        const message = err instanceof TypeError ? 'Cannot reach the assistant. Check your connection and try again.' : raw || 'Something went wrong.';
        updatePending((m) => ({ ...m, pending: false, error: message }));
      }
    } finally {
      // A response that ended without done/error is never left spinning
      updatePending((m) => ({ ...m, pending: false }));
      setStreaming(false);
      // The server is the source of truth for usage (failed or aborted requests may still count)
      queryClient.invalidateQueries({ queryKey: CHAT_USAGE_KEY });
      if (abortRef.current === controller) abortRef.current = null;
    }
  };

  const send = useCallback(
    async (text: string) => {
      const message = text.trim();
      if (!message || streaming) return;
      setMessages((list) => [
        ...list.filter((m) => !m.error),
        { id: tempId(), role: 'user', content: message },
        { id: tempId(), role: 'assistant', content: '', pending: true },
      ]);
      await stream((h, signal) => chatApi.send(message, conversationId, h, signal));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [conversationId, streaming]
  );

  const regenerate = useCallback(async () => {
    if (!conversationId || streaming) return;
    setMessages((list) => {
      const next = [...list];
      if (next.length && next[next.length - 1].role === 'assistant') next.pop();
      return [...next, { id: tempId(), role: 'assistant', content: '', pending: true }];
    });
    await stream((h, signal) => chatApi.regenerate(conversationId, h, signal));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversationId, streaming]);

  const stop = useCallback(() => abortRef.current?.abort(), []);

  const newConversation = useCallback(() => {
    abortRef.current?.abort();
    setConversationId(null);
    setMessages([]);
    setError(null);
  }, []);

  const openConversation = useCallback(async (id: string) => {
    abortRef.current?.abort();
    setConversationId(id);
    setMessages([]);
    setError(null);
    setLoadingConversation(true);
    try {
      const data = await chatApi.conversation(id);
      setMessages(data.messages);
    } catch (err) {
      const { message, status } = errorInfo(err);
      setError(message || 'Could not load the conversation');
      if (status === 404) setConversations((list) => list.filter((c) => c.id !== id));
    } finally {
      setLoadingConversation(false);
    }
  }, []);

  const deleteConversation = useCallback(
    async (id: string) => {
      try {
        await chatApi.deleteConversation(id);
        setConversations((list) => list.filter((c) => c.id !== id));
        if (id === conversationId) newConversation();
      } catch (err) {
        setError(errorInfo(err).message || 'Could not delete the conversation');
      }
    },
    [conversationId, newConversation]
  );

  return {
    conversations,
    conversationId,
    messages,
    loadingList,
    loadingConversation,
    streaming,
    error,
    send,
    stop,
    regenerate,
    newConversation,
    openConversation,
    deleteConversation,
    refreshList,
  };
};

export type ChatController = ReturnType<typeof useChat>;
