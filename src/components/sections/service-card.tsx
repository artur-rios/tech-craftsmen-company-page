import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { SERVICE_ICON_MAP } from "@/lib/icon-map";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
}

export function ServiceCard({ title, description, icon, href }: ServiceCardProps) {
  const Icon = SERVICE_ICON_MAP[icon] || Code2;

  return (
    <Link
      href={href}
      className="group flex h-full flex-col border border-border bg-background p-6 transition-colors hover:border-foreground"
    >
      <div className="flex items-start justify-between">
        <div className="flex size-11 items-center justify-center border border-border text-foreground transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
          <Icon size={20} />
        </div>
        <ArrowUpRight className="size-4 text-foreground-muted transition-colors group-hover:text-foreground" />
      </div>
      <h3 className="mt-6 font-heading text-lg leading-snug font-bold">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{description}</p>
    </Link>
  );
}
