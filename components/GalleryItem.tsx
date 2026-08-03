"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type GalleryItemProps = {
  image: string;
};

export default function GalleryItem({
  image,
}: GalleryItemProps) {
  return (
    <motion.a
      href={image}
      data-fancybox="gallery"
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.3 }}
      className="group relative block overflow-hidden rounded-3xl"
    >
      <Image
        src={image}
        alt="Wedding Gallery"
        width={700}
        height={900}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="absolute bottom-6 left-6 translate-y-8 text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <h3 className="text-2xl font-semibold">
          Beautiful Moment
        </h3>

        <p className="text-sm text-gray-300">
          Click to view
        </p>
      </div>
    </motion.a>
  );
}