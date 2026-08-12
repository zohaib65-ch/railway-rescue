import Link from "next/link";
import { Train, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 mb-6">
        <Train className="h-8 w-8 text-primary" />
      </div>
      <h1 className="text-6xl font-bold tracking-tight text-foreground">404</h1>
      <p className="mt-2 text-lg text-muted-foreground">Page not found</p>
      <p className="mt-1 text-sm text-muted-foreground max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/app/dashboard">
          <Button>
            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Dashboard
          </Button>
        </Link>
        <Link href="/corporate">
          <Button variant="outline">morail Home</Button>
        </Link>
      </div>
    </div>
  );
}
