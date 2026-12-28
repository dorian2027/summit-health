import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MobileCta } from "@/components/MobileCta";
import { site } from "@/components/site";
import { Arrow, Button, cardStyles, CtaBand, delay, Eyebrow, IconTile } from "@/components/ui";
import hero from "@/public/assets/dorian-hero.jpg";
import family from "@/public/assets/family-kids.jpg";
import mountain from "@/public/assets/icon-mountain.png";

export const metadata: Metadata = {
  description:
    "Work with Dorian Soanes on the root causes of autoimmune, thyroid, gut and histamine symptoms. Apply for a personal discovery call.",
  alternates: { canonical: "/" },
};

const stats = [
  ["Hundreds", "of clients worked with"],
  ["12+", "countries"],
  ["1-to-1", "plus group support"],
];

const timeline = [
  ["Rock bottom", "Stuck at the bottom of the hill", "I had to sit in the car while my family walked on without me. That was the moment I stopped ignoring the signs."],
  ["Wake-up call", "There had to be another way", "I wanted to keep my thyroid and work with my biology. Functional medicine showed me how."],
  ["Today", "I help people do the same", "I trained, left the corporate job, and built a practice around root-cause work. Now I help others find their way back."],
];

const steps = [
  ["Apply", "Tell me about your symptoms, what you've tried, and what you want to change. It takes about five minutes."],
  ["Book a discovery call", "If we're a good fit, you'll pick a time that works for you. We talk through your situation and your options."],
  ["Get your plan", "Together we build a programme around your root causes, with 1-to-1 sessions, group support and ongoing accountability."],
];

