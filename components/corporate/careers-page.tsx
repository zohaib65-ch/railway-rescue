import { MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface JobListing {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract";
}

const JOBS: JobListing[] = [
  { id: "1", title: "Senior Backend Engineer (Node.js)", department: "Engineering", location: "Berlin", type: "Full-time" },
  { id: "2", title: "Product Designer (B2B SaaS)", department: "Design", location: "Berlin / Remote", type: "Full-time" },
  { id: "3", title: "Railway Operations Specialist", department: "Operations", location: "Frankfurt", type: "Full-time" },
  { id: "4", title: "DevOps Engineer", department: "Engineering", location: "Berlin / Remote", type: "Full-time" },
  { id: "5", title: "Customer Success Manager (DACH)", department: "Sales", location: "München", type: "Full-time" },
];

export function CareersPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Join morail</h1>
        <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
          Help us build the future of railway operations and logistics technology in Germany and beyond.
        </p>
      </div>

      <div className="space-y-3">
        {JOBS.map((job) => (
          <Card key={job.id} className="hover:bg-muted/30 transition-colors">
            <CardContent className="p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold">{job.title}</h3>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm text-muted-foreground">
                  <span>{job.department}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</span>
                  <Badge variant="outline" className="text-xs">{job.type}</Badge>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="shrink-0">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center text-sm text-muted-foreground">
        <p>Don&apos;t see a role that fits? Send your CV to <a href="mailto:careers@morail.de" className="text-primary hover:underline">careers@morail.de</a></p>
      </div>
    </div>
  );
}
