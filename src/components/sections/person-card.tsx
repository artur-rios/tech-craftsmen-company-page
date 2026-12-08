import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Person } from "@/lib/data/people";

interface PersonCardProps extends Person {
  role: string;
  bio: string;
  photoAlt: string;
}

export function PersonCard({ name, role, bio, website, photo, photoAlt }: PersonCardProps) {
  return (
    <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
      {/* Already sized for the page, and the container's file system is read-only: no optimizer cache. */}
      <Image
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={photoAlt}
        unoptimized
        className="h-auto w-48 shrink-0 border border-border object-cover grayscale"
      />
      <div className="text-center sm:text-left">
        <h3 className="font-heading text-2xl font-bold">{name}</h3>
        <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-foreground-muted uppercase">
          {role}
        </p>
        <p className="mt-4 leading-relaxed text-foreground-muted">{bio}</p>
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
        >
          {new URL(website).host}
          <ExternalLink className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