const programs = [
  ["90", "/programs#formula", "The Symptom Reversal Formula", "A 90-day programme to build your root-cause plan and the habits to keep results long term."],
  ["12", "/programs#accelerator", "Symptom Reversal Accelerator", "A 12-month programme for people who want to go further, optimise and build lasting mastery of their health."],
];

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/assets/favicon-512.png`,
  sameAs: site.socials.map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-page bg-[radial-gradient(900px_500px_at_85%_-10%,var(--color-sun-soft)_0%,transparent_60%),radial-gradient(800px_500px_at_-10%_30%,var(--color-ice)_0%,transparent_60%)] pt-[clamp(40px,7vw,84px)] pb-[clamp(56px,8vw,96px)]">
        <div className="wrap grid items-center gap-12 wide:grid-cols-[1.1fr_0.9fr] wide:gap-16">
          <div>
            <Eyebrow>Functional medicine nutrition</Eyebrow>
            <h1 className="reveal" style={delay(80)}>
              Stop managing symptoms.{" "}
              <span className="bg-linear-120 from-sun-deep to-sun bg-clip-text text-transparent">Start fixing the root cause.</span>
            </h1>
            <p className="lead reveal" style={delay(160)}>
              I&apos;m Dorian and I work with people whose autoimmune, thyroid, gut or histamine symptoms have taken over
              their life, and build a plan that works with your biology, not against it.
            </p>
            <div className="reveal mt-7 flex flex-wrap gap-3" style={delay(240)}>
              <Button href="/application" arrow>Apply to work with me</Button>
              <Button href="/programs" variant="ghost">See the programs</Button>
            </div>
            <div className="reveal mt-14 grid grid-cols-3 gap-3" style={delay(320)}>
              {stats.map(([big, small]) => (
                <div key={big} className="rounded-[14px] bg-white px-3.5 py-[18px] text-center shadow-soft">
                  <strong className="block text-[clamp(1.05rem,3.4vw,1.5rem)] leading-[1.2] font-extrabold text-navy">{big}</strong>
                  <span className="text-[0.8rem] text-muted">{small}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal relative w-[min(420px,100%)] justify-self-center wide:justify-self-end" style={delay(200)}>
            <div className="aspect-4/5 overflow-hidden rounded-t-[200px] rounded-b-[28px] bg-ice shadow-lift">
              <Image src={hero} alt="Dorian Soanes standing on a terrace, talking" preload placeholder="blur" sizes="(min-width: 460px) 420px, 92vw" className="size-full object-cover object-[50%_20%]" />
            </div>
            <div className="absolute bottom-7 -left-3 flex max-w-[230px] animate-float items-center gap-3 rounded-[18px] bg-white py-3 pr-4 pl-3 text-[0.9rem] leading-[1.3] font-semibold shadow-soft">
              <Image src={mountain} alt="" sizes="44px" className="size-11 object-contain" />
              <div>
                MSc Personalised Nutrition
                <small className="block text-[0.78rem] font-medium text-muted">Trained in functional medicine</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="section bg-white">
        <div className="wrap grid items-center gap-10 wide:grid-cols-[0.9fr_1.1fr] wide:gap-[72px]">
          <div className="reveal">
            <Image src={family} alt="Dorian carrying his two young sons on a woodland walk" placeholder="blur" sizes="(min-width: 900px) 472px, 92vw" className="aspect-4/5 w-full rounded-[22px] object-cover object-[50%_30%] shadow-lift" />
          </div>
          <div>
            <Eyebrow>My story</Eyebrow>
            <h2 className="reveal" style={delay(80)}>I used to think I was healthy. Then I couldn&apos;t climb a small hill.</h2>
            <p className="lead reveal" style={delay(140)}>
              I had a demanding corporate career in shipping, London and Singapore, and I thought I ate well and
              exercised. Then the symptoms came. A Graves&apos; disease diagnosis, a doctor who said my thyroid had to go,
              and a question I couldn&apos;t stop asking: is there another way?
            </p>
            <p className="reveal mt-7 border-l-4 border-sun pl-5 text-[clamp(1.25rem,3vw,1.6rem)] leading-[1.35] font-bold text-navy" style={delay(200)}>
              &quot;You&apos;re not a victim in your disease. You can take control of your own health.&quot;
            </p>
          </div>
        </div>
        <div className="wrap mt-10 grid gap-[18px] wide:grid-cols-3">
          {timeline.map(([tag, title, text], i) => (
            <article key={tag} className={`reveal ${cardStyles}`} style={delay(i * 100)}>
              <span className="mb-2 inline-block text-xs font-extrabold tracking-[0.12em] text-sun-deep uppercase">{tag}</span>
              <h3>{title}</h3>
              <p className="opacity-85">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="section">
        <div className="wrap text-center">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="reveal" style={delay(80)}>Three steps from here to a plan</h2>
          <p className="lead reveal mx-auto" style={delay(140)}>
            No pressure, no sales pitch. We start by understanding what&apos;s going on for you.
          </p>
        </div>
        <ol className="wrap mt-10 grid gap-[18px] wide:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="reveal flex items-start gap-[18px] rounded-[22px] bg-white p-6 shadow-soft" style={delay(i * 120)}>
              <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-linear-135 from-navy to-[#4a54a0] font-extrabold text-white">{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Programs */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="text-center">
            <Eyebrow>Programs</Eyebrow>
            <h2 className="reveal" style={delay(80)}>Find the right level of support</h2>
          </div>
          <div className="mt-10 grid gap-[22px] nav:grid-cols-2">
            {programs.map(([num, href, title, text], i) => (
              <div key={href} className="reveal" style={delay(i * 120)}>
                <Link href={href} className={`group block h-full transition duration-450 ease-brand hover:-translate-y-1.5 hover:shadow-lift ${cardStyles}`}>
                  <IconTile>{num}</IconTile>
                  <h3>{title}</h3>
                  <p className="text-muted">{text}</p>
                  <p className="mt-[18px] flex gap-1.5 font-bold text-navy">
                    Learn more <Arrow className="group-hover:translate-x-1" />
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <CtaBand title="Are you ready to change?" lead="Your first step is a short application. I read every one, and I'll reply personally.">
            <Button href="/application" arrow>Apply to work with Dorian</Button>
          </CtaBand>
        </div>
      </section>
      <MobileCta />
    </>
  );
}
