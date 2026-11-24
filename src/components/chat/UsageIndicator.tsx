import { AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useChatUsage } from '@/hooks/use-chat';

const SIZE = 44;
const STROKE = 4;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const tone = (pct: number) => {
  if (pct >= 95) return { ring: 'stroke-destructive', text: 'text-destructive', label: 'Almost out' };
  if (pct >= 80) return { ring: 'stroke-amber-500', text: 'text-amber-500', label: 'Running low' };
  return { ring: 'stroke-primary', text: 'text-primary', label: '' };
};

// Circular daily message usage for the current visitor. Data comes from GET /public/chat/usage,
// which uses the same counter the backend enforces the daily limit with.
const UsageIndicator = () => {
  const { data, isLoading, isError } = useChatUsage(true);

  if (isLoading) {
    return (
      <div className="flex items-center gap-3 border-b border-border/70 px-3 py-2" aria-busy="true">
        <div className="h-11 w-11 shrink-0 animate-pulse rounded-full bg-secondary" />
        <div className="space-y-1.5">
          <div className="h-3 w-28 animate-pulse rounded bg-secondary" />
          <div className="h-2.5 w-20 animate-pulse rounded bg-secondary" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex items-center gap-2 border-b border-border/70 px-3 py-2 text-xs text-muted-foreground">
        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
        Message usage is unavailable right now.
      </div>
    );
  }

  const limit = Math.max(0, data.limit);
  const used = Math.max(0, data.used);
  const remaining = Math.max(0, data.remaining);
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const t = tone(pct);
  const offset = CIRCUMFERENCE * (1 - pct / 100);

  return (
    <div className="flex items-center gap-3 border-b border-border/70 px-3 py-2">
      <div
        className="relative h-11 w-11 shrink-0"
        role="progressbar"
        aria-label="Daily AI message usage"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="-rotate-90">
          <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" strokeWidth={STROKE} className="stroke-secondary" />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            className={cn(t.ring, 'transition-[stroke-dashoffset,stroke] duration-700 ease-out')}
          />
        </svg>
        <span className={cn('absolute inset-0 flex items-center justify-center font-display text-[11px] font-bold', t.text)}>
          {pct}%
        </span>
      </div>

      <div className="min-w-0 flex-1 text-xs leading-tight">
        <p className="font-medium text-foreground">
          {limit > 0 ? (
            <>
              {used} / {limit} messages used
            </>
          ) : (
            'No message limit set'
          )}
        </p>
        <p className="mt-0.5 text-muted-foreground">
          <span className={cn(t.label && t.text)}>{remaining} remaining</span>
          {t.label && <span className={t.text}> · {t.label}</span>}
          <span> · resets over {data.windowHours}h</span>
        </p>
      </div>
    </div>
  );
};

export default UsageIndicator;
