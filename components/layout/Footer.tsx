"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#050816]">
      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* Top */}

        <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr]">
          {/* Brand */}

          <div>
            <h2
              className="
                text-5xl
                md:text-7xl
                font-black
                tracking-[-0.08em]
                text-white
              "
            >
              ARANIOUS
            </h2>

            <p
              className="
                mt-6
                max-w-xl
                text-lg
                leading-relaxed
                text-slate-400
              "
            >
              Building digital solutions,
              developing future-ready talent,
              and driving meaningful transformation.
            </p>
          </div>

          {/* Links */}

          <div className="grid grid-cols-2 gap-10">
            <div>
              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.3em]
                  text-cyan-300
                "
              >
                Navigate
              </p>

              <div className="mt-6 flex flex-col gap-4">
                <FooterLink href="/">
                  Home
                </FooterLink>

                <FooterLink href="/about">
                  About
                </FooterLink>

                <FooterLink href="/programs">
                  Programs
                </FooterLink>

                <FooterLink href="/contact">
                  Contact
                </FooterLink>
              </div>
            </div>

            <div>
              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.3em]
                  text-cyan-300
                "
              >
                Connect
              </p>

              <div className="mt-6 flex flex-col gap-4">
                <FooterLink href="#">
                  LinkedIn
                </FooterLink>

                <FooterLink href="#">
                  Instagram
                </FooterLink>

                <FooterLink href="#">
                  X / Twitter
                </FooterLink>

                <FooterLink href="mailto:hello@aranious.com">
                  Email
                </FooterLink>
              </div>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="
        text-slate-400
        transition
        hover:text-white
      "
    >
      {children}
    </Link>
  );
}