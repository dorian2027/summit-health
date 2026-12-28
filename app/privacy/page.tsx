import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { showPrivacy, site } from "@/components/site";
import { Crumb, Eyebrow, pageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Summit Health collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
  robots: { index: site.privacyApproved },
};

/** Something only Dorian can answer. Replace every one before publishing. */
function Ask({ children }: { children: ReactNode }) {
  return <mark className="rounded bg-sun-soft px-1.5 py-0.5 font-semibold text-ink">[Dorian: {children}]</mark>;
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-11">
      <h2 className="text-[1.45rem]">{title}</h2>
      <div className="grid gap-3.5 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-2 [&_ul]:pl-5">{children}</div>
    </section>
  );
}

const uses = [
  ["Read your application and reply to you", "Taking steps you asked for before a contract", "Your explicit consent"],
  ["Book and hold your discovery call", "Taking steps you asked for before a contract", "Your explicit consent"],
  ["Provide your programme if you join", "Our contract with you", "Your explicit consent"],
  ["Send newsletters", "Your consent", "Not used"],
  ["Keep tax and business records", "Legal obligation", "Not used"],
  ["Count visits and fix errors on this website", "Our legitimate interest in running a site that works", "Not used"],
];

export default function Privacy() {
  if (!showPrivacy) notFound();
  return (
    <>
      <section className={`${pageHero} pb-[clamp(28px,4vw,44px)]`}>
        <div className="wrap max-w-[820px]">
          <Crumb page="Privacy policy" />
          <Eyebrow>Your privacy</Eyebrow>
          <h1>Privacy policy</h1>
          <p className="lead">
            You may tell us personal things about your health. This page explains what we collect, why, who sees it and what
            you can ask us to do with it.
          </p>
          <p className="text-[0.88rem] text-muted">Last updated: <Ask>date you approve this page</Ask></p>
        </div>
      </section>

      <div className="wrap max-w-[820px] pb-[clamp(64px,10vw,112px)]">
        {!site.privacyApproved && (
          <p className="rounded-[14px] border-2 border-sun bg-white p-5 font-semibold">
            Draft for Dorian to review. It only shows on preview links, not on the live site. The highlighted parts need his
            answers, and a data protection adviser should check it before it goes live.
          </p>
        )}

        <Part title="Who we are">
          <p>{site.address}</p>
          <p>
            Summit Health Limited is the “controller” of your information, which means we decide how it is used. For anything
            about your information, email <Ask>which email address should people use?</Ask>
          </p>
          <p><Ask>ICO registration number, if registered</Ask></p>
        </Part>

        <Part title="What we collect">
          <ul>
            <li><b>When you apply:</b> your name, email and phone number, your symptoms or conditions, your situation and goals, how much of a priority this is for you, and whether you have the resources to invest in your health.</li>
            <li><b>When you book a call:</b> the time you choose and anything you add to the booking.</li>
            <li><b>When you become a client:</b> <Ask>what else is collected? For example session notes, test results, call recordings or payment details</Ask></li>
            <li><b>When you email or message us:</b> what you send and your contact details.</li>
            <li><b>When you visit this website:</b> the pages viewed, the site you came from, your country, and your device and browser type. This is counted without cookies and isn&apos;t linked to your name.</li>
          </ul>
          <p>You don&apos;t have to give us any of this. Without your contact details and answers, though, we can&apos;t consider your application.</p>
        </Part>

        <Part title="Why we use it">
          <p>The law asks us to have a reason for each use. Health information has extra protection, so we need a second reason for that.</p>
          <div className="overflow-x-auto rounded-[14px] bg-white shadow-soft" tabIndex={0} role="region" aria-label="Why we use your information">
            <table className="w-full min-w-[620px] text-left text-[0.92rem]">
              <thead>
                <tr className="border-b border-line text-navy"><th className="p-3.5">What we do</th><th className="p-3.5">Our legal reason</th><th className="p-3.5">For health information</th></tr>
              </thead>
              <tbody>
                {uses.map(([what, basis, health]) => (
                  <tr key={what} className="border-b border-line align-top last:border-0"><td className="p-3.5 font-semibold">{what}</td><td className="p-3.5">{basis}</td><td className="p-3.5">{health}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>You can take back your consent at any time by emailing us, or by using the unsubscribe link in a newsletter. It won&apos;t affect what we did before then.</p>
          <p><Ask>do people who apply also get the newsletter? Does the form have a tick box for consent to use health information? It needs one for this section to be true</Ask></p>
        </Part>

        <Part title="How your answers are used">
          <p>
            The form uses your answer about resources to decide what you see next: either our booking calendar or a short
            message instead. If you think it got that wrong, email us and a person will look at your application.
          </p>
        </Part>

        <Part title="Who else sees it">
          <p>We don&apos;t sell your information. These companies store or handle it for us:</p>
          <ul>
            <li><b>HighLevel (GoHighlevel):</b> our forms, bookings, client portal and email</li>
            <li><b>Mailgun:</b> delivers our emails</li>
            <li><b>Google Workspace:</b> our email inbox</li>
            <li><b>Zoom:</b> video calls</li>
            <li><b>Vercel:</b> hosts this website and counts visits</li>
            <li><b>Sentry:</b> tells us when a page on this website breaks</li>
            <li><Ask>who else? For example Ontraport until it is cancelled, Nicola and other nutritionists, your virtual assistant, payment and testing companies</Ask></li>
          </ul>
          <p><Ask>is application or booking information sent to Facebook from GoHighlevel? If so, this page must say so</Ask></p>
          <p>If you join our Facebook group, Meta handles what you post there under its own privacy policy.</p>
        </Part>

        <Part title="Sending it outside the UK">
          <p>
            Some of these companies are in the United States or store information there. When that happens, we rely on
            safeguards that UK law accepts, such as the UK–US data bridge or approved contract terms. Email us if you would
            like to know which applies. <Ask>your adviser should confirm this for each company above</Ask>
          </p>
        </Part>

        <Part title="How long we keep it">
          <ul>
            <li><b>Applications from people who don&apos;t join:</b> <Ask>how long? For example 12 months</Ask></li>
            <li><b>Client records:</b> <Ask>how long? Check what your insurer or professional body asks for</Ask></li>
            <li><b>Tax records:</b> 6 years after the financial year they relate to</li>
            <li><b>Newsletter details:</b> until you unsubscribe</li>
          </ul>
        </Part>

        <Part title="Cookies">
          <p>This website doesn&apos;t set its own cookies. The application form comes from GoHighlevel, which may set cookies when you open the Apply page. <Ask>confirm which cookies the form sets, and whether a cookie banner is needed</Ask></p>
        </Part>

        <Part title="Your rights">
          <p>You can ask us to:</p>
          <ul>
            <li>give you a copy of your information</li>
            <li>correct anything that is wrong</li>
            <li>delete it, or limit how we use it</li>
            <li>send it to you or another company in a format they can use</li>
          </ul>
          <p className="rounded-[14px] bg-ice-soft p-5"><b>Your right to object:</b> you can object when we rely on our legitimate interests, and you can always tell us to stop sending you marketing.</p>
          <p>It&apos;s free, and we&apos;ll normally reply within one month.</p>
        </Part>

        <Part title="If you want to complain">
          <p>Please email us first, so we can put it right. We&apos;ll confirm we have your complaint within 30 days, look into it without delay and tell you the outcome.</p>
          <p>
            You can also complain to the Information Commissioner&apos;s Office (ICO), the UK data protection regulator, at{" "}
            <a className="font-semibold text-navy underline" href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a> or on 0303 123 1113.
          </p>
        </Part>
      </div>
    </>
  );
}
