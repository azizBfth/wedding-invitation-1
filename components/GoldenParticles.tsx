"use client";

import { motion } from "framer-motion";

export default function GoldenParticles() {

    const particles = Array.from({ length: 40 });


    return (

        <div className="
        pointer-events-none
        absolute
        inset-0
        overflow-hidden
        "
        >

        {
            particles.map((_,index)=>(

                <motion.span

                key={index}

                initial={{
                    opacity:0,
                    scale:0,
                    x:0,
                    y:0
                }}

                animate={{
                    opacity:[0,1,0],
                    scale:[0,1,0],
                    x:(Math.random()-0.5)*800,
                    y:(Math.random()-0.5)*800,
                }}

                transition={{
                    duration:2,
                    delay:index*.02,
                }}

                className="
                absolute
                left-1/2
                top-1/2
                h-2
                w-2
                rounded-full
                bg-yellow-300
                "
                />

            ))
        }

        </div>

    )
}