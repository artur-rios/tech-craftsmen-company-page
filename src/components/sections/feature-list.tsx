interface Feature {
  title: string;
  description: string;
}

export function FeatureList({ features }: { features: Feature[] }) {
  return (
    <div className="grid gap-px border border-border bg-border md:grid-cols-3">
      {features.map((feature, index) => (
        <div key={feature.title} className="bg-background-secondary p-8">
          <p className="font-heading text-sm font-bold text-foreground-muted">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-3 text-base font-semibold">{feature.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  );
}
