"use client";

import { useEffect, useRef, useState } from "react";

const stages = [
  { tag: "Rock bottom", title: "Stuck at the bottom of the hill", text: "I had to sit in the car while my family walked on without me. That was the moment I stopped ignoring the signs." },
  { tag: "Wake-up call", title: "There had to be another way", text: "I wanted to keep my thyroid and work with my biology. Functional medicine showed me how." },
  { tag: "Today", title: "I help people do the same", text: "I trained, left the corporate job, and built a practice around root-cause work. Now I help others find their way back." },
];

// Two drawings of the same hill: one for wide screens, one for phones.
// `trail` starts beside the car and ends just below the summit; `stops` lie on it.
const scenes = {
  wide: {
    w: 1200, h: 620, figure: 1.25,
    trail: "M118 556 C 250 552, 320 500, 430 476 S 610 440, 690 374 S 880 262, 985 236",
    before: "M0 558 L118 556",
    after: "C 1050 220, 1130 246, 1200 290 V620 H0 Z",
    stops: [[118, 556], [690, 374], [985, 236]],
    car: [60, 557], family: [1047, 232], sun: [1010, 250, 92], sunFrom: 210,
    back: "M0 470 L150 380 L270 440 L450 310 L600 400 L760 220 L920 360 L1060 250 L1200 350 V620 H0 Z",
    mid: "M0 520 L200 450 L340 500 L560 380 L740 440 L900 310 L1200 440 V620 H0 Z",
    snow: ["M450 310 L405 342.5 L432 336 L452 358 L474 335 L498 338.8 Z", "M760 220 L706 281 L738 268 L762 296 L788 266 L822 274 Z"],
  },
  tall: {
    w: 390, h: 420, figure: 0.95,
    trail: "M74 384 C 120 382, 136 352, 176 340 S 226 300, 250 256 S 284 178, 304 160",
    before: "M0 386 L74 384",
    after: "C 326 142, 358 150, 390 172 V420 H0 Z",
    stops: [[74, 384], [250, 256], [304, 160]],
    car: [36, 385], family: [343, 150], sun: [318, 160, 50], sunFrom: 150,
    back: "M0 300 L60 240 L110 280 L180 190 L240 250 L300 170 L390 240 V420 H0 Z",
    mid: "M0 350 L80 300 L140 330 L220 240 L290 280 L390 220 V420 H0 Z",
    snow: ["M180 190 L160 216 L173 211 L182 222 L192 210 L202 212 Z"],
  },
} as const;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);

function Person({ x, y, size, color }: { x: number; y: number; size: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} strokeLinecap="round" fill="none">
      <path d="M-1 -18 L-4 0 M1 -18 L4 0" stroke="#1c2149" strokeWidth="4.5" />
      <path d="M0 -19 V-32" stroke={color} strokeWidth="10" />
      <circle cy="-43" r="5.5" fill="#1c2149" />
    </g>
  );
}

function Scene({ kind }: { kind: keyof typeof scenes }) {
  const s = scenes[kind];
  const [sx, sy, sr] = s.sun;
  return (
    <svg
      viewBox={`0 0 ${s.w} ${s.h}`}
      data-scene={kind}
      aria-hidden="true"
      className={`absolute bottom-0 left-0 h-auto w-full overflow-visible ${kind === "wide" ? "max-nav:hidden" : "nav:hidden"}`}
    >
      <defs>
        <radialGradient id={`glow-${kind}`}>
          <stop offset="0.3" stopColor="#f4a06b" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fbe7a1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`sun-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fbd38a" />
          <stop offset="1" stopColor="#f0925c" />
        </linearGradient>
        <linearGradient id={`hill-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3b4488" />
          <stop offset="1" stopColor="#1c2149" />
        </linearGradient>
      </defs>

      <g data-sun data-from={s.sunFrom}>
        <circle cx={sx} cy={sy} r={sr * 2.6} fill={`url(#glow-${kind})`} />
        <circle cx={sx} cy={sy} r={sr} fill={`url(#sun-${kind})`} />
      </g>
      <path d={s.back} fill="#b9dce7" />
      {s.snow.map((d) => <path key={d} d={d} fill="#fff" opacity="0.9" />)}
      <path d={s.mid} fill="#8fb9d0" />

      <g transform={`translate(${s.family[0]} ${s.family[1]}) scale(${s.figure})`}>
        <Person x={0} y={0} size={1} color="#b8452a" />
        <Person x={17} y={0} size={0.62} color="#ffffff" />
        <Person x={-16} y={1} size={0.52} color="#2b3166" />
      </g>

      <path d={`${s.before} ${s.trail.replace("M", "L")} ${s.after}`} fill={`url(#hill-${kind})`} />
      <path d={s.trail} fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 9" />
      <path data-trail d={s.trail} pathLength={1} fill="none" stroke="#f4a06b" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 1" />
      {s.stops.map(([x, y], i) => (
        <circle key={x} data-stop={i} cx={x} cy={y} r={kind === "wide" ? 8 : 6} fill="#fff" stroke="#2b3166" strokeWidth="3" className="transition-[fill] duration-500 data-reached:fill-sun" />
      ))}

      <g transform={`translate(${s.car[0]} ${s.car[1]}) scale(${s.figure})`}>
        <path d="M-15 -17 L-9 -28 H8 L16 -17 Z" fill="#c8e6ee" stroke="#5b6180" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="-26" y="-18" width="52" height="13" rx="5" fill="#5b6180" />
        <circle cx="-14" cy="-4" r="5.5" fill="#1b1f3b" stroke="#fff" strokeWidth="1.5" />
        <circle cx="14" cy="-4" r="5.5" fill="#1b1f3b" stroke="#fff" strokeWidth="1.5" />
      </g>

      <g data-hiker transform={`translate(${s.stops[2][0]} ${s.stops[2][1]})`}>
        <g transform={`scale(${s.figure})`} fill="none" strokeLinecap="round">
          <path d="M10 -27 L14 0" stroke="#5b6180" strokeWidth="2" />
          <path data-leg d="M0 -19 V-1" stroke="#1c2149" strokeWidth="5" />
          <path data-leg d="M0 -19 V-1" stroke="#1c2149" strokeWidth="5" />
          <rect x="-14" y="-38" width="10" height="17" rx="4" fill="#b8452a" />
          <path d="M0 -20 L2 -33" stroke="#2563b8" strokeWidth="10" />
          <path d="M2 -33 L10 -25" stroke="#2563b8" strokeWidth="4" />
          <circle cx="4" cy="-45" r="6" fill="#1c2149" />
        </g>
      </g>
    </svg>
  );
}

