"use client";

import {
    useState,
    useEffect
} from "react";

import {
    motion,
    AnimatePresence
} from "framer-motion";


import InvitationEnvelope from "./InvitationEnvelope";
import LuxuryTransition from "./LuxuryTransition";

import FloatingHearts from "./FloatingHearts";
import GoldenParticles from "./GoldenParticles";

import CoupleFrame from "./hero/CoupleFrame";
import Petals from "./hero/Petals";
import MusicPlayer from "./hero/MusicPlayer";




export default function Hero(){



const [opened,setOpened] = useState(false);


const [cinematic,setCinematic] = useState(false);


const [musicStarted,setMusicStarted] = useState(false);






useEffect(()=>{


document.body.style.overflow =

opened

?

"auto"

:

"hidden";



return()=>{


document.body.style.overflow="auto";


}



},[opened]);









function handleOpen(){



/*
 Start luxury cinematic transition
*/


setCinematic(true);





/*
 Wait for full cinematic effect
*/


setTimeout(()=>{


setOpened(true);


},2800);







/*
 Music after hero reveal
*/


setTimeout(()=>{


setMusicStarted(true);


},3800);



}









return (

<main

className="
relative
min-h-screen
overflow-hidden
"

>









{/* =================================
 ENVELOPE INTRO
================================= */}



<AnimatePresence>


{

!opened &&


<motion.div


exit={{

opacity:0,

scale:1.3,

filter:"blur(30px)"

}}



transition={{

duration:2

}}


>


<InvitationEnvelope

onOpen={handleOpen}

/>


</motion.div>



}


</AnimatePresence>













{/* =================================
 LUXURY CINEMATIC TRANSITION
================================= */}



{

cinematic && !opened &&


<>


<LuxuryTransition/>




</>


}














{/* =================================
 HERO
================================= */}



{

opened &&



<motion.section



id="home"



initial={{

opacity:0,

scale:1.08,

filter:"blur(15px)"

}}




animate={{

opacity:1,

scale:1,

filter:"blur(0px)"

}}




transition={{


duration:3,

ease:[

0.22,

1,

0.36,

1

]


}}



className="
relative
flex
min-h-screen
items-center
justify-center
overflow-hidden
"



>








{/* ================================
 CINEMATIC BACKGROUND
================================ */}





<motion.div



initial={{

scale:1.25

}}



animate={{


scale:1


}}




transition={{

duration:30,

ease:"easeInOut"

}}



className="
absolute
inset-0
bg-cover
bg-center
"





style={{


backgroundImage:

"url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop')"


}}


/>









{/* Dark luxury gradient */}



<div


className="
absolute
inset-0
bg-gradient-to-b
from-black/70
via-black/50
to-black/80
"

/>









{/* Gold atmosphere */}



<motion.div


animate={{


scale:[

1,

1.25,

1

],


opacity:[

0.3,

0.6,

0.3

]


}}



transition={{

duration:10,

repeat:Infinity

}}



className="
absolute
left-1/2
top-1/2
h-[700px]
w-[700px]
-translate-x-1/2
-translate-y-1/2
rounded-full
bg-yellow-400/20
blur-[200px]
"



/>









{/* Decorations */}



<FloatingHearts/>


<Petals/>




<MusicPlayer

autoPlayTrigger={musicStarted}

/>









{/* =================================
 CONTENT
================================= */}



<motion.div



initial={{

opacity:0,

y:80

}}



animate={{

opacity:1,

y:0

}}



transition={{

delay:.8,

duration:1.8,

ease:[

0.22,

1,

0.36,

1

]

}}




className="
relative
z-20
px-6
text-center
"

>










{/* Couple image frame */}



<motion.div



initial={{

opacity:0,

scale:.7,

rotateY:-30

}}



animate={{

opacity:1,

scale:1,

rotateY:0

}}



transition={{

duration:2,

delay:1

}}



>


<CoupleFrame/>


</motion.div>









{/* Wedding title */}



<motion.p



initial={{

opacity:0,

letterSpacing:"30px"

}}



animate={{

opacity:1,

letterSpacing:"10px"

}}



transition={{

duration:2,

delay:1.8

}}



className="
mt-10
text-xs
uppercase
text-yellow-300
"

>


THE WEDDING OF



</motion.p>













{/* Names */}



<motion.h1



initial={{

opacity:0,

scale:.6,

filter:"blur(20px)"

}}



animate={{

opacity:1,

scale:1,

filter:"blur(0px)"

}}



transition={{

duration:2,

delay:2.2

}}



className="
mt-6
font-serif
text-6xl
font-semibold
text-white
drop-shadow-[0_20px_60px_rgba(0,0,0,.9)]
md:text-8xl
"

>



Aziz






<motion.span


animate={{


scale:[

1,

1.15,

1

],


rotate:[

0,

5,

0

]


}}



transition={{


duration:4,

repeat:Infinity

}}



className="
mx-5
inline-block
text-yellow-400
"


>


&


</motion.span>






Souha



</motion.h1>












{/* Date */}



<motion.div



initial={{

opacity:0,

y:30

}}



animate={{

opacity:1,

y:0

}}



transition={{

delay:3,

duration:1

}}



className="
mt-10
font-serif
text-2xl
tracking-[8px]
text-gray-200
md:text-3xl
"


>


14 OCTOBER 2028



</motion.div>













{/* Golden line */}



<motion.div



initial={{

width:0

}}



animate={{

width:"220px"

}}



transition={{

delay:3.5,

duration:1.5

}}



className="
mx-auto
mt-10
h-[2px]
bg-gradient-to-r
from-transparent
via-yellow-400
to-transparent
"

/>













{/* Button */}



<motion.button



initial={{

opacity:0,

y:40

}}



animate={{

opacity:1,

y:0

}}



transition={{

delay:4,

duration:1

}}



whileHover={{


scale:1.08,


boxShadow:
"0 0 50px rgba(250,204,21,.7)"


}}



whileTap={{


scale:.95


}}



onClick={()=>{


document

.getElementById("countdown")

?.scrollIntoView({

behavior:"smooth"

})


}}



className="
mt-12
rounded-full
border
border-yellow-400
bg-yellow-400
px-12
py-4
font-semibold
text-black
transition
hover:bg-transparent
hover:text-yellow-300
"


>


DISCOVER OUR STORY



</motion.button>







</motion.div>












{/* =================================
 SCROLL INDICATOR
================================= */}




<motion.div



animate={{


y:[

0,

15,

0

],


opacity:[

.4,

1,

.4

]


}}



transition={{


duration:2.5,

repeat:Infinity

}}



className="
absolute
bottom-10
left-1/2
z-20
-translate-x-1/2
text-3xl
text-white
"


>


↓


</motion.div>









</motion.section>


}



</main>


);


}