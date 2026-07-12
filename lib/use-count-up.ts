"use client";

import * as React from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

export function useCountUp(target: number, inView: boolean) {
  const [display, setDisplay] = React.useState(0);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 60, damping: 18, mass: 1 });

  React.useEffect(() => {
    if (inView) motionValue.set(target);
  }, [inView, target, motionValue]);

  React.useEffect(() => {
    const unsub = spring.on("change", (v) => setDisplay(Math.round(v)));
    return unsub;
  }, [spring]);

  return display;
}

export { useInView };