/** Dorian's story as a hill climb, driven by scroll. Scrolling up walks back down. */
export function Climb() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current!, box = stage.current!;
    const sky = box.querySelector<HTMLElement>("[data-sky]")!;
    const parts = [...box.querySelectorAll<SVGSVGElement>("[data-scene]")].map((svg) => {
      const trail = svg.querySelector<SVGPathElement>("[data-trail]")!;
      const stops = [...svg.querySelectorAll<SVGCircleElement>("[data-stop]")];
      return {
        svg, trail, stops,
        sun: svg.querySelector<SVGGElement>("[data-sun]")!,
        hiker: svg.querySelector<SVGGElement>("[data-hiker]")!,
        legs: [...svg.querySelectorAll<SVGPathElement>("[data-leg]")],
        length: 0, middle: 0.5,
      };
    });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let shown = -1, target = 0, raf = 0;

    const draw = (p: number) => {
      // Walk, pause at the middle stop, walk, arrive
      const first = ease(clamp((p - 0.06) / 0.36)), second = ease(clamp((p - 0.5) / 0.34));
      sky.style.opacity = String(p);
      for (const s of parts) {
        if (!s.svg.getClientRects().length) continue;
        if (!s.length) {
          s.length = s.trail.getTotalLength();
          const mx = s.stops[1].cx.baseVal.value;
          for (let f = 0; f <= 1; f += 0.005) if (s.trail.getPointAtLength(f * s.length).x <= mx) s.middle = f;
        }
        const f = first * s.middle + second * (1 - s.middle);
        const at = s.trail.getPointAtLength(f * s.length);
        s.trail.style.strokeDashoffset = String(1 - f);
        s.hiker.setAttribute("transform", `translate(${at.x.toFixed(2)} ${at.y.toFixed(2)})`);
        const swing = Math.sin(f * 70) * 24 * Math.min(1, Math.sin(Math.PI * (second > 0 ? second : first)) * 4);
        s.legs.forEach((leg, i) => leg.setAttribute("transform", `rotate(${(i ? -1 : 1) * (swing || 0) + (i ? -7 : 7)} 0 -19)`));
        s.sun.style.transform = `translateY(${(1 - p) * Number(s.sun.dataset.from) - Number(s.sun.dataset.from) * 0.42 * p}px)`;
        [0, s.middle, 1].forEach((v, i) => s.stops[i].toggleAttribute("data-reached", f >= v - 0.01));
      }
      setActive(p < 0.36 ? 0 : p < 0.76 ? 1 : 2);
    };
    const tick = () => {
      shown += (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.0008) shown = target;
      draw(shown);
      raf = shown === target ? 0 : requestAnimationFrame(tick);
    };
    const update = () => {
      const r = el.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(box).top) || 0;
      target = reduced.matches ? 1 : clamp((top - r.top) / Math.max(1, r.height - box.offsetHeight));
      if (shown < 0 || reduced.matches) draw((shown = target));
      else if (shown !== target) raf ||= requestAnimationFrame(tick);
    };
    const resize = () => { shown = -1; update(); };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", resize);
    reduced.addEventListener("change", resize);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", resize);
      reduced.removeEventListener("change", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={root} className="climb">
      <div ref={stage} className="climb-stage bg-linear-180 from-[#dcecf4] to-ice-soft">
        <div data-sky className="absolute inset-0 bg-linear-180 from-[#fdf3cf] via-[#fde3c4] to-[#fbd3b0] opacity-0" />
        <Scene kind="wide" />
        <Scene kind="tall" />
        <ol className="climb-text">
          {stages.map((s, i) => (
            <li key={s.tag} data-active={i === active || undefined}>
              <span className="mb-2 inline-block text-[0.8rem] font-extrabold tracking-[0.12em] text-[#a8481a] uppercase">{s.tag}</span>
              <h3 className="text-[clamp(1.35rem,3.2vw,2.3rem)] text-balance font-extrabold">{s.title}</h3>
              <p className="max-w-[42ch]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
