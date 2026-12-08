import { Code2, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SERVICE_ICON_MAP } from "@/lib/icon-map";

interface ServiceDetailProps {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
  technologies: string[];
  whatWeOfferLabel: string;
}

export function ServiceDetail({
  id,
  title,
  description,
  icon,
  details,
  technologies,
  whatWeOfferLabel,
}: ServiceDetailProps) {
  const Icon = SERVICE_ICON_MAP[icon] || Code2;

  return (
    <section id={id} className="scroll-mt-28">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="mb-5 flex size-12 items-center justify-center border border-foreground text-foreground">
            <Icon size={22} />
          </div>
          <h2 className="font-heading text-2xl font-bold">{title}</h2>
          <p className="mt-4 leading-relaxed text-foreground-muted">{description}</p>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-semibold tracking-[0.2em] text-foreground-muted uppercase">
            {whatWeOfferLabel}
          </h3>
          <ul className="space-y-3">
            {details.map((detail) => (
              <li key={detail} className="flex items-start gap-3 text-sm">
                <Check className="mt-0.5 size-4 shrink-0" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
          {technologies.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <Badge key={tech} variant="outline">
                  {tech}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
