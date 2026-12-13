import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export function Protected({ children }: { children: ReactNode }) {
  const isAuthed = useAuthStore((s) => s.isAuthed);
  const loading = useAuthStore((s) => s.loading);

  if (loading) return <p>Loading...</p>;
  if (!isAuthed) return <Navigate to="/login" replace />;
  return <>{children}</>;
}