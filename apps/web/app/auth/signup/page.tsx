"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Chrome, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

type AuthResponse = {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
};

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await api<AuthResponse>("/auth/signup", {
        method: "POST",
        body: JSON.stringify({ name: trimmedName, email: normalizedEmail, password })
      });

      window.localStorage.setItem("novaread_token", response.token);
      window.localStorage.setItem("novaread_user", JSON.stringify(response.user));
      router.replace("/dashboard");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unable to create your account. Please check your details and try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top,#123b7a,#070813_48%,#05060d)] px-4">
      <section className="glass w-full max-w-md rounded-lg p-6 shadow-soft">
        <Link href="/" className="text-2xl font-extrabold">NovaRead</Link>
        <h1 className="mt-8 text-3xl font-extrabold">Create your workspace</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm text-white/68">
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-md border border-white/12 bg-white/8 px-3 py-3 text-white outline-none"
              autoComplete="name"
              minLength={2}
              required
            />
          </label>
          <label className="block text-sm text-white/68">
            Email
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-md border border-white/12 bg-white/8 px-3 py-3 text-white outline-none"
              type="email"
              autoComplete="email"
              required
            />
          </label>
          <label className="block text-sm text-white/68">
            Password
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-md border border-white/12 bg-white/8 px-3 py-3 text-white outline-none"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
          {error && <p className="rounded-md border border-red-300/30 bg-red-500/10 p-3 text-sm text-red-100">{error}</p>}
          <button disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-3 font-semibold text-ink disabled:opacity-65">
            {isSubmitting && <Loader2 size={18} className="animate-spin" />}
            {isSubmitting ? "Creating account" : "Sign up"}
          </button>
          <button type="button" className="flex w-full items-center justify-center gap-2 rounded-md border border-white/12 px-4 py-3"><Chrome size={18} /> Continue with Google</button>
        </form>
        <p className="mt-6 text-sm text-white/64">Already have an account? <Link className="text-cyan" href="/auth/login">Login</Link></p>
      </section>
    </main>
  );
}
