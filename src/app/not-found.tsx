import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-accent text-primary">
        <FileQuestion className="size-7" aria-hidden />
      </span>
      <h1 className="text-2xl font-semibold text-secondary">Page not found</h1>
      <p className="max-w-sm text-sm text-muted-foreground">The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/dashboard" className={buttonVariants()}>Go to dashboard</Link>
    </main>
  );
}
