import { lazy, Suspense, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Bot, Loader2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useChat, useChatStatus } from '@/hooks/use-chat';

// Loaded on first open, so the markdown renderer does not weigh on the initial page load
const ChatPanel = lazy(() => import('./ChatPanel'));

// Pages where the floating launcher is not shown (the full assistant page has its own UI;
// the visiting card is a standalone, shareable card view).
const HIDDEN_ON = ['/assistant', '/visiting-card'];

// Floating Pixpi AI. Renders nothing unless an admin has enabled and configured
// the assistant, so the site looks exactly as before until then.
const ChatWidget = () => {
  const { pathname } = useLocation();
  const { data: status } = useChatStatus();
  const [open, setOpen] = useState(false);
  const chat = useChat(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (!status?.enabled || HIDDEN_ON.includes(pathname)) return null;

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={status.assistantName}
          className={cn(
            'fixed z-[60] overflow-hidden border-border bg-card shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200',
            // Full screen on phones, floating panel on larger screens
            'inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(640px,calc(100vh-8rem))] sm:w-[400px] sm:border'
          )}
        >
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center">
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
              </div>
            }
          >
            <ChatPanel chat={chat} status={status} variant="widget" onClose={() => setOpen(false)} autoFocus />
          </Suspense>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : `Chat with the ${status.assistantName}`}
        className={cn(
          'fixed bottom-5 right-5 z-[60] h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all duration-300 hover:scale-105 sm:bottom-6 sm:right-6',
          'shadow-[0_0_28px_hsl(82_100%_36%/0.45)] hover:shadow-[0_0_40px_hsl(82_100%_36%/0.6)]',
          open ? 'hidden sm:flex' : 'flex'
        )}
      >
        {open ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </button>
    </>
  );
};

export default ChatWidget;
