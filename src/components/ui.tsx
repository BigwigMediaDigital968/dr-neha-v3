import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode, SVGProps } from "react";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx("mx-auto w-full max-w-7xl px-5 md:px-8", className)}>{children}</div>;
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "mint" | "outline" | "ghost" | "white";
  arrow?: boolean;
  className?: string;
  external?: boolean;
};

export function Button({ href, children, variant = "primary", arrow, className, external }: BtnProps) {
  const styles = {
    primary: "bg-forest-700 text-white hover:bg-forest-800",
    mint: "bg-mint-300 text-forest-950 hover:bg-mint-200",
    white: "bg-white text-ink hover:bg-mint-50",
    outline: "border border-ink/15 bg-white text-ink hover:border-ink/35",
    ghost: "border border-white/30 text-white hover:bg-white/10",
  }[variant];
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={clsx(
        "press group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl px-5 text-[15px] font-semibold",
        styles,
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          className="size-4 transition-transform duration-300 ease-(--ease-spring) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden
        />
      )}
    </a>
  );
}

/** Small pill label, as in the references ("DOCTORS", "DEPARTMENTS"). */
export function Tag({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em]",
        dark ? "bg-white/10 text-mint-300" : "bg-mint-100 text-forest-700",
        className,
      )}
    >
      <span className={clsx("size-1.5 rounded-full", dark ? "bg-mint-300" : "bg-forest-600")} aria-hidden />
      {children}
    </span>
  );
}

export function H2({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={clsx("display text-[clamp(2rem,4.2vw,3.25rem)] font-semibold", className)}>
      {children}
    </h2>
  );
}

export function Photo({
  src,
  alt,
  className,
  imgClassName,
  priority,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={clsx(!/\b(absolute|fixed)\b/.test(className ?? "") && "relative", "overflow-hidden bg-mint-50", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={clsx("absolute inset-0 size-full object-cover", imgClassName)}
      />
      {children}
    </div>
  );
}

/* Brand icons (lucide no longer ships these). */
type IconProps = SVGProps<SVGSVGElement>;
export const WhatsAppIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.86 9.86 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.32-1.96 1.37-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.66-4.11-.13-.18-1.11-1.48-1.11-2.82s.7-2 .95-2.27c.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.24.56.79 1.94.86 2.08.07.14.11.3.02.48-.09.18-.14.3-.27.46l-.41.48c-.14.14-.28.29-.12.56.16.27.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.58.75 1.85.88.27.14.45.2.52.32.06.11.06.66-.18 1.32Z" />
  </svg>
);
export const LinkedInIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9.75h4V21H3V9.75ZM9.5 9.75h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.65V21h-4V9.75Z" />
  </svg>
);
export const InstagramIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);
export const YouTubeIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
  </svg>
);
export const FacebookIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.55V4.63A20.7 20.7 0 0 0 14.25 4.5c-2.24 0-3.78 1.37-3.78 3.88v2.18H7.94v2.94h2.53V21h3.03Z" />
  </svg>
);
