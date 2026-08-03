"use client";


import {motion} from "framer-motion";


export default function LuxuryParticles(){


return (

<>

{
Array.from({length:50}).map((_,i)=>(


<motion.span

key={i}


initial={{

opacity:0,

y:"100vh",

x:Math.random()*window.innerWidth

}}


animate={{

opacity:[0,1,0.8,0],

y:"-20vh",

rotate:360

}}


transition={{

duration:
10+Math.random()*15,

repeat:Infinity,

delay:
Math.random()*10

}}


className="

absolute

h-1

w-1

rounded-full

bg-white

shadow-[0_0_15px_white]

"

/>


))

}

</>

)

}