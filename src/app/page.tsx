"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-bugatti-black min-h-screen text-white selection:bg-bugatti-gold selection:text-black">
      <Navbar />

      {/* Master Scroll Section */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={181}
            imageFolderPath="/ze_bugatti/"
          />
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Following Content */}
      <div className="relative z-20 bg-bugatti-black border-t border-white/10">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}

function SpecsGrid() {
  return (
    <section className="py-20 px-6 border-b border-white/10">
      <h3 className="text-4xl font-orbitron mb-10 text-center uppercase text-bugatti-gold">Specifications</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          { label: "Top Speed", value: "445 km/h" },
          { label: "0-100 km/h", value: "2.0 sec" },
          { label: "Weight", value: "1995 kg" }
        ].map((item, i) => (
          <div key={i} className="p-6 border border-white/10 bg-white/5 backdrop-blur-sm text-center transition-colors hover:bg-white/10">
            <div className="text-gray-400 text-sm uppercase tracking-widest mb-2">{item.label}</div>
            <div className="text-3xl font-orbitron text-white">{item.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="py-20 px-6 border-b border-white/10">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-4xl font-orbitron mb-6 uppercase text-white">Aerodynamics</h3>
        <p className="text-xl text-gray-300 font-light leading-relaxed font-rajdhani">
          Every line of the Bugatti Tourbillon is sculpted for speed. The aerodynamic design minimizes drag while maximizing downforce, ensuring stability at extreme velocities.
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-10 text-center text-gray-500 text-sm uppercase tracking-widest font-rajdhani">
      &copy; {new Date().getFullYear()} Bugatti Automobiles S.A.S.
    </footer>
  );
}
