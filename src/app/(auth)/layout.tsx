import { CheckCircle2, Cross } from "lucide-react";
import { siteConfig } from "@/config/site";

const HIGHLIGHTS = [
  "Batch-wise stock with FEFO dispensing",
  "Expiry and low-stock alerts in real time",
  "GST-ready billing, purchases and returns",
  "Role-based access for your whole team",
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden flex-col justify-between overflow-hidden bg-secondary p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary">
            <Cross className="size-5" aria-hidden />
          </span>
          <span className="text-lg font-semibold">{siteConfig.name}</span>
        </div>
        <div className="max-w-md space-y-6">
          <h2 className="text-3xl leading-tight font-semibold">Run your pharmacy with complete stock confidence.</h2>
          <ul className="space-y-3">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-slate-200">
                <CheckCircle2 className="size-5 text-primary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-slate-400">© {siteConfig.name}. All rights reserved.</p>
        <div className="pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full bg-primary/20 blur-3xl" aria-hidden />
      </section>
      <main className="flex items-center justify-center bg-background p-6">{children}</main>
    </div>
  );
}
