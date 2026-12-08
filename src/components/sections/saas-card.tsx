import { ExternalLink, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SaasCardProps {
  name: string;
  description: string;
  href?: string;
  comingSoon: boolean;
  comingSoonLabel: string;
  visitLabel: string;
}

export function SaasCard({
  name,
  description,
  href,
  comingSoon,
  comingSoonLabel,
  visitLabel,
}: SaasCardProps) {
  return (
    <div className="flex h-full flex-col border border-dashed border-border bg-background p-6">
      <div className="flex items-center justify-between">
        <div className="flex size-11 items-center justify-center border border-border text-foreground">
          <Package size={20} />
        </div>
        {comingSoon && (
          <Badge variant="outline" className="tracking-[0.12em] uppercase">
            {comingSoonLabel}
          </Badge>
        )}
      </div>
      <h3 className="mt-6 font-heading text-lg font-bold">{name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{description}</p>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
        >
          {visitLabel}
          <ExternalLink className="size-3.5" />
        </a>
      )}
    </div>
  );
}
