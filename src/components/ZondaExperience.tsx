"use client";

import { MotionValue, useMotionValueEvent, AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { CAR_DATA } from "@/data/carData";

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
    const [phase, setPhase] = useState<"hero" | "design" | "engine">("hero");

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest < 0.33) setPhase("hero");
        else if (latest < 0.66) setPhase("design");
        else setPhase("engine");
    });

    const variants = {
        initial: { opacity: 0, y: 20, filter: "blur(10px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, y: -20, filter: "blur(10px)" },
    };

    return (
        <div className="fixed inset-0 z-10 font-rajdhani pointer-events-none p-10 flex flex-col justify-between">
            <AnimatePresence mode="wait">
                {phase === "hero" && (
                    <motion.div
                        key="hero"
                        className="absolute top-1/2 left-10 transform -translate-y-1/2 text-white"
                        variants={variants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-6xl md:text-8xl font-orbitron uppercase tracking-widest text-bugatti-gold mb-4">
                            {CAR_DATA.hero.title}
                        </h1>
                        <p className="text-4xl font-light tracking-wider">{CAR_DATA.hero.price}</p>
                        <button className="mt-8 px-8 py-3 bg-bugatti-gold text-black font-bold uppercase tracking-widest hover:bg-white transition-colors pointer-events-auto">
                            Inquire Now
                        </button>
                    </motion.div>
                )}

                {phase === "design" && (
                    <motion.div
                        key="design"
                        className="absolute bottom-20 left-10 text-white"
                        variants={variants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-5xl font-orbitron uppercase text-bugatti-gold mb-2">{CAR_DATA.design.title}</h2>
                        <p className="text-2xl border-l-4 border-bugatti-gold pl-6 py-2 tracking-wide">{CAR_DATA.design.text}</p>
                    </motion.div>
                )}

                {phase === "engine" && (
                    <motion.div
                        key="engine"
                        className="absolute top-1/2 right-10 transform -translate-y-1/2 text-right text-white"
                        variants={variants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-5xl font-orbitron uppercase text-bugatti-gold mb-8">{CAR_DATA.engine.title}</h2>
                        <div className="space-y-6">
                            {CAR_DATA.engine.specs.map((spec, i) => (
                                <div key={i} className="flex flex-col items-end">
                                    <span className="text-sm text-gray-400 uppercase tracking-widest mb-1">{spec.label}</span>
                                    <span className="text-3xl font-bold font-orbitron">{spec.value}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Progress Bar */}
            <div className="absolute bottom-10 right-10 w-64 h-1 bg-white/20">
                <div
                    className="h-full bg-bugatti-gold transition-all duration-300 ease-out"
                    style={{ width: phase === 'hero' ? '33%' : phase === 'design' ? '66%' : '100%' }}
                />
            </div>
        </div>
    );
}
