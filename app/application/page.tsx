import type { Metadata } from "next";
import Script from "next/script";
import { showPrivacy, site } from "@/components/site";
import { Crumb, delay, Eyebrow, pageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply to work with Dorian Soanes. A short application, then a personal discovery call.",
  robots: { index: false },
};

const flow = ["1. Apply", "2. Discovery call", "3. Your plan"];

const reassure = [
  ["Takes about 5 minutes.", "Short answers are fine."],
  ["No obligation.", "Applying doesn't commit you to anything."],
  ["Your details stay private.", "Used only to contact you about your application."],
];

export default function Application() {
  const frameId = `inline-${site.formId}`;
  return (
    <>
      <section className={pageHero}>
        <div className="wrap grid items-start gap-9 wide:grid-cols-[0.85fr_1.15fr] wide:gap-16">
          <div>
            <Crumb page="Apply" />
            <Eyebrow>Application</Eyebrow>
            <h1 className="reveal text-[clamp(2rem,5.4vw,3.2rem)]" style={delay(80)}>You&apos;re one step away.</h1>
            <p className="lead reveal" style={delay(140)}>
              Tell me a little about what&apos;s going on. I read every application, and I&apos;ll reply personally to let
              you know what happens next.
            </p>
            <ol aria-label="Progress" className="reveal mt-7 grid grid-cols-3 gap-2.5 text-center text-[0.82rem] font-bold" style={delay(200)}>
              {flow.map((label, i) => (
                <li
                  key={label}
                  aria-current={i === 0 ? "step" : undefined}
                  className={`rounded-[14px] px-2 py-3 ${i === 0 ? "bg-linear-135 from-sun-soft to-white text-navy shadow-[inset_0_0_0_2px_var(--color-sun)]" : "bg-white text-muted shadow-soft"}`}
                >
                  {label}
                </li>
              ))}
            </ol>
            <ul className="reveal mt-6 grid gap-3.5 text-muted" style={delay(260)}>
              {reassure.map(([bold, text]) => (
                <li key={bold} className="flex items-start gap-3 before:mt-[9px] before:size-2.5 before:shrink-0 before:rounded-full before:bg-sun before:content-['']">
                  <span><b className="text-ink">{bold}</b> {text}</span>
                </li>
              ))}
            </ul>
            {showPrivacy && (
              <p className="reveal mt-6 text-[0.92rem] text-muted">
                Before you apply, see how we look after your information in our{" "}
                <a href="/privacy" className="font-semibold text-navy underline">privacy policy</a>.
              </p>
            )}
          </div>

          <div className="reveal rounded-[28px] bg-white p-[clamp(20px,4vw,40px)] shadow-lift" style={delay(160)}>
            {/* GoHighlevel form. form_embed.js sets the final height. */}
            <iframe
              src={`https://api.leadconnectorhq.com/widget/form/${site.formId}`}
              id={frameId}
              title="Summit Health application form"
              className="block w-full rounded-lg"
              style={{ height: 1197 }}
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Form 16"
              data-height="1197"
              data-layout-iframe-id={frameId}
              data-form-id={site.formId}
              data-cookie-consent="true"
              data-cookie-consent-provider="auto"
            />
            <Script src="https://link.msgsndr.com/js/form_embed.js" />
          </div>
        </div>
      </section>
      <section className="section pt-12">
        <p className="wrap max-w-[80ch] text-center text-[0.82rem] text-muted">
          Dorian&apos;s coaching is educational and doesn&apos;t replace medical advice, diagnosis or treatment. If you have
          urgent symptoms, contact your doctor or emergency services.
        </p>
      </section>
    </>
  );
}
