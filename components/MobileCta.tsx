"use client";

import { useEffect, useState } from "react";
import { Button } from "./ui";

/** "Apply now" bar that slides up on phones after some scrolling. */
export function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      inert={!show}
      className={`fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 transition-transform duration-500 ease-brand nav:hidden ${show ? "" : "translate-y-[140%]"}`}
    >
      <Button href="/application" arrow className="w-full text-base">Apply now</Button>
    </div>
  );
}
