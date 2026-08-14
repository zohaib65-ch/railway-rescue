"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const links = [
  ["Home", "/corporate"],
  ["Freight Inquiry", "/corporate/freight-inquiry"],
  ["Careers", "/corporate/careers"],
] as const;

export function CorporateMobileNav() {
  const [open, setOpen] = useState(false);
  return <Sheet open={open} onOpenChange={setOpen}><Button size="icon" variant="ghost" className="md:hidden" aria-label="Open site navigation" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></Button><SheetContent side="right" className="w-72"><SheetHeader><SheetTitle>morail</SheetTitle></SheetHeader><nav className="mt-8 flex flex-col gap-1">{links.map(([label, href]) => <Link href={href} key={href} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted" onClick={() => setOpen(false)}>{label}</Link>)}<Link href="/login" className="mt-4"><Button className="w-full">B2B Portal Login</Button></Link></nav></SheetContent></Sheet>;
}
