import Link from "next/link";
import { Chrome } from "lucide-react";

export default function LoginPage() {
  return <AuthForm title="Welcome back" action="Login" switchText="Need an account?" switchHref="/auth/signup" />;
}

function AuthForm({ title, action, switchText, switchHref }: { title: string; action: string; switchText: string; switchHref: string }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top,#123b7a,#070813_48%,#05060d)] px-4">
      <section className="glass w-full max-w-md rounded-lg p-6 shadow-soft">
        <Link href="/" className="text-2xl font-extrabold">NovaRead</Link>
        <h1 className="mt-8 text-3xl font-extrabold">{title}</h1>
        <form className="mt-6 space-y-4">
          <label className="block text-sm text-white/68">Email<input className="mt-2 w-full rounded-md border border-white/12 bg-white/8 px-3 py-3 text-white outline-none" type="email" /></label>
          <label className="block text-sm text-white/68">Password<input className="mt-2 w-full rounded-md border border-white/12 bg-white/8 px-3 py-3 text-white outline-none" type="password" /></label>
          <Link href="/settings" className="block text-sm text-cyan">Forgot password?</Link>
          <button className="w-full rounded-md bg-white px-4 py-3 font-semibold text-ink">{action}</button>
          <button type="button" className="flex w-full items-center justify-center gap-2 rounded-md border border-white/12 px-4 py-3"><Chrome size={18} /> Continue with Google</button>
        </form>
        <p className="mt-6 text-sm text-white/64">{switchText} <Link className="text-cyan" href={switchHref}>Continue</Link></p>
      </section>
    </main>
  );
}
