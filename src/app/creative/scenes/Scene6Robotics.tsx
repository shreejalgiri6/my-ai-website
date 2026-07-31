"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../playhead.module.scss";

export default function Scene6Robotics() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const telemetryRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const canvas = canvasRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let tickCount = 0;

      function resizeCanvas() {
        if (!canvas) return;
        const rect = canvas.parentElement!.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = 70 * dpr;
      }
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      function drawScope(phase: number) {
        if (!canvas) return;
        const c = canvas.getContext("2d");
        if (!c) return;
        const w = canvas.width;
        const h = canvas.height;
        c.clearRect(0, 0, w, h);
        c.strokeStyle = "rgba(22, 163, 74, 0.85)";
        c.lineWidth = 2 * dpr;
        c.beginPath();
        const steps = 12;
        for (let i = 0; i <= steps; i++) {
          const x = (i / steps) * w;
          const on = Math.floor((i + phase * steps * 2) % 4) < 2;
          const y = on ? h * 0.25 : h * 0.75;
          if (i === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
          if (i < steps) {
            const nextOn = Math.floor((i + 1 + phase * steps * 2) % 4) < 2;
            const nextY = nextOn ? h * 0.25 : h * 0.75;
            if (nextY !== y) c.lineTo(x, nextY);
          }
        }
        c.stroke();
      }

      drawScope(0);

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      if (reduceMotion) {
        gsap.set(".scene6-upper", { rotation: 20 });
        gsap.set(".scene6-fore", { rotation: -32 });
        gsap.set(".scene6-gripper", { rotation: -10 });
        drawScope(0.5);
        if (telemetryRef.current) {
          telemetryRef.current.textContent = "SERVO_02: 50%";
        }
      } else {
        ScrollTrigger.getById("scene6")?.kill();
        const tl = gsap.timeline({
          scrollTrigger: {
            id: "scene6",
            trigger: sectionRef.current,
            pin: true,
            start: "top top",
            end: isMobile ? "+=130%" : "+=190%",
            scrub: 1,
            onUpdate: (self) => {
              tickCount++;
              if (isMobile && tickCount % 2 !== 0) return;
              drawScope(self.progress);
              if (telemetryRef.current) {
                telemetryRef.current.textContent = `SERVO_02: ${Math.round(
                  self.progress * 100
                )}%`;
              }
            },
          },
        });

        tl.to(".scene6-upper", { rotation: 40, ease: "none" }).to(
          ".scene6-fore",
          { rotation: -65, ease: "none" },
          "<0.2"
        );

        if (!isMobile) {
          tl.to(".scene6-gripper", { rotation: -20, ease: "none" }, "<0.2");
        }
      }

      return () => window.removeEventListener("resize", resizeCanvas);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="scene6" ref={sectionRef} className={`${styles.scene} min-h-screen`}>
      <div className={styles.stage}>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">
          A2 / Robotics &amp; Mechatronics
        </span>

        <svg viewBox="0 0 300 300" className={styles.armSvg} aria-hidden="true">
          <rect x={120} y={260} width={60} height={20} rx={4} fill="var(--surface-2)" />
          <g className={`scene6-upper ${styles.armSegment}`} transform="translate(150,260)">
            <line x1={0} y1={0} x2={0} y2={-90} className={styles.armLine} />
            <g
              className={`scene6-fore ${styles.armSegment}`}
              transform="translate(0,-90)"
            >
              <line x1={0} y1={0} x2={70} y2={0} className={styles.armLine} />
              <g
                className={`scene6-gripper ${styles.armSegment}`}
                transform="translate(70,0)"
              >
                <line x1={0} y1={-10} x2={18} y2={-10} stroke="var(--circuit-bright)" strokeWidth={5} strokeLinecap="round" />
                <line x1={0} y1={10} x2={18} y2={10} stroke="var(--circuit-bright)" strokeWidth={5} strokeLinecap="round" />
              </g>
            </g>
          </g>
        </svg>

        <canvas ref={canvasRef} className={styles.scopeCanvas} aria-hidden="true" />
        <span ref={telemetryRef} className="mt-2 block font-mono text-xs text-foreground-soft">
          SERVO_02: 0%
        </span>

        <p className="mt-8 max-w-lg text-foreground-soft">
          Robotics is the same discipline wearing safety glasses. Timing
          still matters here too: a gripper that closes half a frame early
          drops the part. I build small machines that do not need to be
          smart, just honest about their timing.
        </p>
        <p className="mt-2 max-w-lg text-foreground-soft">
          Driven by your scroll position. Scrub back up and the arm
          reverses, exactly like scrubbing back through any other timeline.
        </p>
      </div>
    </section>
  );
}
