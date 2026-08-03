"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface Props {
    onOpen: () => void;
}

export default function InvitationEnvelope({
    onOpen,
}: Props) {

    const [opened,setOpened] = useState(false);


    function openInvitation(){

        setOpened(true);

        setTimeout(()=>{
            onOpen();
        },3200);

    }


    return (

<div
className="
relative
flex
min-h-screen
items-center
justify-center
overflow-hidden
"
style={{
perspective:"1500px"
}}
>


<motion.div

onClick={openInvitation}

initial={{
opacity:0,
scale:.8,
rotateX:15
}}

animate={{
opacity:1,
scale:1,
rotateX:0
}}

whileHover={{
scale:1.04,
rotateY:5
}}

transition={{
duration:1
}}

className="
relative
cursor-pointer
"
>


{/* Invitation Paper */}

<motion.div

animate={
opened
?
{
y:-260,
rotateX:-8,
scale:1.05
}
:
{
y:0
}
}

transition={{
duration:1.8,
ease:"easeInOut"
}}

className="
absolute
left-1/2
top-16
z-10
h-[360px]
w-[280px]
-translate-x-1/2
rounded-lg
bg-[#fffaf2]
border-[3px]
border-yellow-600
shadow-[0_30px_80px_rgba(0,0,0,.5)]
"
>


<div
className="
absolute
inset-3
border
border-yellow-400/60
"
/>


<div
className="
relative
flex
h-full
flex-col
items-center
justify-center
p-8
text-center
"
>


<p
className="
text-xs
tracking-[5px]
text-gray-500
"
>
TOGETHER WITH THEIR FAMILIES
</p>


<h1
className="
mt-8
font-serif
text-5xl
text-gray-800
"
>
Aziz
<br/>

<span className="text-yellow-700">
&
</span>

<br/>

Souha
</h1>


<p
className="
mt-8
text-gray-600
"
>
14 October 2028
</p>


</div>


</motion.div>





{/* Envelope */}

<div
className="
relative
h-[300px]
w-[420px]
overflow-hidden
rounded-xl
bg-gradient-to-br
from-[#8b5a20]
to-[#c79b45]
shadow-2xl
"
>


{/* Gold border */}

<div
className="
absolute
inset-3
rounded-xl
border
border-yellow-300/70
"
/>



{/* Inner paper */}

<div
className="
absolute
inset-6
rounded-lg
bg-gradient-to-br
from-yellow-900/40
to-yellow-700/20
"
/>



{/* Bottom folds */}

<div
className="
absolute
bottom-0
left-0
h-1/2
w-1/2
bg-yellow-800/40
clip-path-[polygon(0_100%,100%_0,100%_100%)]
"
/>


<div
className="
absolute
bottom-0
right-0
h-1/2
w-1/2
bg-yellow-800/40
clip-path-[polygon(0_0,100%_100%,0_100%)]
"
/>



{/* Top flap */}

<motion.div

animate={
opened
?
{
rotateX:-180,
zIndex:0
}
:
{
rotateX:0
}
}

transition={{
duration:1.2,
delay:.3
}}

style={{
transformOrigin:"top"
}}

className="
absolute
top-0
left-0
z-30
h-1/2
w-full
bg-gradient-to-br
from-yellow-600
to-yellow-800
"

>


<div
className="
absolute
bottom-0
left-1/2
h-0
w-0
-translate-x-1/2
border-l-[210px]
border-r-[210px]
border-t-[140px]
border-l-transparent
border-r-transparent
border-t-yellow-700
"
/>


</motion.div>





{/* Wax Seal */}

<motion.div

animate={
opened
?
{
scale:1.8,
opacity:0,
rotate:45
}
:
{
scale:1,
opacity:1
}
}

transition={{
duration:.8
}}

className="
absolute
left-1/2
top-1/2
z-40
flex
h-24
w-24
-translate-x-1/2
-translate-y-1/2
items-center
justify-center
rounded-full
bg-red-800
shadow-[0_10px_30px_rgba(0,0,0,.5)]
"
>


<span
className="
text-3xl
text-yellow-300
"
>
♥
</span>


</motion.div>



</div>


</motion.div>



{
!opened &&

<motion.div

initial={{
opacity:0,
y:20
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:1.5
}}

className="
absolute
bottom-28
text-center
text-sm
tracking-[6px]
text-yellow-300
"
>

CLICK TO OPEN

</motion.div>

}


</div>

)

}