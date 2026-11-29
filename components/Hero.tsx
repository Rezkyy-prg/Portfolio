"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Icon } from "./Icon";
import { PixelField } from "./PixelField";
import { GithubCard } from "./GithubCard";
import { useScroll } from "@/lib/scroll";
import { useUi } from "./UiProvider";
import { useCopy } from "@/lib/use-copy";
import type { GithubProfile } from "@/lib/github";

const GLYPHS = "▓▒░#*+=-/\\|<>[]{}%$&@";

export function Hero({ profile }: { profile: GithubProfile }) {
  const { reduced } = useScroll();
  const copy = useCopy();
  const site = copy.site;
  const t = copy.ui;
  const { openDrawer } = useUi();
  const [egg, setEgg] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [lead, ...tailParts] = site.hero.lede.split(". ");
  const tail = tailParts.join(". ");

  // intro for everything that is not the headline: the headline runs on CSS
  // keyframes so it can never be left hidden by a stalled tween.
  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.15 });
      tl.from('[data-hero="kicker"]', { y: 14, opacity: 0, duration: 0.7 })
        .from('[data-hero="foot"]', { y: 10, opacity: 0, duration: 0.6 }, 0.45)
        .from('[data-hero="lede"]', { y: 16, opacity: 0, duration: 0.7 }, 0.5)
        // opacity only: the primary button owns its own transform (magnetic hover),
        // and two effects writing `y` left it parked 14px low after the intro.
        .from('[data-hero="action"]', { opacity: 0, duration: 0.6, stagger: 0.08 }, 0.58)
        .from('[data-hero="card"]', { y: 26, opacity: 0, duration: 0.9 }, 0.35)
        .from(
          '[data-hero="strip"] > div',
          { opacity: 0, duration: 0.5, stagger: 0.06 },
          0.7,
        );
      tl.eventCallback('onComplete', () => {
        gsap.set('[data-hero="action"]', { clearProps: 'transform' });
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  // keeps a longer headline from wrapping: measure the longest line and scale
  useEffect(() => {
    const h1 = titleRef.current;
    if (!h1) return;
    const longest = Math.max(...site.hero.lines.map((line) => line.length));
    const fit = () => {
      h1.style.fontSize = "";
      const firstLine = h1.querySelector<HTMLElement>(".hero__line");
      const pad = firstLine ? parseFloat(getComputedStyle(firstLine).paddingRight) : 0;
      const available = (firstLine ? firstLine.clientWidth : h1.clientWidth) - pad;
      if (!available) return;
      const cs = getComputedStyle(h1);
      const current = parseFloat(cs.fontSize);
      const spacing = parseFloat(cs.letterSpacing);
      const perEm = 0.6 + (Number.isFinite(spacing) ? spacing / current : 0);
      const needed = available / (longest * perEm);
      if (needed < current) h1.style.fontSize = `${Math.floor(needed * 0.985)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(h1);
    if (document.fonts?.ready) document.fonts.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, []);

  // magnetic primary button
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    if (reduced || window.matchMedia("(hover: none)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x(((e.clientX - r.left) / r.width - 0.5) * 10);
      y(((e.clientY - r.top) / r.height - 0.5) * 10);
    };
    const onOut = () => {
      x(0);
      y(0);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onOut);
    el.addEventListener("pointercancel", onOut);
    el.addEventListener("blur", onOut);
    window.addEventListener("blur", onOut);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onOut);
      el.removeEventListener("pointercancel", onOut);
      el.removeEventListener("blur", onOut);
      window.removeEventListener("blur", onOut);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [reduced]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  const scramble = () => {
    const h1 = titleRef.current;
    if (!h1 || reduced) return;
    const chars = Array.from(
      h1.querySelectorAll<HTMLSpanElement>(".ch"),
    ).filter((c) => (c.textContent ?? "").trim().length > 0);
    let tick = 0;
    const timer = window.setInterval(() => {
      tick += 1;
      chars.forEach((c) => {
        if (!c.dataset.original) c.dataset.original = c.textContent ?? "";
        const original = c.dataset.original;
        if (Math.random() > 0.5) {
          c.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          c.dataset.ghost = "true";
        } else {
          c.textContent = original;
          c.dataset.ghost = "false";
        }
      });
      if (tick > 8) {
        window.clearInterval(timer);
        chars.forEach((c) => {
          c.textContent = c.dataset.original ?? "";
          c.dataset.ghost = "false";
        });
      }
    }, 46);
  };

  const openEgg = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setEgg(true);
    scramble();
  };

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setEgg(false), 900);
  };

  return (
    <section id="hero" className="hero" ref={rootRef} data-scroll-section>
      <PixelField />
      <div className="wrap hero__inner">
        <div className="hero__left">
          <div className="hero__kicker" data-hero="kicker">
            <span className="live">
              <i />
              {site.status}
            </span>
            <span className="bar" />
            <span>{site.hero.kicker}</span>
          </div>

          <div>
            <h1
              className="hero__title"
              ref={titleRef}
              tabIndex={0}
              onPointerEnter={openEgg}
              onPointerLeave={scheduleClose}
              onFocus={openEgg}
              onBlur={scheduleClose}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setEgg((v) => !v);
                  scramble();
                }
              }}
            >
              <span className="hide">{site.hero.lines.join(" ")}</span>
              {site.hero.lines.map((line, li) => (
                <span className="hero__line" key={line} aria-hidden="true">
                  <span
                    className="hero__line-in"
                    style={{ animationDelay: `${0.12 + li * 0.09}s` }}
                  >
                    {Array.from(line).map((ch, i) => (
                      <span className="ch" key={`${li}-${i}`}>
                        {ch === " " ? "\u00A0" : ch}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </h1>

            <div className="hero__egg" data-open={egg} id="hero-egg">
              <div>
                <p>
                  <b>[easter egg 01/03]</b> {site.hero.hidden}
                </p>
              </div>
            </div>
          </div>

          <div className="hero__lower">
            <p className="hero__lede" data-hero="lede">
              <strong>{lead}</strong>. {tail}
            </p>
            <div className="hero__actions">
              <button
                type="button"
                className="btn btn--solid dither-edge"
                ref={ctaRef}
                data-hero="action"
                aria-haspopup="dialog"
                onClick={() => openDrawer("works")}
              >
                {site.hero.ctaPrimary}
                <Icon name="grid" />
              </button>
              <a
                className="btn dither-edge"
                href={site.github}
                target="_blank"
                rel="noreferrer noopener"
                data-hero="action"
              >
                {site.hero.ctaSecondary}
                <Icon name="github" />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__rightcol" data-hero="card">
          <div className="hero__right-note">
            <span>{t.hero.profileNote}</span>
            <span>{profile.live ? t.hero.fresh : t.hero.cached}</span>
          </div>
          <GithubCard profile={profile} />
          <div className="ghsignal" aria-label="availability">
            <div>
              <span>{t.hero.reply}</span>
              <b>{t.hero.replyValue}</b>
            </div>
            <div>
              <span>{t.hero.timezone}</span>
              <b>wita / gmt+8</b>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__strip" data-hero="strip">
        {t.hero.strip.map(([label, value]) => (
          <div key={label}>
            <span>{label}</span>
            <b>{value}</b>
          </div>
        ))}
      </div>    </section>
  );
}
