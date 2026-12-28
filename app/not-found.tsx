import type { Metadata } from "next";
import { Button, Eyebrow, pageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className={`${pageHero} pb-[clamp(64px,10vw,112px)] text-center`}>
      <div className="wrap">
        <Eyebrow>Page not found</Eyebrow>
        <h1>That page isn&apos;t here.</h1>
        <p className="lead mx-auto">The link may be old. You can start again from the home page.</p>
        <Button href="/">Go to the home page</Button>
      </div>
    </section>
  );
}
