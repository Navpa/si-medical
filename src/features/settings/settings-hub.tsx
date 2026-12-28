import Link from "next/link";
import { ArrowRight, Bell, Percent, Store, UserRound } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const SECTIONS = [
  { href: "/settings/profile", title: "My profile", description: "Your name, contact details and password.", icon: UserRound },
  { href: "/settings/store", title: "Store details", description: "Pharmacy name, GSTIN, drug license and address.", icon: Store },
  { href: "/settings/tax", title: "Tax & invoice", description: "GST configuration, invoice prefix and footer.", icon: Percent },
  { href: "/settings/notifications", title: "Notifications", description: "Low-stock, expiry and reminder preferences.", icon: Bell },
];

export function SettingsHub() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {SECTIONS.map(({ href, title, description, icon: Icon }) => (
        <Link key={href} href={href} className="group rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
          <Card className="h-full shadow-sm transition-shadow group-hover:shadow-md">
            <CardContent className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <Icon className="size-5" aria-hidden />
              </span>
              <div className="flex-1 space-y-1">
                <p className="font-semibold text-secondary">{title}</p>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
              <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden />
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
