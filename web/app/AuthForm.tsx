"use client";
import { useActionState } from "react";
import type { FormState } from "./actions";
import { tracks } from "@/lib/curriculum";

export function AuthForm({ mode, action }: { mode: "login" | "signup"; action: (s: FormState, f: FormData) => Promise<FormState> }) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className="stack">
      {mode === "signup" && <label>Your name<input name="name" required autoComplete="name" /></label>}
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Password<input name="password" type="password" required minLength={mode === "signup" ? 8 : undefined}
        autoComplete={mode === "signup" ? "new-password" : "current-password"} /></label>
      {mode === "signup" && (
        <label>Which track fits you best?
          <select name="track" defaultValue="">
            <option value="">I am not sure yet</option>
            {tracks.map((t) => <option key={t.id} value={t.id}>{t.id}. {t.name}</option>)}
          </select>
        </label>
      )}
      {state.error && <p className="error">{state.error}</p>}
      <button className="btn" disabled={pending}>{pending ? "Please wait…" : mode === "signup" ? "Create my free account" : "Log in"}</button>
    </form>
  );
}
