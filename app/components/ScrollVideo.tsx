"use client";

import { useEffect, useRef, useState } from "react";

export default function ScrollVideo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const total = rect.height - vh;
        const progress = Math.min(1, Math.max(0, -rect.top / total));
        setP(progress);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // grow the video card from a small framed clip to a full-bleed scene
  const scale = 0.42 + p * 0.58; // 0.42 -> 1
  const radius = 28 * (1 - p); // 28px -> 0
  const textOut = Math.max(0, 1 - p * 2.2); // fade the intro lines as video takes over
  const captionIn = Math.max(0, (p - 0.55) / 0.45); // caption appears late

  return (
    <section ref={sectionRef} className="relative h-[280vh] bg-ink">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* intro statement */}
        <div
          className="absolute z-20 px-6 text-center"
          style={{
            opacity: textOut,
            transform: `translateY(${-30 * p}px)`,
          }}
        >
          <p className="font-display text-3xl leading-tight text-sand sm:text-5xl">
            your software runs on the machine
            <br />
            in front of you.
          </p>
          <p className="mt-5 text-base text-sand-dim sm:text-lg">
            no API calls out. no cloud. no phone home.
            <br />
            <span className="text-orange-soft">local. completely.</span>
          </p>
        </div>

        {/* the video that grows to full screen */}
        <div
          className="relative overflow-hidden shadow-2xl shadow-black/60"
          style={{
            width: "92vw",
            maxWidth: "1100px",
            aspectRatio: "16 / 9",
            transform: `scale(${scale})`,
            borderRadius: `${radius}px`,
            willChange: "transform",
          }}
        >
          <video
            className="h-full w-full object-cover"
            src="/desert-loop.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          {/* warm grade + vignette so it reads dune/orange */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 100% at 50% 30%, rgba(255,120,40,0.12), rgba(20,8,3,0.55) 100%)",
              mixBlendMode: "multiply",
            }}
          />

          {/* caption revealed once full-bleed */}
          <div
            className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-12 text-center"
            style={{ opacity: captionIn }}
          >
            <p className="font-display text-3xl text-sand sm:text-5xl">
              six hours. one room.
            </p>
            <p className="mt-3 max-w-xl text-sm text-sand/85 sm:text-base">
              everything ships at the end — whatever state it&rsquo;s in.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
