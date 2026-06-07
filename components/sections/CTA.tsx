"use client";

import { motion } from "framer-motion";

const actions = [
  {
    title: "Start a Project",
    description:
      "Build digital products, software systems, and technology solutions.",
    href: "/contact",
  },
  {
    title: "Explore Programs",
    description:
      "Discover workshops, training programs, and learning experiences.",
    href: "/programs",
  },
  {
    title: "Partner With Us",
    description:
      "Collaborate on innovation initiatives, events, and transformation projects.",
    href: "/contact",
  },
];

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-16">
      {/* Glow */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-500/10
          blur-[180px]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p
            className="
              text-xs
              uppercase
              tracking-[0.6em]
              text-cyan-300
            "
          >
            TAKE THE NEXT STEP
          </p>

          <h2
            className="
              mt-8
              text-6xl
              md:text-8xl
              font-black
              tracking-[-0.07em]
              leading-[0.9]
              text-white
            "
          >
            Where do you
            <br />
            want to go next?
          </h2>

          <p
            className="
              mx-auto
              mt-8
              max-w-2xl
              text-lg
              leading-relaxed
              text-slate-400
            "
          >
            Whether you're building a product,
            developing talent, or driving innovation,
            Aranious is ready to help.
          </p>
        </motion.div>

        {/* Actions */}

        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          {actions.map((action, index) => (
            <motion.a
              key={action.title}
              href={action.href}
              initial={{
                opacity: 0,
                y: 30,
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
                rounded-[32px]
                border
                border-white/10
                bg-white/[0.03]
                p-8
                transition-all
                duration-300
                hover:border-cyan-400/20
                hover:bg-white/[0.05]
              "
            >
              <h3
                className="
                  text-3xl
                  font-bold
                  tracking-tight
                  text-white
                "
              >
                {action.title}
              </h3>

              <p
                className="
                  mt-4
                  text-slate-400
                  leading-relaxed
                "
              >
                {action.description}
              </p>

              <div
                className="
                  mt-8
                  flex
                  items-center
                  gap-2
                  text-cyan-300
                  font-medium
                "
              >
                Continue

                <span
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                >
                  →
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        
      </div>
    </section>
  );
}