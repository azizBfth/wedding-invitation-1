"use client";

import {motion} from "framer-motion";


export default function CoupleFrame(){

return (

<motion.div

initial={{
scale:.8,
opacity:0
}}

animate={{
scale:1,
opacity:1
}}

transition={{
duration:1.5
}}

className="
relative
mx-auto
mb-10
h-72
w-72
"

>


{/* Glow */}

<div
className="
absolute
inset-0
rounded-full
bg-yellow-400/30
blur-3xl
"
/>



{/* Animated Border */}

<motion.div

animate={{
rotate:360
}}

transition={{
duration:20,
repeat:Infinity,
ease:"linear"
}}

className="
absolute
inset-0
rounded-full
border-4
border-yellow-300
"
/>



<img

src="/images/couple.jpg"

alt="Couple"

className="
relative
h-full
w-full
rounded-full
object-cover
border-8
border-white/20
"

/>


</motion.div>

)

}