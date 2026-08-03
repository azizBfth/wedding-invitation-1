"use client";

import {motion} from "framer-motion";


export default function OpeningTransition(){

return (

<motion.div

initial={{
opacity:0
}}

animate={{
opacity:1
}}

exit={{
opacity:0
}}

className="
fixed
inset-0
z-[100]
bg-black
"

>

</motion.div>

)

}