import { Link } from "@tanstack/react-router";

import { company } from "@/lib/site-data";

export function LogoMark({ className = "size-10", light = false }: { className?: string; light?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g className={light ? "fill-primary-light" : "fill-primary"}>
        <path d="M24 3l9 9-9 9-9-9z" />
        <path d="M12 15l9 9-9 9-9-9z" />
        <path d="M36 15l9 9-9 9-9-9z" />
        <path d="M24 27l9 9-9 9-9-9z" />
      </g>
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/"
      {...(onClick ? { onClick } : {})}
      className="flex min-w-0 items-center gap-3 xl:shrink-0"
      aria-label={`${company.brand} home`}
    >
      <LogoMark className="size-10 shrink-0 sm:size-11" />
      <span className="min-w-0">
        <span className="block font-logo text-xl leading-none text-foreground sm:text-2xl">
          {company.brand}
        </span>
        <span className="mt-1.5 block truncate text-xs xl:overflow-visible font-medium text-primary sm:text-[0.8125rem]">
          {company.tagline}
        </span>
      </span>
    </Link>
  );
}
