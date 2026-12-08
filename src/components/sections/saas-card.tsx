import { ExternalLink, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { SaasProject } from "@/lib/data/saas";

export function SaasCard({ name, description, href, comingSoon }: SaasProject) {
  return (
    <Card className="h-full border-border bg-background">
      <CardHeader>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Package size={24} />
          </div>
          {comingSoon && (
            <Badge variant="outline" className="border-accent/30 text-accent">
              Coming soon
            </Badge>
          )}
        </div>
        <CardTitle
          className="text-lg"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-foreground-muted">
          {description}
        </CardDescription>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-sm text-accent hover:underline"
          >
            Visit {name}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </CardContent>
    </Card>
  );
}
