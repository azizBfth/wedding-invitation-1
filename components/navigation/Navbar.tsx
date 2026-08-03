"use client";


import {
motion
} from "framer-motion";


import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";


export default function Navbar(){


return (

<motion.nav

initial={{
y:-100,
opacity:0
}}

animate={{
y:0,
opacity:1
}}

transition={{
duration:1
}}

className="
fixed
top-0
left-0
z-40
w-full
bg-black/20
backdrop-blur-xl
border-b
border-white/10
"


>


<div
className="
mx-auto
flex
h-24
max-w-7xl
items-center
justify-between
px-6
"

>


{/* Logo */}

<div

className="
font-serif
text-4xl
text-yellow-300
"

>

A
<span>
&
</span>
S

</div>



<NavLinks/>


<MobileMenu/>


</div>


</motion.nav>


)

}