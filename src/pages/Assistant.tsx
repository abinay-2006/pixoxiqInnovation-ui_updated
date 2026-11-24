import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bot, Loader2, PanelLeft } from 'lucide-react';
import Header from '@/components/Header';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import ChatPanel, { ChatHistoryList } from '@/components/chat/ChatPanel';
import { useChat, useChatStatus } from '@/hooks/use-chat';

// Full-page Pixpi AI with a conversation history sidebar
const AssistantPage = () => {
  const { data: status, isLoading } = useChatStatus();
  const chat = useChat(Boolean(status?.enabled));
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <main className="flex h-[100dvh] flex-col bg-background">
      <Header />
      <div className="container flex min-h-0 flex-1 flex-col px-4 pb-4 pt-24 sm:px-6 md:pt-28">
        {isLoading ? (
          <div className="flex flex-1 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : !status?.enabled ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center border border-primary/40 text-primary">
              <Bot className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-semibold">The assistant is not available right now</h1>
            <p className="max-w-md text-sm text-muted-foreground">
              Our AI assistant is currently offline. You can still reach the PIXOXIQ team through the contact form.
            </p>
            <Link to="/#contact" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:brightness-110">
              Contact us
            </Link>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 overflow-hidden rounded-lg border border-border bg-card">
            <aside className="hidden w-72 shrink-0 flex-col border-r border-border md:flex">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <Link to="/" className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="Back to website">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
                <p className="font-display text-sm font-semibold">Conversations</p>
              </div>
              <ChatHistoryList chat={chat} className="flex-1" />
            </aside>

            <section className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <button
                  type="button"
                  onClick={() => setHistoryOpen(true)}
                  className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground md:hidden"
                  aria-label="Show conversations"
                >
                  <PanelLeft className="h-5 w-5" />
                </button>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Bot className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h1 className="truncate font-display text-base font-semibold">{status.assistantName}</h1>
                  <p className="text-xs text-muted-foreground">Ask about our company, services, projects and more</p>
                </div>
              </div>
              <div className="min-h-0 flex-1">
                <div className="mx-auto flex h-full max-w-3xl flex-col">
                  <ChatPanel chat={chat} status={status} variant="page" autoFocus />
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      <Sheet open={historyOpen} onOpenChange={setHistoryOpen}>
        <SheetContent side="left" className="flex w-[300px] flex-col p-0">
          <SheetTitle className="border-b border-border px-4 py-3 text-sm">Conversations</SheetTitle>
          <ChatHistoryList chat={chat} onSelect={() => setHistoryOpen(false)} className="flex-1" />
        </SheetContent>
      </Sheet>
    </main>
  );
};

export default AssistantPage;
