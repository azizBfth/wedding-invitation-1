"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type StoryCardProps = {
  title: string;
  date: string;
  description: string;
  image: string;
  reverse?: boolean;
};

export default function StoryCard({
  title,
  date,
  description,
  image,
  reverse = false,
}: StoryCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: reverse ? 100 : -100,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className={`relative mb-20 flex flex-col items-center gap-10 lg:flex-row ${
        reverse ? "lg:flex-row-reverse" : ""
      }`}
    >
      {/* Image */}

      <div className="relative z-10">
        <div className="absolute inset-0 rounded-full bg-amber-400/30 blur-2xl" />

        <Image
          src={image}
          alt={title}
          width={280}
          height={280}
          className="relative h-72 w-72 rounded-full border-4 border-amber-300 object-cover shadow-2xl"
        />
      </div>

      {/* Text */}

      <div className="glass max-w-xl rounded-3xl p-8">
        <p className="mb-2 uppercase tracking-[4px] text-amber-300">
          {date}
        </p>

        <h3 className="mb-5 text-4xl font-bold text-white">
          {title}
        </h3>

        <p className="leading-8 text-gray-300">
          {description}
        </p>
      </div>
    </motion.div>
  );
}