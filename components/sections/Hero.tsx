"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5],
    [1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -300]
  );

  const rotate1 = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 120]
  );

  const rotate2 = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -180]
  );

  return (
    <section
      ref={containerRef}
      className="relative h-[100vh] bg-[#050816]"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        
        {/* Background Glow */}

        <motion.div
          style={{ scale }}
          className="
            absolute
            left-1/2
            top-1/2
            h-[900px]
            w-[900px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-cyan-500/10
            blur-[180px]
          "
        />

        {/* Grid */}

        <div
          className="
            absolute
            inset-0
            opacity-[0.03]
            bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]
            bg-[size:72px_72px]
          "
        />

        {/* Triangle System */}

        <motion.div
          style={{
            rotate: rotate1,
            y,
          }}
          className="
            absolute
            h-[500px]
            w-[500px]
          "
        >
          <div
            className="
              h-full
              w-full
              opacity-70
            "
            style={{
              clipPath:
                "polygon(50% 0%,100% 100%,0% 100%)",
              background:
                "linear-gradient(135deg,#35E3E8,#0072FF)",
            }}
          />
        </motion.div>

        <motion.div
          style={{
            rotate: rotate2,
            y,
          }}
          className="
            absolute
            h-[650px]
            w-[650px]
            opacity-20
          "
        >
          <div
            className="
              h-full
              w-full
              border
              border-cyan-400/30
            "
            style={{
              clipPath:
                "polygon(50% 0%,100% 100%,0% 100%)",
            }}
          />
        </motion.div>

        <motion.div
          style={{
            opacity,
            y,
          }}
          className="
            relative
            z-20
            text-center
          "
        >
          {/* Brand */}

          <motion.h1
            style={{ scale }}
            className="
              font-black
              tracking-[-0.08em]
              leading-none
              text-white
              text-[22vw]
            "
          >
            ARANIOUS
          </motion.h1>

          {/* Tiny Status */}

          <p
            className="
              mt-6
              text-xs
              tracking-[0.8em]
              text-cyan-300
            "
          >
            TECHNOLOGY • TALENT • TRANSFORMATION
          </p>

          {/* Scroll Hint */}

          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="
              mt-20
              text-[10px]
              tracking-[0.6em]
              text-slate-100
            "
          >
            SCROLL TO ENTER
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}