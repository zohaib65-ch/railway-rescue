import Link from "next/link";
import { Train, ArrowRight, Shield, Clock, Users, BarChart3, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const FEATURES = [
  {
    icon: Shield,
    title: "Secure Bidding",
    description: "Enterprise-grade marketplace with customer reference locking, role-based access control, and immutable audit trails.",
  },
  {
    icon: Clock,
    title: "Real-Time Coordination",
    description: "10-minute concurrency locks, live network map, and instant notifications keep operations moving without collisions.",
  },
  {
    icon: Users,
    title: "Multi-Stakeholder",
    description: "Purpose-built workflows for publishing EVUs, bidding EVUs, WTU inspectors, and platform administrators.",
  },
  {
    icon: BarChart3,
    title: "Full Compliance",
    description: "Immutable audit logging of every action — from bids submitted to customer references accessed — for regulatory requirements.",
  },
  {
    icon: Zap,
    title: "Technical Services",
    description: "WTU marketplace for wagon inspections, brake tests, and minor repairs with proximity-based contractor matching.",
  },
  {
    icon: Globe,
    title: "Germany-Wide Network",
    description: "Schematic coverage of 20+ major German railway hubs from Hamburg to München with real-time stranded train visualization.",
  },
];

export function CorporateHomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Train className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                mor<span className="text-primary">ail</span>
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Railway Operations,{" "}
              <span className="text-primary">Simplified</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              The B2B SaaS platform for stranded train recovery, takeover bidding, and technical service coordination across the German railway network.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/login">
                <Button size="lg" className="text-base px-8">
                  B2B SaaS Portal Login
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <Link href="/corporate/freight-inquiry">
                <Button size="lg" variant="outline" className="text-base px-8">
                  Freight Inquiry
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight">
            Purpose-Built for Railway Operations
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Every feature designed for the unique requirements of German rail logistics and rescue coordination.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="bg-card/50 hover:bg-card transition-colors">
              <CardContent className="p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-base font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to streamline your railway operations?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Register your EVU or WTU organization and join the Germany-wide rescue network.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/register">
              <Button size="lg">Register Organization</Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">Sign In</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
