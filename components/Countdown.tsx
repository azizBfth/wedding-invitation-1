"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type TimeLeft = {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
};

const weddingDate = new Date("2028-10-14T18:00:00");

function calculateTimeLeft(): TimeLeft {
    const difference = weddingDate.getTime() - new Date().getTime();

    if (difference <= 0) {
        return {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
        };
    }

    return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
    };
}

function TimeCard({
    value,
    label,
}: {
    value: number;
    label: string;
}) {
    return (
        <motion.div
            whileHover={{ y: -6 }}
            className="glass rounded-3xl border border-amber-300/20 p-8 text-center shadow-2xl"
        >

            <AnimatePresence mode="wait">
                <motion.div
                    key={value}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.25 }}
                    className="text-5xl font-bold text-amber-300 md:text-6xl"
                >
                    {value.toString().padStart(2, "0")}
                </motion.div>
            </AnimatePresence>

            <p className="mt-3 uppercase tracking-[4px] text-gray-300">
                {label}
            </p>
        </motion.div>
    );
}

export default function Countdown() {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const finished =
        timeLeft.days === 0 &&
        timeLeft.hours === 0 &&
        timeLeft.minutes === 0 &&
        timeLeft.seconds === 0;

    return (
        <section
            id="countdown"
            className="relative overflow-hidden bg-[#090909] py-28"
        >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/5 to-transparent" />

            <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-4 uppercase tracking-[8px] text-amber-300"
                >
                    Countdown
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-16 text-5xl font-bold text-white"
                >
                    Until Our Special Day
                </motion.h2>

                {finished ? (
                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className="rounded-3xl border border-amber-300/20 bg-amber-300/10 p-12"
                    >
                        <h2 className="text-5xl text-amber-300">
                            ❤️ Today is the Wedding Day ❤️
                        </h2>
                    </motion.div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        <TimeCard value={timeLeft.days} label="Days" />
                        <TimeCard value={timeLeft.hours} label="Hours" />
                        <TimeCard value={timeLeft.minutes} label="Minutes" />
                        <TimeCard value={timeLeft.seconds} label="Seconds" />
                    </div>
                )}
            </div>
        </section>
    );
}