import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

import { useLanguage } from "./language-provider";

const particles = [
  { x: 8, y: 24, size: 3, delay: "-2s" },
  { x: 18, y: 70, size: 4, delay: "-6s" },
  { x: 28, y: 12, size: 2, delay: "-4s" },
  { x: 38, y: 88, size: 3, delay: "-8s" },
  { x: 58, y: 6, size: 3, delay: "-1s" },
  { x: 72, y: 88, size: 2, delay: "-7s" },
  { x: 86, y: 24, size: 4, delay: "-3s" },
  { x: 94, y: 62, size: 2, delay: "-9s" },
  { x: 66, y: 48, size: 2, delay: "-5s" },
  { x: 12, y: 48, size: 2, delay: "-10s" },
];

export function OrbitalHero() {
  const { copy } = useLanguage();
  const sceneRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      scene.classList.toggle("offscreen", !visible);
      if (visible) onScroll();
    });
    observer.observe(scene);

    const updateScroll = () => {
      frame = 0;
      const rect = scene.getBoundingClientRect();
      const shift = Math.max(-70, Math.min(70, -rect.top * 0.08));
      scene.style.setProperty("--scroll-shift", `${shift}px`);
    };

    const onScroll = () => {
      if (visible && frame === 0) frame = window.requestAnimationFrame(updateScroll);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = scene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      scene.style.setProperty("--pointer-x", `${x * 34}px`);
      scene.style.setProperty("--pointer-y", `${y * 34}px`);
    };

    const resetPointer = () => {
      scene.style.setProperty("--pointer-x", "0px");
      scene.style.setProperty("--pointer-y", "0px");
    };

    scene.addEventListener("pointermove", onPointerMove);
    scene.addEventListener("pointerleave", resetPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    updateScroll();

    return () => {
      observer.disconnect();
      scene.removeEventListener("pointermove", onPointerMove);
      scene.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sceneRef} id="top" className="orbital-hero relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true">
        <div className="absolute left-[-12%] top-[12%] h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[4%] h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid min-h-[100svh] w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:px-12 lg:pb-20 lg:pt-28">
        <div className="relative z-10 max-w-2xl">
          <p className="eyebrow flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_16px_var(--primary)]" />
            {copy.hero.eyebrow}
          </p>
          <h1 className="mt-7 font-display text-[clamp(3.4rem,7.5vw,7.6rem)] leading-[0.91] tracking-[-0.055em] text-foreground">
            {copy.hero.title}
            <span className="mt-2 block font-display italic text-primary">{copy.hero.titleAccent}</span>
          </h1>
          <p className="mt-8 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {copy.hero.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition duration-300 hover:bg-primary/85 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {copy.hero.primaryCta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-5 py-3 text-sm font-semibold text-foreground transition duration-300 hover:border-primary/60 hover:bg-card focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {copy.hero.secondaryCta}
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-xs tracking-wide text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {copy.hero.note}
          </p>
        </div>

        <div className="relative flex items-center justify-center lg:justify-end">
          <div className="orbital-stage" role="img" aria-label={copy.hero.orbitalLabel}>
            <div className="orbital-aura" aria-hidden="true" />
            <div className="orbital-parallax orbital-parallax--outer" aria-hidden="true">
              <div className="orbital-ring orbital-ring--outer">
                <span className="orbital-node orbital-node--outer" />
              </div>
            </div>
            <div className="orbital-parallax orbital-parallax--middle" aria-hidden="true">
              <div className="orbital-ring orbital-ring--middle">
                <span className="orbital-node orbital-node--middle" />
              </div>
            </div>
            <div className="orbital-parallax orbital-parallax--inner" aria-hidden="true">
              <div className="orbital-ring orbital-ring--inner">
                <span className="orbital-node orbital-node--inner" />
              </div>
            </div>
            <div className="orbital-core" aria-hidden="true">
              <span className="font-display text-5xl italic tracking-[-0.08em] text-primary sm:text-6xl">SG</span>
              <span className="mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-foreground/70">
                Digital
                <br />
                Engineering
              </span>
            </div>
            {particles.map((particle) => (
              <span
                key={`${particle.x}-${particle.y}`}
                className="orbital-particle"
                aria-hidden="true"
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                  width: particle.size,
                  height: particle.size,
                  animationDelay: particle.delay,
                }}
              />
            ))}
            <span className="orbital-coordinate orbital-coordinate--top" aria-hidden="true">
              41°23′N · 02°10′E
            </span>
            <span className="orbital-coordinate orbital-coordinate--bottom" aria-hidden="true">
              SYSTEMS / 001
            </span>
          </div>
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lg:inline-flex"
      >
        {copy.hero.scroll}
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}