import { useState } from 'react';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { markAllRead, markRead } from '@/features/notifications/notificationsSlice';

const LEVEL_VARIANT = { info: 'secondary', success: 'success', warning: 'warning' } as const;

export function NotificationCenter() {
  const [open, setOpen] = useState(false);
  const items = useAppSelector((s) => s.notifications.items);
  const dispatch = useAppDispatch();
  const unread = items.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <Button variant="ghost" size="icon" aria-label="Notifications" onClick={() => setOpen((o) => !o)}>
        <Bell className="h-4 w-4" />
        {unread > 0 && (
          <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
            {unread}
          </span>
        )}
      </Button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-20 mt-2 w-80 rounded-lg border bg-card shadow-lg">
            <div className="flex items-center justify-between border-b px-4 py-2.5">
              <span className="text-sm font-semibold">Notifications</span>
              <button className="text-xs text-primary hover:underline" onClick={() => dispatch(markAllRead())}>
                Mark all read
              </button>
            </div>
            <ul className="max-h-80 overflow-auto">
              {items.map((n) => (
                <li
                  key={n.id}
                  onClick={() => dispatch(markRead(n.id))}
                  className={cn('cursor-pointer border-b px-4 py-3 last:border-0 hover:bg-accent', !n.read && 'bg-accent/40')}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{n.title}</span>
                    <Badge variant={LEVEL_VARIANT[n.level]}>{n.level}</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{n.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
