import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp,
  Bot,
  Check,
  Copy,
  ExternalLink,
  FileText,
  History,
  Loader2,
  Maximize2,
  MessageSquarePlus,
  RefreshCw,
  Square,
  Trash2,
  X,
  AlertCircle,
  Mail,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { chatEmail, EMAIL_PATTERN, type ChatConversation, type ChatMessage, type ChatStatus } from '@/lib/chatApi';
import type { ChatController } from '@/hooks/use-chat';
import { copyText } from '@/lib/clipboard';
import ChatMarkdown from './ChatMarkdown';
import UsageIndicator from './UsageIndicator';

const timeLabel = (iso: string) => {
  const d = new Date(iso);
  const diff = Date.now() - d.getTime();
  if (diff < 60_000) return 'just now';
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} min ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)} h ago`;
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
};

// ---------- Conversation history ----------

export const ChatHistoryList = ({
  chat,
  onSelect,
  className,
}: {
  chat: ChatController;
  onSelect?: () => void;
  className?: string;
}) => (
  <div className={cn('flex min-h-0 flex-col', className)}>
    <button
      type="button"
      onClick={() => {
        chat.newConversation();
        onSelect?.();
      }}
      className="mx-3 mt-3 flex items-center justify-center gap-2 border border-primary/40 bg-primary/10 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      <MessageSquarePlus className="h-4 w-4" /> New conversation
    </button>
    <p className="px-4 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Recent</p>
    <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
      {chat.loadingList && !chat.conversations.length ? (
        <div className="flex justify-center py-6">
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        </div>
      ) : chat.conversations.length === 0 ? (
        <p className="px-2 py-4 text-xs text-muted-foreground">Your conversations will appear here.</p>
      ) : (
        chat.conversations.map((c: ChatConversation) => (
          <div
            key={c.id}
            className={cn(
              'group flex items-center gap-2 px-2 py-2 text-sm transition-colors',
              c.id === chat.conversationId ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
            )}
          >
            <button
              type="button"
              className="min-w-0 flex-1 text-left"
              onClick={() => {
                chat.openConversation(c.id);
                onSelect?.();
              }}
            >
              <span className="block truncate">{c.title}</span>
              <span className="block text-[11px] text-muted-foreground/80">{timeLabel(c.lastMessageAt)}</span>
            </button>
            <button
              type="button"
              onClick={() => chat.deleteConversation(c.id)}
              className="rounded p-1 text-muted-foreground opacity-100 transition hover:bg-destructive/15 hover:text-destructive sm:opacity-0 sm:group-hover:opacity-100"
              aria-label={`Delete conversation ${c.title}`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))
      )}
    </div>
  </div>
);

// ---------- Messages ----------

const TypingDots = () => (
  <span className="inline-flex items-center gap-1 py-1" aria-label="Assistant is typing">
    {[0, 1, 2].map((i) => (
      <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" style={{ animationDelay: `${i * 0.15}s` }} />
    ))}
  </span>
);

// Sources the answer actually cites ([1], [2]...). Live company data (e.g. the services list)
// is given to the model with every question, so uncited sources are not shown.
const citedSources = (message: ChatMessage) => {
  const cited = new Set([...message.content.matchAll(/\[(\d{1,2})\]/g)].map((m) => Number(m[1])));
  return (message.sources || []).map((source, i) => ({ source, n: i + 1 })).filter((s) => cited.has(s.n));
};

const AssistantMessage = ({
  message,
  isLast,
  canRegenerate,
  onRegenerate,
}: {
  message: ChatMessage;
  isLast: boolean;
  canRegenerate: boolean;
  onRegenerate: () => void;
}) => {
  const [copied, setCopied] = useState(false);
  const sources = citedSources(message);
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center bg-primary/15 text-primary">
        <Bot className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        {message.content ? <ChatMarkdown content={message.content} /> : message.pending ? <TypingDots /> : null}

        {message.error && (
          <div className="mt-1 flex flex-wrap items-center gap-2 border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-red-300">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span className="flex-1">{message.error}</span>
            {canRegenerate && (
              <button type="button" onClick={onRegenerate} className="font-medium text-foreground underline underline-offset-2">
                Retry
              </button>
            )}
          </div>
        )}
        {message.interrupted && <p className="mt-1 text-[11px] italic text-muted-foreground">Response stopped</p>}

        {!message.pending && sources.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {sources.map(({ source, n }) => (
              <span
                key={n}
                title={source.category}
                className="inline-flex max-w-full items-center gap-1 rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-[11px] text-muted-foreground"
              >
                <FileText className="h-3 w-3 shrink-0 text-primary" />
                <span className="truncate">
                  [{n}] {source.title}
                </span>
              </span>
            ))}
          </div>
        )}

        {!message.pending && message.content && (
          <div className="mt-1.5 flex items-center gap-1 text-muted-foreground">
            <button
              type="button"
              onClick={async () => {
                if (await copyText(message.content)) {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }
              }}
              className="rounded p-1.5 transition hover:bg-secondary hover:text-foreground"
              aria-label="Copy response"
              title="Copy"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
            {isLast && canRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                className="rounded p-1.5 transition hover:bg-secondary hover:text-foreground"
                aria-label="Regenerate response"
                title="Regenerate"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const MessageList = ({ chat, status }: { chat: ChatController; status: ChatStatus }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);
  const { messages } = chat;

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const lastIndex = messages.length - 1;

  return (
    <div
      ref={scrollRef}
      onScroll={(e) => {
        const el = e.currentTarget;
        stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
      }}
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4"
      aria-live="polite"
    >
      {chat.loadingConversation ? (
        <div className="flex h-full items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
        </div>
      ) : messages.length === 0 ? (
        <div className="flex h-full flex-col justify-end gap-4 pb-2">
          <div className="flex gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center bg-primary/15 text-primary">
              <Bot className="h-4 w-4" />
            </div>
            <div className="text-sm leading-relaxed text-foreground/90">{status.welcomeMessage}</div>
          </div>
          {status.suggestedQuestions.length > 0 && (
            <div className="flex flex-wrap gap-2 pl-10">
              {status.suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => chat.send(q)}
                  className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-left text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {messages.map((m, i) =>
            m.role === 'user' ? (
              <div key={m.id} className="flex justify-end">
                <div className="max-w-[85%] whitespace-pre-wrap break-words border border-primary/25 bg-primary/10 px-3.5 py-2 text-sm">
                  {m.content}
                </div>
              </div>
            ) : (
              <AssistantMessage
                key={m.id}
                message={m}
                isLast={i === lastIndex}
                canRegenerate={i === lastIndex && !chat.streaming && Boolean(chat.conversationId)}
                onRegenerate={chat.regenerate}
              />
            )
          )}
        </div>
      )}
      {chat.error && <p className="mt-3 bg-destructive/10 px-3 py-2 text-xs text-red-300">{chat.error}</p>}
    </div>
  );
};

// ---------- Composer ----------

const Composer = ({ chat, status, autoFocus }: { chat: ChatController; status: ChatStatus; autoFocus?: boolean }) => {
  const [text, setText] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);
  const max = status.maxMessageLength || 2000;
  const tooLong = text.length > max;

  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [text]);

  const submit = () => {
    if (!text.trim() || tooLong || chat.streaming) return;
    chat.send(text);
    setText('');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="border-t border-border/70 px-3 pb-3 pt-3">
      <div
        className={cn(
          'flex items-end gap-2 border bg-secondary/60 px-3 py-2 transition-colors focus-within:border-primary/70',
          tooLong ? 'border-red-500/70' : 'border-border'
        )}
      >
        <textarea
          ref={ref}
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask about PIXOXIQ…"
          aria-label="Message"
          className="max-h-40 min-h-[24px] flex-1 resize-none bg-transparent py-1 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
        />
        {chat.streaming ? (
          <button
            type="button"
            onClick={chat.stop}
            className="flex h-8 w-8 shrink-0 items-center justify-center bg-foreground text-background transition hover:opacity-80"
            aria-label="Stop generating"
          >
            <Square className="h-3.5 w-3.5 fill-current" />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={!text.trim() || tooLong}
            className="flex h-8 w-8 shrink-0 items-center justify-center bg-primary text-primary-foreground transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Send message"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </div>
      <div className="mt-1.5 flex items-center justify-between gap-2 px-1 text-[10.5px] text-muted-foreground/80">
        <span>AI answers can be inaccurate. Please confirm important details with our team.</span>
        {text.length > max * 0.8 && <span className={cn('shrink-0', tooLong && 'text-destructive')}>{text.length}/{max}</span>}
      </div>
    </div>
  );
};

// ---------- Email gate ----------

const EmailGate = ({ onSubmit, autoFocus }: { onSubmit: (email: string) => void; autoFocus?: boolean }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(value)) {
      setError('Please enter a valid email address.');
      return;
    }
    onSubmit(value);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto px-6 py-8">
      <div className="mx-auto w-full max-w-sm text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-primary/15 text-primary">
          <Mail className="h-6 w-6" />
        </div>
        <h3 className="font-display text-lg font-semibold">Before we start</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Please share your email so our team can follow up on your questions if needed.
        </p>
        <form onSubmit={submit} noValidate className="mt-5 space-y-3 text-left">
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            autoFocus={autoFocus}
            autoComplete="email"
            placeholder="you@company.com"
            aria-label="Email address"
            aria-invalid={Boolean(error)}
            className={cn(
              'w-full border bg-secondary/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary/70 focus:outline-none',
              error ? 'border-red-500/70' : 'border-border'
            )}
          />
          {error && <p className="text-xs text-destructive">{error}</p>}
          <button
            type="submit"
            className="w-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:brightness-110"
          >
            Start chatting
          </button>
        </form>
      </div>
    </div>
  );
};

// ---------- Panel ----------

interface ChatPanelProps {
  chat: ChatController;
  status: ChatStatus;
  /** Floating widget: shows its own header with history, expand and close controls */
  variant: 'widget' | 'page';
  onClose?: () => void;
  autoFocus?: boolean;
}

const ChatPanel = ({ chat, status, variant, onClose, autoFocus }: ChatPanelProps) => {
  const [showHistory, setShowHistory] = useState(false);
  const [email, setEmail] = useState<string | null>(() => chatEmail.get());

  return (
    <div className="relative flex h-full min-h-0 flex-col">
      {variant === 'widget' && (
        <div className="flex items-center gap-2 border-b border-border/70 px-3 py-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center bg-primary/15 text-primary">
            <Bot className="h-5 w-5" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-card" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-semibold">{status.assistantName}</p>
            <p className="text-[11px] text-muted-foreground">Virtual assistant</p>
          </div>
          <button
            type="button"
            onClick={() => setShowHistory((s) => !s)}
            className={cn('p-2 transition hover:bg-secondary hover:text-foreground', showHistory ? 'text-primary' : 'text-muted-foreground')}
            aria-label="Conversation history"
            title="History"
          >
            <History className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={chat.newConversation}
            className="p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            aria-label="New conversation"
            title="New conversation"
          >
            <MessageSquarePlus className="h-4 w-4" />
          </button>
          <a
            href="https://pixpi-pixoxiq.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            aria-label="Talk with our agent (opens in new tab)"
            title="Talk with our agent"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
          <Link
            to="/assistant"
            onClick={onClose}
            className="hidden p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground sm:block"
            aria-label="Open full screen"
            title="Open full screen"
          >
            <Maximize2 className="h-4 w-4" />
          </Link>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {email ? (
        <>
          <UsageIndicator />
          <MessageList chat={chat} status={status} />
          <Composer chat={chat} status={status} autoFocus={autoFocus} />
        </>
      ) : (
        <EmailGate
          autoFocus={autoFocus}
          onSubmit={(value) => {
            chatEmail.set(value);
            setEmail(value);
          }}
        />
      )}

      {variant === 'widget' && showHistory && email && (
        <div className="absolute inset-x-0 bottom-0 top-[57px] z-10 flex flex-col bg-card">
          <ChatHistoryList chat={chat} onSelect={() => setShowHistory(false)} className="flex-1" />
        </div>
      )}
    </div>
  );
};

export default ChatPanel;
