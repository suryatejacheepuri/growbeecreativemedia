"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type MotionBoxProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
  id?: string;
};

export function MotionBox({
  children,
  delay = 0,
  className,
  as = "div",
  id,
}: MotionBoxProps) {
  const reduce = useReducedMotion();
  const MotionComponent = as === "li" ? m.li : m.div;

  if (reduce) {
    if (as === "li") {
      return (
        <li id={id} className={className}>
          {children}
        </li>
      );
    }
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <LazyMotion features={domAnimation} strict={false}>
      <MotionComponent
        id={id}
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1],
          delay,
        }}
      >
        {children}
      </MotionComponent>
    </LazyMotion>
  );
}