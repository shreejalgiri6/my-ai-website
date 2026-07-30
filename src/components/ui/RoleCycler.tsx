"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const ROLES = [
  "Video Editor",
  "Graphic Designer",
  "Robotics Enthusiast",
  "Mechatronics Tinkerer",
];

export default function RoleCycler() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % ROLES.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex h-[1.4em] min-w-[280px] items-center overflow-hidden align-bottom sm:min-w-[360px]">
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 top-0 inline-flex items-center gap-2 whitespace-nowrap text-circuit"
        >
          <span className="h-2 w-2 rounded-full bg-signal-bright" />
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
