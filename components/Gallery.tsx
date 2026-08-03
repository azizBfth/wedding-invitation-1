"use client";

import { motion } from "framer-motion";
import GalleryItem from "./GalleryItem";
import Fancybox from "./Fancybox";

const images = [
    "/images/gallery/1.jpg",
    "/images/gallery/2.jpg",
    "/images/gallery/3.jpg",
    "/images/gallery/4.jpg",
    "/images/gallery/5.jpg",
    "/images/gallery/6.jpg",
    "/images/gallery/7.jpg",
    "/images/gallery/8.jpg",
    "/images/gallery/9.jpg",
    "/images/gallery/10.jpg",
    "/images/gallery/11.jpg",
    "/images/gallery/12.jpg",
    "/images/gallery/13.jpg",
    "/images/gallery/13.jpg",



];

export default function Gallery() {
    return (
        <section
            id="gallery"
            className="bg-[#060606] py-32"
        >
            <div className="mx-auto max-w-7xl px-6">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <p className="mb-4 uppercase tracking-[8px] text-amber-300">
                        Gallery
                    </p>

                    <h2 className="text-5xl font-bold text-white">
                        Our Favorite Memories
                    </h2>

                    <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-400">
                        Every smile, every laugh, and every precious moment has
                        brought us one step closer to our forever.
                    </p>
                </motion.div>

                <Fancybox>
                    <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
                        {images.map((image) => (
                            <GalleryItem
                                key={image}
                                image={image}
                            />
                        ))}
                    </div>
                </Fancybox>

            </div>
        </section>
    );
}