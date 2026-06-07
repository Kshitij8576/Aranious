"use client";

import { motion } from "framer-motion";

const items = [
  {
    number: "01",
    title: "Technology",
    text: "Building digital products, software systems, and intelligent experiences.",
  },
  {
    number: "02",
    title: "Talent",
    text: "Developing future-ready professionals through immersive learning.",
  },
  {
    number: "03",
    title: "Transformation",
    text: "Helping organizations evolve through innovation and execution.",
  },
];

export default function Framework() {
  return (
    <section className="relative bg-[#050816] py-16">
      {/* Background Glow */}

      <div className="absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[900px]
            w-[900px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-cyan-500/5
            blur-[180px]
          "
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p
            className="
              text-xs
              uppercase
              tracking-[0.6em]
              text-cyan-300
            "
          >
            THE FRAMEWORK
          </p>

          <h2
            className="
              mt-8
              max-w-5xl
              text-6xl
              font-black
              leading-[0.9]
              tracking-[-0.07em]
              text-white
              md:text-8xl
            "
          >
            Three pillars.
            <br />
            One vision.
          </h2>
        </motion.div>

        {/* Timeline */}

        <div className="mt-16">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
              }}
              className="
                group
                border-t
                border-white/10
                py-16
              "
            >
              <div
                className="
                  grid
                  gap-8
                  lg:grid-cols-[120px_1fr_400px]
                "
              >
                {/* Number */}

                <div
                  className="
                    text-sm
                    tracking-[0.3em]
                    text-cyan-300
                  "
                >
                  {item.number}
                </div>

                {/* Title */}

                <h3
                  className="
                    text-5xl
                    font-black
                    tracking-[-0.05em]
                    text-white
                    transition-all
                    duration-300
                    group-hover:translate-x-4
                    md:text-7xl
                  "
                >
                  {item.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    text-lg
                    leading-relaxed
                    text-slate-400
                  "
                >
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Bottom Border */}

          <div className="border-t border-white/10" />
        </div>
      </div>
    </section>
  );
}