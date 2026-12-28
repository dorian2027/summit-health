import type { Metadata } from "next";
import Image from "next/image";
import { MobileCta } from "@/components/MobileCta";
import { Button, Crumb, CtaBand, delay, Eyebrow, pageHero } from "@/components/ui";
import formula from "@/public/assets/mockup-formula.png";
import vip from "@/public/assets/mockup-vip.png";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "The Symptom Reversal Formula (90 days) and the Symptom Reversal Accelerator (12 months) with Dorian Soanes.",
  alternates: { canonical: "/programs" },
};

const programs = [
  {
    id: "formula",
    badge: "90 days",
    title: "The Symptom Reversal Formula",
    lead: "Go from where you are now to clear next steps in 90 days. We find the root causes behind your symptoms and build a plan you can follow.",
    points: [
      "A personalised functional medicine coaching plan built around your root causes",
      "1-to-1 sessions, group sessions, unlimited support and 24/7 health concierge",
      "Understand the root causes and the strategies to improve or reverse them over time",
      "Build the mindset, confidence and knowledge to keep your progress going",
    ],
    cta: "Apply for the Formula",
    image: formula,
    alt: "The Symptom Reversal Formula shown on a monitor, laptop, tablet and phone",
  },
  {
    id: "accelerator",
    badge: "12 months",
    title: "The Symptom Reversal Accelerator",
    lead: "For people who have completed the Formula, or are ready to optimise further. A year of systems, structure and support to reach the best health of your life.",
    points: [
      "Find out what's still holding back how good you feel",
      "Develop a sustainable protocol aimed at your advanced health goals",
      "Learn advanced interventions, and how to use them safely and sustainably",
      "Build real mastery, so good health becomes an effortless part of your life",
    ],
    cta: "Apply for the Accelerator",
    image: vip,
    alt: "The Symptom Reversal Formula VIP shown on a monitor, laptop, tablet and phone",
  },
];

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
