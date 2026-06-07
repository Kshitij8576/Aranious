"use client";

import { motion } from "framer-motion";

const audiences = [
  {
    number: "01",
    title: "Startups",
    description:
      "Launch products faster, validate ideas, and build scalable digital experiences.",
  },
  {
    number: "02",
    title: "Businesses",
    description:
      "Modernize operations, automate workflows, and unlock growth through technology.",
  },
  {
    number: "03",
    title: "Educational Institutions",
    description:
      "Deliver impactful workshops, industry programs, and innovation initiatives.",
  },
  {
    number: "04",
    title: "Students & Professionals",
    description:
      "Develop practical skills, gain mentorship, and stay ahead in a changing world.",
  },
];

export default function WhoWeServe() {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-16">
      {/* Glow */}

      <div
        className="
          absolute
          right-0
          top-0
          h-[700px]
          w-[700px]
          rounded-full
          bg-cyan-500/[0.04]
          blur-[180px]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Label */}

        <p
          className="
            text-xs
            uppercase
            tracking-[0.7em]
            text-cyan-300
          "
        >
          WHO WE SERVE
        </p>

        {/* Heading */}

        <h2
          className="
            mt-8
            max-w-5xl
            text-6xl
            md:text-8xl
            font-black
            tracking-[-0.08em]
            leading-[0.9]
            text-white
          "
        >
          Built for
          <br />

          ambitious people.
        </h2>

        <p
          className="
            mt-8
            max-w-2xl
            text-xl
            leading-relaxed
            text-slate-400
          "
        >
          Whether you're launching a startup,
          growing a business, empowering learners,
          or driving innovation, Aranious is designed
          to help you move forward.
        </p>

        {/* Audience Grid */}

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {audiences.map((audience, index) => (
            <motion.div
              key={audience.title}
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
              transition={{
                delay: index * 0.1,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                p-8
                hover:border-cyan-400/20
                transition-all
              "
            >
              {/* Huge Number */}

              <div
                className="
                  absolute
                  right-4
                  top-0
                  text-[120px]
                  font-black
                  text-white/[0.03]
                  leading-none
                "
              >
                {audience.number}
              </div>

              <div className="relative z-10">
                <div
                  className="
                    text-sm
                    tracking-[0.4em]
                    text-cyan-300
                  "
                >
                  {audience.number}
                </div>

                <h3
                  className="
                    mt-6
                    text-4xl
                    font-black
                    tracking-[-0.05em]
                    text-white
                  "
                >
                  {audience.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-lg
                    leading-relaxed
                    text-slate-400
                  "
                >
                  {audience.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Statement */}

       
      </div>
    </section>
  );
}