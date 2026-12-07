import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Person } from "@/lib/data/people";

export function PersonCard({ name, role, bio, website, photo }: Person) {
  return (
    <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
      {/* Already sized for the page, and the container's file system is read-only: no optimizer cache. */}
      <Image
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={`Photo of ${name}`}
        unoptimized
        className="h-auto w-48 shrink-0 rounded-xl border border-border object-cover"
      />
      <div className="text-center sm:text-left">
        <h3
          className="text-2xl font-bold"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {name}
        </h3>
        <p className="mt-1 text-sm font-medium text-accent">{role}</p>
        <p className="mt-4 leading-relaxed text-foreground-muted">{bio}</p>
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-sm text-accent hover:underline"
        >
          {new URL(website).host}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
