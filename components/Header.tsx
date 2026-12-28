"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "@/public/assets/logo-horizontal.png";
import { Button } from "./ui";

const links = [
  { href: "/#story", label: "My story" },
  { href: "/programs", label: "Programs" },
  { href: "/#how", label: "How it works" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const bar = "block h-0.5 w-5 rounded-sm bg-navy transition duration-350 ease-brand";

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[border-color,box-shadow] duration-300 ${scrolled ? "border-line shadow-[0_6px_24px_rgb(28_33_73/0.06)]" : "border-transparent"}`}
    >
      {/* The blur sits on its own layer so it doesn't trap the mobile menu */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-page/82 backdrop-blur-[14px] backdrop-saturate-180" />
      <nav aria-label="Main" className="wrap flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="Summit Health home">
          <Image src={logo} alt="Summit Health, Nutrition and Functional Medicine" sizes="120px" className="h-10 w-auto" loading="eager" />
        </Link>
        {pathname !== "/thank-you" && (
          <>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen(!open)}
              className="inline-flex size-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-[14px] bg-white shadow-[inset_0_0_0_1.5px_var(--color-line)] nav:hidden"
            >
              <span className={`${bar} ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`${bar} ${open ? "opacity-0" : ""}`} />
              <span className={`${bar} ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </button>
            <div
              id="site-nav"
              onClick={() => setOpen(false)}
              className={`flex max-nav:absolute max-nav:inset-x-0 max-nav:top-[72px] max-nav:flex-col max-nav:gap-1.5 max-nav:border-b max-nav:border-line max-nav:bg-white max-nav:px-5 max-nav:pt-3 max-nav:pb-6 max-nav:shadow-soft max-nav:transition-all max-nav:duration-300 max-nav:ease-brand nav:items-center nav:gap-7 ${open ? "" : "max-nav:invisible max-nav:-translate-y-3 max-nav:opacity-0"}`}
            >
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className="relative font-semibold after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-sun after:transition-transform after:duration-350 after:ease-brand hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 max-nav:border-b max-nav:border-line max-nav:px-1 max-nav:py-3.5 max-nav:text-[1.05rem] max-nav:after:hidden nav:py-1.5 nav:text-[0.95rem]"
                >
                  {label}
                </Link>
              ))}
              {pathname !== "/application" && (
                <Button href="/application" className="min-h-11! px-5! py-2.5! text-[0.92rem] max-nav:mt-2.5">Apply now</Button>
              )}
            </div>
          </>
        )}
      </nav>
    </header>
  );
}
