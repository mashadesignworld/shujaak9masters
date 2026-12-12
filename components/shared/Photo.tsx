"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";

type Props = {
  src?: string;
  alt: string;
  sizes: string;
  className?: string;
  fit?: "cover" | "contain";
  tone?: "dark" | "light";
  /** Shown while no photo exists (or it fails to load). Pass an <AppIcon /> element. */
  fallback?: React.ReactNode;
  priority?: boolean;
};

/** next/image with a branded placeholder when the file is missing. The parent must set the size (e.g. aspect-[4/3]). */
export function Photo({ src, alt, sizes, className, fit = "cover", tone = "dark", fallback, priority }: Props) {
  const [failed, setFailed] = useState(false);
  const light = tone === "light";
  return (
    <div className={cn("relative overflow-hidden", light ? "bg-soft" : "bg-gradient-to-br from-brand-700 to-brand", className)}>
      {fallback && (
        <div className={cn("absolute inset-0 grid place-items-center [&>svg]:size-12", light ? "text-brand/25" : "text-white/30")}>
          {fallback}
        </div>
      )}
      {src && !failed && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={fit === "contain" ? "object-contain p-4" : "object-cover"}
        />
      )}
    </div>
  );
}
