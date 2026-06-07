"use client";

import { motion } from "framer-motion";

export default function Learning() {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-16">
      {/* Background Glow */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[1000px]
          w-[1000px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-500/[0.04]
          blur-[200px]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        
        {/* Label */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
        >
          <p
            className="
              text-xs
              uppercase
              tracking-[0.7em]
              text-cyan-300
            "
          >
            LEARNING
          </p>
        </motion.div>

        {/* Heading */}

        <motion.h2
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="
            mt-10
            max-w-5xl
            text-6xl
            font-black
            tracking-[-0.08em]
            leading-[0.9]
            text-white
            md:text-8xl
          "
        >
          We don't teach
          <br />
          technology.
          <br />

          <span
            className="
              bg-gradient-to-r
              from-cyan-300
              via-cyan-400
              to-blue-500
              bg-clip-text
              text-transparent
            "
          >
            We build creators.
          </span>
        </motion.h2>

        {/* Description */}

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="
            mt-10
            max-w-2xl
            text-xl
            leading-relaxed
            text-slate-400
          "
        >
          Through immersive workshops, practical training,
          mentorship, and real-world projects, we help
          individuals transform knowledge into capability.
        </motion.p>

        {/* Experience Grid */}

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          
          <LearningCard
            number="01"
            title="Workshops"
            description="Hands-on experiences designed to spark curiosity and action."
          />

          <LearningCard
            number="02"
            title="Programs"
            description="Structured learning journeys focused on practical outcomes."
          />

          <LearningCard
            number="03"
            title="Mentorship"
            description="Guidance from builders, practitioners, and industry experts."
          />

        </div>

        {/* Statement */}

       
      </div>
    </section>
  );
}

function LearningCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
      }}
      className="
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.03]
        backdrop-blur-xl
        p-8
      "
    >
      <div
        className="
          text-cyan-300
          text-sm
          tracking-[0.3em]
        "
      >
        {number}
      </div>

      <h3
        className="
          mt-6
          text-3xl
          font-bold
          tracking-tight
          text-white
        "
      >
        {title}
      </h3>

      <p
        className="
          mt-4
          text-slate-400
          leading-relaxed
        "
      >
        {description}
      </p>
    </motion.div>
  );
}