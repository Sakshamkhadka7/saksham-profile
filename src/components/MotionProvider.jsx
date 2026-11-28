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
      gsap.from("[data-hero-line], [data-hero-aside]", {
        y: compact ? 6 : 14, opacity: .65, duration: .48, stagger: .07,
        ease: "power2.out", clearProps: "transform,opacity",
      });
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
