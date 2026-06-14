import { useCallbackRef } from "@/hooks/useCallbackRef";
import { useEffect } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isCoarsePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

/**
 * Global, document-level interactions ported from the original site:
 * scroll progress bar, sticky topbar reveal, smooth anchor scrolling,
 * active nav highlighting, cursor spotlight, and spinning-logo parallax.
 */
export function useGlobalInteractions() {
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const coarse = isCoarsePointer();

    const topbar = document.getElementById("topbar");
    const scrollProgress = document.getElementById("scrollProgress");

    const onScroll = () => {
      const y = window.scrollY;
      if (topbar) {
        if (y > 80) topbar.classList.add("is-visible");
        else topbar.classList.remove("is-visible");
      }
      if (scrollProgress) {
        const max = document.documentElement.scrollHeight - window.innerHeight || 1;
        const pct = Math.min(100, (y / max) * 100);
        scrollProgress.style.transform = "scaleX(" + pct / 100 + ")";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Smooth scroll for anchor links
    const anchorHandler = (e: Event) => {
      const a = (e.currentTarget as HTMLAnchorElement);
      const id = a.getAttribute("href") || "";
      if (id.length < 2) return;
      const t = document.querySelector(id);
      if (t) {
        e.preventDefault();
        const y = t.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    };
    const anchors = Array.from(document.querySelectorAll('a[href^="#"]'));
    anchors.forEach((a) => a.addEventListener("click", anchorHandler));

    // Active nav highlight
    const navLinks = Array.from(document.querySelectorAll(".topbar-nav a"));
    const navTargets = navLinks
      .map((a) => document.querySelector(a.getAttribute("href") || ""))
      .filter(Boolean) as Element[];
    let navObs: IntersectionObserver | null = null;
    if (navTargets.length) {
      navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navLinks.forEach((l) => l.classList.remove("active"));
              const link = document.querySelector(
                '.topbar-nav a[href="#' + entry.target.id + '"]'
              );
              if (link) link.classList.add("active");
            }
          });
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      navTargets.forEach((t) => navObs!.observe(t));
    }

    // Scroll reveal for static cards (server cards self-reveal on load)
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    const revealEls = Array.from(
      document.querySelectorAll(".card, .rv, .contact-inner")
    );
    revealEls.forEach((el, i) => {
      el.classList.add("reveal");
      (el as HTMLElement).style.transitionDelay = (i % 8) * 50 + "ms";
      revObs.observe(el);
    });

    // Cursor spotlight + logo parallax
    let rafSpot = 0;
    let pointerMove: ((e: PointerEvent) => void) | null = null;
    let logoMove: ((e: PointerEvent) => void) | null = null;
    if (!reduce && !coarse) {
      document.body.classList.add("has-spotlight");
      let mx = window.innerWidth / 2;
      let my = window.innerHeight / 2;
      let tx = mx;
      let ty = my;
      pointerMove = (e: PointerEvent) => {
        tx = e.clientX;
        ty = e.clientY;
      };
      document.addEventListener("pointermove", pointerMove, { passive: true });
      const tickSpot = () => {
        mx += (tx - mx) * 0.12;
        my += (ty - my) * 0.12;
        document.body.style.setProperty("--mx", mx + "px");
        document.body.style.setProperty("--my", my + "px");
        rafSpot = requestAnimationFrame(tickSpot);
      };
      tickSpot();

      const logo = document.querySelector<HTMLElement>(".spinning-logo");
      if (logo) {
        logoMove = (e: PointerEvent) => {
          const cx = window.innerWidth / 2;
          const cy = window.innerHeight / 2;
          const dx = (e.clientX - cx) / cx;
          const dy = (e.clientY - cy) / cy;
          logo.style.setProperty("--parX", (dx * 6).toFixed(2) + "px");
          logo.style.setProperty("--parY", (dy * 6).toFixed(2) + "px");
        };
        document.addEventListener("pointermove", logoMove, { passive: true });
      }
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      anchors.forEach((a) => a.removeEventListener("click", anchorHandler));
      navObs?.disconnect();
      revObs.disconnect();
      if (pointerMove) document.removeEventListener("pointermove", pointerMove);
      if (logoMove) document.removeEventListener("pointermove", logoMove);
      if (rafSpot) cancelAnimationFrame(rafSpot);
      document.body.classList.remove("has-spotlight");
    };
  }, []);
}

/** Observe an element and toggle the `.visible` reveal class when in view. */
export function useReveal<T extends HTMLElement>() {
  return useCallbackRef<T>((node) => {
    if (!node) return;
    node.classList.add("reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    obs.observe(node);
  });
}

/** Magnetic hover: element drifts toward the cursor. */
export function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  return useCallbackRef<T>((node) => {
    if (!node || prefersReducedMotion() || isCoarsePointer()) return;
    const onMove = (e: PointerEvent) => {
      const r = node.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      node.style.transform = `translate(${(x * strength).toFixed(1)}px, ${(
        y * strength
      ).toFixed(1)}px)`;
    };
    const onLeave = () => {
      node.style.transform = "";
    };
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
  });
}

/** 3D tilt + cursor-tracked shine for cards. */
export function attachCardTilt(card: HTMLElement) {
  if (prefersReducedMotion() || isCoarsePointer()) return () => {};
  const MAX = 6;
  let raf = 0;
  const onMove = (e: PointerEvent) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rotY = (px - 0.5) * (MAX * 2);
    const rotX = (0.5 - py) * (MAX * 2);
    card.style.setProperty("--cx", e.clientX - r.left + "px");
    card.style.setProperty("--cy", e.clientY - r.top + "px");
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(
        2
      )}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
    });
  };
  const onLeave = () => {
    if (raf) cancelAnimationFrame(raf);
    card.style.transform = "";
  };
  card.addEventListener("pointermove", onMove);
  card.addEventListener("pointerleave", onLeave);
  return () => {
    card.removeEventListener("pointermove", onMove);
    card.removeEventListener("pointerleave", onLeave);
    if (raf) cancelAnimationFrame(raf);
  };
}

/** Animate a number from its current value to a target with ease-out cubic. */
export function animateCount(
  el: HTMLElement,
  target: number,
  format: (n: number) => string = (n) => n.toLocaleString("en-US"),
  duration = 1400
) {
  if (target == null || isNaN(target)) {
    el.textContent = "—";
    return;
  }
  const start = parseInt(el.dataset.current || "0", 10) || 0;
  const startTime = performance.now();
  const tick = (t: number) => {
    const p = Math.min(1, (t - startTime) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const v = Math.floor(start + (target - start) * eased);
    el.textContent = format(v);
    if (p < 1) requestAnimationFrame(tick);
    else {
      el.dataset.current = String(target);
      el.textContent = format(target);
    }
  };
  requestAnimationFrame(tick);
}
