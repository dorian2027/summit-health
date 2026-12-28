import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/** Delay for a .reveal element, in milliseconds. */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const buttonStyles = {
  primary:
    "bg-linear-135 from-sun to-sun-deep text-white shadow-[0_12px_26px_rgb(232_128_74/0.35)]",
  ghost: "bg-white text-navy shadow-[inset_0_0_0_1.5px_var(--color-line)]",
};

export function Button({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonStyles;
  arrow?: boolean;
  className?: string;
}) {
  const cls = `group/btn inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-[26px] py-3.5 font-bold no-underline transition duration-250 ease-brand hover:-translate-y-0.5 active:scale-97 ${buttonStyles[variant]} ${className || "text-base"}`;
  const inner = (
    <>
      {children}
      {arrow && <Arrow className="group-hover/btn:translate-x-1" />}
    </>
  );
  // The application page needs a full page load so GoHighlevel's form script
  // always starts; outside links are plain links too.
  return href === "/application" || href.startsWith("http") ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`transition-transform duration-300 ease-brand ${className}`}>→</span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="reveal mb-3.5 inline-flex items-center gap-2 text-[0.78rem] font-bold tracking-[0.14em] text-sun-deep uppercase before:h-[3px] before:w-[22px] before:rounded-[3px] before:bg-linear-90 before:from-sun-soft before:to-sun before:content-['']">
      {children}
    </p>
  );
}

export const cardStyles =
  "relative overflow-hidden rounded-[22px] bg-white p-7 shadow-soft";

export function IconTile({ children }: { children: ReactNode }) {
  return (
    <div className="mb-[18px] grid size-[52px] place-items-center rounded-2xl bg-linear-135 from-ice-soft to-ice text-[1.1rem] font-extrabold text-navy">
      {children}
    </div>
  );
}

export function CtaBand({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <div className="reveal relative overflow-hidden rounded-[32px] bg-linear-135 from-navy to-navy-deep px-[clamp(24px,5vw,64px)] py-[clamp(36px,7vw,72px)] text-center text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -top-[180px] -right-[120px] size-[420px] animate-drift rounded-full bg-[radial-gradient(circle,rgb(244_160_107/0.45),transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[220px] -left-[160px] size-[420px] animate-drift rounded-full bg-[radial-gradient(circle,rgb(200_230_238/0.25),transparent_70%)] [animation-duration:18s]" />
      <div className="relative">
        <h2>{title}</h2>
        <p className="lead mx-auto text-white/80">{lead}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </div>
  );
}

export function Crumb({ page }: { page: string }) {
  return (
    <p className="mb-3 text-[0.88rem] text-muted">
      <Link href="/" className="font-semibold text-navy">Home</Link> / {page}
    </p>
  );
}

export const pageHero =
  "relative bg-[radial-gradient(900px_400px_at_90%_-20%,var(--color-sun-soft),transparent_60%)] bg-page pt-[clamp(48px,8vw,88px)]";
