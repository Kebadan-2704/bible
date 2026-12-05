"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Keeps text opacity at 1 for reliable contrast and immediate readability
 * while gently lifting elements on viewport entrance via GPU transform.
 */
export function EditorialReveal({
  children,
  className,
  delay = 0,
  yOffset = 18,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ y: yOffset, scale: 0.99 }}
      whileInView={{ y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface GsapStaggerGridProps {
  children: React.ReactNode;
  className?: string;
  itemSelector?: string;
}

/**
 * GSAP ScrollTrigger staggered choreography for card grids with automatic reduced-motion fallback.
 */
export function GsapStaggerGrid({
  children,
  className,
  itemSelector = "[data-stagger-item]",
}: GsapStaggerGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = containerRef.current?.querySelectorAll(itemSelector);
        if (!items || items.length === 0) return;

        gsap.fromTo(
          items,
          { y: 16, scale: 0.985 },
          {
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function SacredParallaxLayer({
  children,
  className,
  offset = 30,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReduced ? undefined : { y }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}
