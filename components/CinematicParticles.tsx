"use client";

import {motion} from "framer-motion";


export default function CinematicParticles(){

return (

<div className="
fixed
inset-0
z-[250]
pointer-events-none
">

{

Array.from({length:80}).map((_,i)=>(


<motion.span

key={i}


initial={{

x:"50vw",

y:"50vh",

scale:0

}}


animate={{

x:
Math.random()*window.innerWidth,

y:
Math.random()*window.innerHeight,

scale:[0,1,0]

}}


transition={{

duration:2,

delay:Math.random()

}}


className="
absolute
h-1
w-1
rounded-full
bg-yellow-300
shadow-[0_0_15px_gold]
"

/>


))

}

</div>

)

}