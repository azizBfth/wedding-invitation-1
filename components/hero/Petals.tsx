"use client";

import { motion } from "framer-motion";


export default function Petals(){

const petals = Array.from({
    length:35
});


return (

<div className="
absolute
inset-0
overflow-hidden
pointer-events-none
">

{
petals.map((_,index)=>(

<motion.div

key={index}

initial={{
y:-100,
x:Math.random()*window.innerWidth,
rotate:0,
opacity:0
}}

animate={{
y:window.innerHeight+200,
rotate:360,
opacity:[0,1,1,0],
}}

transition={{

duration:
8 + Math.random()*8,

repeat:Infinity,

delay:
Math.random()*5

}}


className="
absolute
h-3
w-3
rounded-full
bg-yellow-200/80
"

>

</motion.div>


))
}

</div>

)

}