"use client";

import { motion } from "framer-motion";


export default function LuxuryTransition(){


return (

<div

className="
fixed
inset-0
z-[500]
pointer-events-none
overflow-hidden
"

>


{/* Golden curtain */}

<motion.div


initial={{
opacity:0
}}


animate={{
opacity:1
}}



transition={{
duration:0.5
}}



className="
absolute
inset-0
bg-gradient-to-br
from-[#2b210f]
via-[#c79b45]
to-black
"


/>






{/* Center golden light */}


<motion.div


initial={{

scale:0,

opacity:0

}}



animate={{

scale:2,

opacity:.8

}}



transition={{

duration:1,

ease:"easeOut"

}}



className="
absolute
left-1/2
top-1/2
h-[500px]
w-[500px]
-translate-x-1/2
-translate-y-1/2
rounded-full
bg-yellow-200
blur-[120px]
"



/>










{/* Rose petals */}



{

Array.from({
length:40
}).map((_,i)=>(


<motion.div


key={i}



initial={{

y:"-10vh",

x:`${Math.random()*100}vw`,

rotate:0,

opacity:0

}}



animate={{


y:"110vh",

rotate:360,

opacity:[0,1,1,0]


}}



transition={{


duration:

8+Math.random()*8,


delay:

Math.random()*2,


repeat:Infinity


}}



className="
absolute
h-5
w-3
rounded-full
bg-white/80
shadow-[0_0_20px_white]
"



style={{

borderRadius:"100% 0 100% 0"

}}


/>


))


}









{/* Gold particles */}


{

Array.from({
length:80
}).map((_,i)=>(


<motion.span


key={i}


initial={{

scale:0,

x:"50vw",

y:"50vh"

}}



animate={{

scale:[0,1,0],

x:`${Math.random()*100}vw`,

y:`${Math.random()*100}vh`

}}



transition={{

duration:1.5,

delay:Math.random()*0.5

}}



className="
absolute
h-1
w-1
rounded-full
bg-yellow-300
shadow-[0_0_20px_gold]
"



/>


))

}


</div>

)

}