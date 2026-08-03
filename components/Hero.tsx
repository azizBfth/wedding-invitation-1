"use client";

import { motion } from "framer-motion";
import FloatingHearts from "./FloatingHearts";

export default function Hero() {
    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">

            {/* Background */}

            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop')",
                }}
            />

            {/* Overlay */}

            <div className="absolute inset-0 bg-black/60" />

            {/* Decorative Blur */}

            <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/20 blur-[150px]" />

            <FloatingHearts />

            {/* Content */}

            <div className="relative z-20 px-6 text-center">

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="mb-6 text-lg uppercase tracking-[8px] text-amber-300"
                >
                    We Are Getting Married
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, scale: .9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2 }}
                    className="mb-5 text-6xl font-bold text-white md:text-8xl"
                >
                    Aziz
                    <span className="mx-4 text-amber-400">&</span>
                    Souha        </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: .7 }}
                    className="mb-8 text-2xl text-gray-300"
                >
                    14 October 2028
                </motion.div>

                <button
                    onClick={() =>
                        document
                            .getElementById("countdown")
                            ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="rounded-full border border-amber-400 bg-amber-400 px-10 py-4 text-lg font-semibold text-black transition hover:bg-transparent hover:text-white"
                >
                    Open Invitation
                </button>
            </div>

            {/* Scroll */}

            <motion.div
                animate={{
                    y: [0, 15, 0],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 2,
                }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white"
            >
                ↓
            </motion.div>
        </section>
    );
}