import Link from "next/link";
import { Train } from "lucide-react";
import { CorporateMobileNav } from "@/components/corporate/corporate-mobile-nav";

export default function CorporateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Corporate Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/corporate" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Train className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              mor<span className="text-primary">ail</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/corporate" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <Link href="/corporate/freight-inquiry" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Freight Inquiry
            </Link>
            <Link href="/corporate/careers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Careers
            </Link>
            <Link
              href="/login"
              className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              B2B Portal Login
            </Link>
          </nav>
          <CorporateMobileNav />
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Corporate Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
                <Train className="h-3 w-3 text-primary-foreground" />
              </div>
              <span className="text-sm font-semibold">
                mor<span className="text-primary">ail</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} morail GmbH. All rights reserved. Railway operations & logistics.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
