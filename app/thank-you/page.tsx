import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/components/site";
import { Button, cardStyles, CtaBand, delay, Eyebrow, IconTile, pageHero } from "@/components/ui";
import mountain from "@/public/assets/icon-mountain.png";

export const metadata: Metadata = { title: "Application received", robots: { index: false } };

const next = [
  ["I review your application", "I look at your symptoms, goals and situation."],
  ["You book a call", "If we're a good fit, you'll get the booking link by email."],
  ["We build your plan", "On the call we talk through your options, and decide together what's next."],
];

export default function ThankYou() {
  return (
    <>
      <section className={`${pageHero} pb-[clamp(28px,4vw,44px)]`}>
        <div className="wrap text-center">
          <Image src={mountain} alt="" sizes="96px" className="mx-auto mb-5 size-24 animate-float" />
          <Eyebrow>Application received</Eyebrow>
          <h1 className="reveal" style={delay(80)}>Thank you. I&apos;ll be in touch.</h1>
          <p className="lead reveal mx-auto" style={delay(160)}>
            I read every application personally. If we&apos;re a good fit, you&apos;ll get an email with a link to book your
            discovery call.
          </p>
        </div>
      </section>
      <section className="section pt-6">
        <div className="wrap">
          <CtaBand title="Want to book your call now?" lead="Pick a time that suits you.">
            <Button href={site.bookingUrl} arrow>Book your free call</Button>
          </CtaBand>
        </div>
      </section>
      <section className="section">
        <div className="wrap text-center">
          <Eyebrow>What happens next</Eyebrow>
          <div className="mt-6 grid gap-[18px] nav:grid-cols-3">
            {next.map(([title, text], i) => (
              <article key={title} className={`reveal ${cardStyles}`} style={delay(i * 100)}>
                <IconTile>{i + 1}</IconTile>
                <h3>{title}</h3>
                <p className="text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
