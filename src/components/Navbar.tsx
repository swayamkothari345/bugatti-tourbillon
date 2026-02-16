"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300",
                scrolled ? "bg-bugatti-black/20 backdrop-blur-md border-b border-white/10" : "bg-transparent"
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            {/* Logo */}
            <div className="text-xl font-bold tracking-widest text-white uppercase font-orbitron">
                Bugatti
            </div>

            {/* Inquire Button */}
            <button className="px-6 py-2 text-sm font-semibold tracking-wider text-black uppercase transition-transform transform bg-white rounded-sm hover:scale-105 active:scale-95 font-rajdhani">
                Inquire
            </button>
        </motion.nav>
    );
}
