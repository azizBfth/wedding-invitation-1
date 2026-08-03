"use client";

import { motion } from "framer-motion";
import StoryCard from "./StoryCard";

const stories = [
  {
    title: "First Meeting",
    date: "Dec 2025",
    image: "/images/story/meeting.jpg",
    description:
      "Our paths crossed for the first time, and what started as a simple conversation soon became something truly special.",
  },

  {
    title: "The Proposal",
    date: "Fev 2026",
    image: "/images/story/engagement.jpg",
    description:
      "A magical moment filled with joy, love, and a heartfelt 'Yes' that marked the beginning of our forever.",
  },
  {
    title: "Wedding Day",
    date: "Oct 2028",
    image: "/images/story/wedding.jpg",
    description:
      "Now we are ready to begin our greatest adventure together, surrounded by our family and closest friends.",
  },
];

export default function Story() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#070707] py-32"
    >
      {/* Decorative Background */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center"
        >
          <p className="mb-4 uppercase tracking-[8px] text-amber-300">
            Our Story
          </p>

          <h2 className="text-5xl font-bold text-white">
            Every Love Story Is Beautiful
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-400">
            Every chapter of our journey has led us to this beautiful day.
            We are grateful to share these unforgettable moments with you.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative">
          <div className="absolute left-1/2 hidden h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-300 via-amber-500 to-transparent lg:block" />

          {stories.map((story, index) => (
            <StoryCard
              key={story.title}
              {...story}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}