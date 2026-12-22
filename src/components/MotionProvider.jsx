"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function MotionProvider() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", context => {
      const compact = window.matchMedia("(max-width: 720px)").matches;
      gsap.from("[data-hero-line], [data-hero-aside], [data-hero-name]", {
        y: compact ? 6 : 14, opacity: .65, duration: .48, stagger: .07,
        ease: "power2.out", clearProps: "transform,opacity",
      });
      const hero = document.querySelector("[data-home-hero]");
      if (hero) {
        const portrait = hero.querySelector("[data-hero-portrait]");
        const name = hero.querySelector("[data-hero-name]");
        gsap.from(portrait, {
          yPercent: 9, rotate: compact ? 0 : 4, opacity: 0, duration: 1.05,
          delay: .12, ease: "power4.out", transformOrigin: "50% 100%",
        });
        if (!compact) {
          gsap.timeline({
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 1.6, invalidateOnRefresh: true },
          })
            .to(portrait, { rotate: 19, yPercent: 14, scale: .94, ease: "power1.inOut", transformOrigin: "50% 100%" }, 0)
            .to(name, { xPercent: -5, yPercent: -10, ease: "none" }, 0);
        } else {
          gsap.to(portrait, {
            yPercent: 5, ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 1.2 },
          });
        }
      }
      for (const element of gsap.utils.toArray("[data-reveal], [data-image-reveal]")) {
        ScrollTrigger.create({
          trigger: element, start: "top 93%", once: true,
          onEnter: () => context.add(() => gsap.from(element, {
            y: compact ? 4 : 9, opacity: .75, duration: .42,
            clearProps: "transform,opacity", ease: "power2.out",
          })),
        });
      }
    });
    return () => media.revert();
  }, [pathname]);
  return null;
}
