import { stories } from "./stories";
import { delay, Eyebrow } from "./ui";

export function Stories() {
  if (stories.length === 0) return null;
  return (
    <section id="stories" className="section pb-0">
      <div className="wrap">
        <div className="text-center">
          <Eyebrow>Client stories</Eyebrow>
          <h2 className="reveal" style={delay(80)}>In their own words</h2>
        </div>
        <ul className="mt-10 grid gap-[22px] wide:grid-cols-3">
          {stories.map((s, i) => (
            <li key={s.name} className="reveal flex flex-col overflow-hidden rounded-[22px] bg-white shadow-soft" style={delay(i * 120)}>
              {/* Captions are part of the picture. Nothing downloads until someone presses play. */}
              <video controls playsInline preload="none" poster={s.poster} aria-label={`${s.name} talks about working with Dorian`} className="aspect-4/3 w-full bg-black">
                <source src={s.video} type="video/mp4" />
              </video>
              <figure className="flex grow flex-col p-7">
                <blockquote className="mb-4 text-[1.08rem] leading-[1.45] font-bold text-navy">“{s.quote}”</blockquote>
                <figcaption className="mt-auto text-[0.92rem] text-muted"><b className="text-ink">{s.name}</b>, {s.about}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-[70ch] text-center text-[0.82rem] text-muted">
          These are personal experiences and everyone is different, so your results may not be the same. Keep working with
          your doctor, and don&apos;t change or stop any medication without speaking to them.
        </p>
      </div>
    </section>
  );
}
