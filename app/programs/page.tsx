import type { Metadata } from "next";
import Image from "next/image";
import { MobileCta } from "@/components/MobileCta";
import { programs } from "@/components/programs";
import { Button, Crumb, CtaBand, delay, Eyebrow, pageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "The Symptom Reversal Formula (90 days) and the Symptom Reversal Accelerator (12 months) with Dorian Soanes.",
  alternates: { canonical: "/programs" },
};

const faqs = [
  ["Do I need to stop seeing my doctor?", "No. Keep your medical care in place. Your doctor manages diagnosis and any medication, and we work on nutrition and lifestyle alongside that. Never change or stop medication without speaking to your prescriber."],
  ["Do I need a diagnosis to apply?", "Not necessarily. Many people who apply have symptoms that haven't been fully explained. The application helps us see whether I can support you."],
  ["How do I get started?", "Complete the short application. If we're a good fit, you'll book a discovery call to talk through your situation and your options."],
];

export default function Programs() {
  return (
    <>
      <section className={`${pageHero} pb-[clamp(28px,4vw,44px)]`}>
        <div className="wrap">
          <Crumb page="Programs" />
          <Eyebrow>Programs</Eyebrow>
          <h1 className="reveal" style={delay(80)}>Two ways to work with me</h1>
          <p className="lead reveal" style={delay(160)}>
            Both programmes start with a discovery call, so we can make sure your plan fits your health, your schedule and
            your goals.
          </p>
        </div>
      </section>

      {programs.map((p, i) => (
        <section key={p.id} className="section pt-6">
          <div className="wrap">
            <article
              id={p.id}
              className={`reveal group relative grid scroll-mt-[38px] items-center gap-[26px] overflow-hidden rounded-[28px] bg-white p-[clamp(24px,4vw,44px)] shadow-soft ${i % 2 ? "wide:grid-cols-[0.85fr_1.15fr]" : "wide:grid-cols-[1.15fr_0.85fr]"}`}
            >
              <div aria-hidden="true" className="pointer-events-none absolute -top-[120px] -right-[120px] size-[300px] rounded-full bg-[radial-gradient(circle,var(--color-sun-soft),transparent_70%)]" />
              <div className="relative">
                <span className="mb-3.5 inline-block rounded-full bg-ice-soft px-3 py-1.5 text-[0.78rem] font-bold text-navy">{p.badge}</span>
                <h2>{p.title}</h2>
                <p className="lead">{p.lead}</p>
                <ul className="mt-5 mb-[26px] grid gap-3">
                  {p.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 size-[22px] shrink-0 rounded-full bg-sun p-1" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 12.5l4 4 8-9" />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
                <Button href="/application" arrow>{p.cta}</Button>
              </div>
              <Image src={p.image} alt={p.alt} sizes="360px" className={`relative w-full max-w-[360px] animate-float justify-self-center ${i % 2 ? "wide:-order-1" : ""}`} />
            </article>
          </div>
        </section>
      ))}

      <section className="section bg-white">
        <div className="wrap max-w-[820px]">
          <div className="mb-8 text-center">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="reveal" style={delay(80)}>Common questions</h2>
          </div>
          {faqs.map(([q, a]) => (
            <details key={q} className="reveal group mb-3 rounded-[18px] bg-white px-[22px] py-1 shadow-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[18px] font-bold [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="text-[1.4rem] leading-none text-sun-deep transition-transform duration-350 ease-brand group-open:rotate-45">+</span>
              </summary>
              <p className="mb-[18px] text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <CtaBand title="Not sure which one fits?" lead="Apply, and we'll talk it through on your discovery call.">
            <Button href="/application" arrow>Start your application</Button>
          </CtaBand>
        </div>
      </section>
      <MobileCta />
    </>
  );
}
