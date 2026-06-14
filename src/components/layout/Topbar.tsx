import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { NotificationCenter } from './NotificationCenter';
import { ThemeToggle } from './ThemeToggle';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { logout } from '@/features/auth/authSlice';

export function Topbar() {
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();

  return (
    <header className="flex h-14 items-center justify-between border-b bg-card px-4">
      <span className="text-sm text-muted-foreground">Enterprise Dashboard — Demo</span>
      <div className="flex items-center gap-2">
        <NotificationCenter />
        <ThemeToggle />
        {user && (
          <div className="flex items-center gap-2 pl-2">
            <div className="text-right leading-tight">
              <div className="text-sm font-medium">{user.name}</div>
              <Badge variant="secondary">{user.role}</Badge>
            </div>
            <Button variant="ghost" size="icon" aria-label="Sign out" onClick={() => dispatch(logout())}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
