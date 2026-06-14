import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import type { Role } from '@/types';

/** Redirects to /login when there is no authenticated user. */
export function RequireAuth() {
  const user = useAppSelector((s) => s.auth.user);
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

/** Renders children only if the user's role is allowed; otherwise shows a notice. */
export function RequireRole({ allow }: { allow: Role[] }) {
  const user = useAppSelector((s) => s.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  if (!allow.includes(user.role)) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-lg font-semibold">403 — Not authorised</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          This page requires one of: {allow.join(', ')}. You are signed in as {user.role}.
        </p>
      </div>
    );
  }
  return <Outlet />;
}
