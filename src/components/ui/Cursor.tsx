"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40 });
  const springY = useSpring(y, { stiffness: 500, damping: 40 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      x.set(e.clientX - 16);
      y.set(e.clientY - 16);
      const target = e.target as HTMLElement;
      setActive(!!target.closest("a, button, [data-cursor-hover]"));
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y]);

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      animate={{ scale: active ? 1.8 : 1 }}
      transition={{ scale: { duration: 0.25, ease: "easeOut" } }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-8 w-8 rounded-full mix-blend-difference [@media(pointer:fine)]:block"
    >
      <div className="h-full w-full rounded-full bg-white" />
    </motion.div>
  );
}
