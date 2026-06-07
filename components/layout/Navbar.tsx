"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  {
    number: "01",
    title: "Who We Serve",
    href: "#solutions",
  },
  {
    number: "02",
    title: "nsk",
    href: "#capabilities",
  },
  {
    number: "03",
    title: "Learning",
    href: "#learning",
  },
  {
    number: "04",
    title: "Projects",
    href: "#projects",
  },
  {
    number: "05",
    title: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-7xl">
        <div className="flex items-center justify-between px-6 py-4 backdrop-blur-2xl bg-white/[0.03] border border-cyan-400/10 rounded-2xl">

          {/* Left */}
          <div className="flex items-center gap-4">

            <Image
              src="/logo.png"
              alt="Aranious"
              width={42}
              height={42}
              priority
            />

            <div>
              <h1 className="text-white font-bold tracking-[0.25em]">
                ARANIOUS
              </h1>

              <div className="flex items-center gap-2 mt-1">
                <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-[10px] tracking-widest text-cyan-300 uppercase">
                  System Online
                </span>
              </div>
            </div>
          </div>

          {/* Menu Button */}
          <button
            onClick={() => setOpen(true)}
            className="group relative overflow-hidden border border-cyan-400/20 px-5 py-3 text-sm tracking-[0.2em] text-white transition"
          >
            <span className="relative z-10 flex items-center gap-2">
              MENU
              <span className="text-cyan-400 transition group-hover:rotate-90">
                ◢
              </span>
            </span>

            <span className="absolute inset-0 translate-y-full bg-cyan-500/10 transition duration-300 group-hover:translate-y-0" />
          </button>
        </div>
      </header>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-[#03060D]"
          >
            {/* Triangle Glow */}
            <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 opacity-30">
              <div
                className="h-full w-full"
                style={{
                  clipPath:
                    "polygon(50% 0%, 100% 100%, 0% 100%)",
                  background:
                    "linear-gradient(135deg,#35E3E8,#00B8FF,#0072FF)",
                  filter:
                    "blur(120px)",
                }}
              />
            </div>

            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-8 right-8 text-white text-xl tracking-[0.2em]"
            >
              CLOSE ✕
            </button>

            {/* Navigation */}
            <div className="flex h-full items-center justify-center px-8">

              <div className="w-full max-w-6xl">

                {links.map((link, index) => (
                  <motion.a
                    key={link.title}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{
                      opacity: 0,
                      x: -80,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.08,
                    }}
                    className="group flex items-center gap-6 border-b border-white/10 py-6"
                  >
                    <span className="text-cyan-400 text-lg md:text-xl">
                      {link.number}
                    </span>

                    <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white transition group-hover:text-cyan-300">
                      {link.title}
                    </h2>
                  </motion.a>
                ))}

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: 0.6,
                  }}
                  className="mt-16"
                >
                  <p className="text-cyan-300 uppercase tracking-[0.4em] text-sm">
                    Technology • Talent • Transformation
                  </p>
                </motion.div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}