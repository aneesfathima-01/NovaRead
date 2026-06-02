import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { TopNav } from "@/components/TopNav";

const plans = [
  { name: "Free", price: "$0", text: "Personal accessible reading basics.", features: ["5 documents", "Reader customization", "Browser text-to-speech", "Local AI previews"] },
  { name: "Pro", price: "$12", text: "AI-powered workspace for daily readers.", features: ["Unlimited documents", "OCR extraction", "AI notes and Q&A", "Exportable annotations"] },
  { name: "Team", price: "$29", text: "Collaboration, governance, and admin reporting.", features: ["Shared libraries", "Admin dashboard", "Usage controls", "Priority processing"] }
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-ink px-4 pb-20 pt-28 text-white">
      <TopNav />
      <section className="mx-auto max-w-6xl">
        <p className="text-center text-sm font-semibold text-cyan">Pricing</p>
        <h1 className="mx-auto mt-3 max-w-3xl text-center text-5xl font-extrabold leading-tight">Plans for every reading workload.</h1>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className="glass rounded-lg p-6">
              <h2 className="text-2xl font-bold">{plan.name}</h2>
              <p className="mt-4 text-white/64">{plan.text}</p>
              <p className="mt-6 text-4xl font-extrabold">{plan.price}<span className="text-base text-white/58">/mo</span></p>
              <ul className="mt-6 space-y-3 text-sm text-white/76">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2"><CheckCircle2 size={17} className="text-cyan" /> {feature}</li>
                ))}
              </ul>
              <Link href="/auth/signup" className="mt-6 block rounded-md bg-white px-4 py-3 text-center font-semibold text-ink">Choose {plan.name}</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
