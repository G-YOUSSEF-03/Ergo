import type { FormEvent } from "react";
import Logo from "./Logo";

export default function Login({ onEnter }: { onEnter: () => void }) {
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onEnter(); // prototype: any entry works. Add real auth here.
  };
  return (
    <main className="screen login">
      <Logo className="logo" width={84} height={95} />
      <h1>Sign in to Ergo</h1>
      <p>Enter your details to continue.</p>
      <form onSubmit={submit}>
        <input type="email" placeholder="Email" autoComplete="email" aria-label="Email" />
        <input
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          aria-label="Password"
        />
        <button className="primary" type="submit">
          Sign in
        </button>
      </form>
      <button className="link" onClick={onEnter}>
        Continue without an account
      </button>
    </main>
  );
}
