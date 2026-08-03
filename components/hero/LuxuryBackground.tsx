"use client";

import { motion } from "framer-motion";


export default function LuxuryBackground(){


return (

<div
className="
absolute
inset-0
overflow-hidden
"
>


{/* Silk moving light */}

<motion.div

animate={{
x:["-20%","20%","-20%"],
y:["-10%","20%","-10%"]
}}

transition={{

duration:20,

repeat:Infinity,

ease:"easeInOut"

}}

className="
absolute
left-[-20%]
top-[-20%]
h-[900px]
w-[900px]
rounded-full
bg-white/70
blur-[140px]
"

/>



<motion.div

animate={{

x:["20%","-20%","20%"],

y:["20%","-10%","20%"]

}}

transition={{

duration:25,

repeat:Infinity,

ease:"easeInOut"

}}

className="
absolute
right-[-20%]
bottom-[-20%]
h-[800px]
w-[800px]
rounded-full
bg-[#e8d9c8]/50
blur-[150px]
"

/>





{/* Silver light beam */}


<motion.div


animate={{

rotate:360

}}


transition={{

duration:40,

repeat:Infinity,

ease:"linear"

}}


className="

absolute

left-1/2

top-1/2

h-[1200px]

w-[1200px]

-translate-x-1/2

-translate-y-1/2

rounded-full

border

border-white/40

blur-sm

"

/>




</div>

)

}