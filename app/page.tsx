import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Framework from "@/components/sections/Framework";

import Learning from "@/components/sections/Learning";
import WhoWeServe from "@/components/sections/WhoWeServe";

import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="bg-[#03060D] text-white overflow-x-hidden">
      <Navbar />

<Hero />

<WhoWeServe />

<Framework />


<Learning />

<CTA />

<Footer />
    </main>
  );
}