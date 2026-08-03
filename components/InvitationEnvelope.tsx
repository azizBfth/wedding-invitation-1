"use client";

import { motion } from "framer-motion";
import { useState } from "react";


interface Props {
    onOpen: () => void;
}


export default function InvitationEnvelope({
    onOpen,
}: Props) {


    const [opened, setOpened] = useState(false);
    const [leaving, setLeaving] = useState(false);


    const particles = Array.from({
        length: 50
    });



    function openInvitation() {


        if (opened) return;


        setOpened(true);



        setTimeout(() => {

            setLeaving(true);

        }, 2200);



        setTimeout(() => {

            onOpen();

        }, 3600);


    }





    return (

        <div

            className="
fixed
inset-0
z-[100]
flex
items-center
justify-center
overflow-hidden
bg-gradient-to-br
from-[#faf9f7]
via-[#ece8e3]
to-[#d5d0c8]
px-4
"

            style={{
                perspective: "2000px"
            }}

        >





            {/* Luxury moving light */}



            <motion.div


                animate={{

                    x: [
                        "-20%",
                        "20%",
                        "-20%"
                    ],

                    y: [
                        "-10%",
                        "20%",
                        "-10%"
                    ]

                }}


                transition={{

                    duration: 20,

                    repeat: Infinity,

                    ease: "easeInOut"

                }}


                className="
absolute
left-[-20%]
top-[-20%]
h-[900px]
w-[900px]
rounded-full
bg-white/80
blur-[150px]
"

            />







            <motion.div


                animate={{

                    x: [
                        "20%",
                        "-20%",
                        "20%"
                    ],

                    y: [
                        "20%",
                        "-10%",
                        "20%"
                    ]

                }}


                transition={{

                    duration: 25,

                    repeat: Infinity,

                    ease: "easeInOut"

                }}


                className="
absolute
right-[-20%]
bottom-[-20%]
h-[900px]
w-[900px]
rounded-full
bg-[#eadfd2]/60
blur-[150px]
"

            />








            {/* Floating particles */}



            {

                particles.map((_, i) => (


                    <motion.span


                        key={i}


                        initial={{


                            opacity: 0,

                            y: "100vh",

                            x: `${Math.random() * 100}vw`


                        }}



                        animate={{


                            opacity: [
                                0,
                                1,
                                .7,
                                0
                            ],


                            y: "-20vh",


                            rotate: 360


                        }}



                        transition={{


                            duration:
                                10 + Math.random() * 15,


                            repeat: Infinity,


                            delay:
                                Math.random() * 8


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









            {/* Cinematic flash */}



            {

                leaving &&


                <motion.div


                    initial={{

                        opacity: 0,

                        scale: 0

                    }}



                    animate={{


                        opacity: [
                            0,
                            1,
                            0
                        ],


                        scale: 3


                    }}



                    transition={{


                        duration: 1.5


                    }}



                    className="
fixed
inset-0
z-[300]
rounded-full
bg-white
pointer-events-none
"

                />


            }









            {/* Envelope camera zoom */}




            <motion.div



                onClick={openInvitation}



                initial={{

                    opacity: 0,

                    scale: .75,

                    rotateX: 20

                }}




                animate={


                    leaving


                        ?


                        {

                            scale: 2.5,

                            opacity: 0,

                            filter: "blur(20px)"

                        }


                        :


                        {

                            opacity: 1,

                            scale: 1,

                            rotateX: 0

                        }


                }



                transition={{


                    duration: 1.4,


                    ease: "easeInOut"


                }}



                whileHover={

                    !opened

                        ?

                        {

                            scale: 1.04,

                            rotateY: 5

                        }


                        :

                        {}

                }



                className="
relative
cursor-pointer
"



            >




                {/* Invitation card */}



                <motion.div


                    animate={

                        opened


                            ?


                            {

                                y: -420,

                                scale: 1.12,

                                rotateX: -15,

                                opacity: 0


                            }


                            :


                            {

                                y: 0


                            }


                    }



                    transition={{


                        duration: 1.8


                    }}



                    className="
absolute
left-1/2
top-14
z-10
h-[390px]
w-[300px]
-translate-x-1/2
rounded-xl
border
border-gray-200
bg-gradient-to-br
from-white
to-[#f5f1eb]
shadow-[0_40px_100px_rgba(0,0,0,.25)]
"

                >


                    <div

                        className="
absolute
inset-5
rounded-lg
border
border-gray-200
"

                    />



                    <div

                        className="
flex
h-full
flex-col
items-center
justify-center
p-8
text-center
"

                    >


                        <p className="
text-[10px]
tracking-[6px]
text-gray-400
">

                            TOGETHER WITH THEIR FAMILIES

                        </p>


                        <h1 className="
mt-10
font-serif
text-6xl
text-gray-700
">

                            Aziz

                            <br />


                            <span className="text-gray-400">
                                &
                            </span>


                            <br />


                            Souha


                        </h1>



                        <p className="
mt-10
tracking-[4px]
text-gray-500
">

                            14 OCTOBER 2028

                        </p>


                    </div>


                </motion.div>
                {/* Envelope body */}


                <div

                    className="
relative
h-[330px]
w-[470px]
max-w-[95vw]
overflow-hidden
rounded-3xl
bg-gradient-to-br
from-[#ffffff]
via-[#f8f5f0]
to-[#ded8cf]
shadow-[0_60px_140px_rgba(0,0,0,.35)]
"

                >




                    {/* Luxury silver border */}


                    <div

                        className="
absolute
inset-5
rounded-2xl
border
border-white
shadow-[inset_0_0_35px_rgba(255,255,255,.9)]
"

                    />






                    {/* Inner paper */}


                    <div

                        className="
absolute
inset-10
rounded-2xl
bg-gradient-to-br
from-white/90
to-gray-200/70
"

                    />







                    {/* Moving reflection */}



                    <motion.div


                        animate={{

                            x: [
                                "-150%",
                                "200%"
                            ]

                        }}



                        transition={{


                            duration: 5,

                            repeat: Infinity,

                            ease: "linear"


                        }}



                        className="
absolute
inset-0
z-20
skew-x-12
bg-gradient-to-r
from-transparent
via-white/50
to-transparent
"

                    />








                    {/* Left envelope fold */}



                    <div


                        className="
absolute
bottom-0
left-0
h-1/2
w-1/2
bg-gray-200/80
"



                        style={{

                            clipPath:
                                "polygon(0 100%,100% 0,100% 100%)"

                        }}


                    />








                    {/* Right envelope fold */}



                    <div


                        className="
absolute
bottom-0
right-0
h-1/2
w-1/2
bg-gray-300/70
"



                        style={{


                            clipPath:
                                "polygon(0 0,100% 100%,0 100%)"


                        }}


                    />









                    {/* Top flap opening */}



                    <motion.div



                        animate={

                            opened


                                ?


                                {

                                    rotateX: -180,

                                    y: -15


                                }


                                :


                                {

                                    rotateX: 0

                                }


                        }



                        transition={{


                            duration: 1.3,

                            delay: .3


                        }}



                        style={{


                            transformOrigin: "top center",

                            transformStyle: "preserve-3d"


                        }}



                        className="
absolute
top-0
left-0
z-30
h-1/2
w-full
bg-gradient-to-br
from-white
to-gray-300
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
border-l-[235px]
border-r-[235px]
border-t-[150px]
border-l-transparent
border-r-transparent
border-t-gray-200
"

                        />



                    </motion.div>









                    {/* Wax seal */}



                    <motion.div



                        animate={

                            opened


                                ?


                                {

                                    scale: 2,

                                    opacity: 0,

                                    rotate: 45


                                }


                                :


                                {

                                    scale: 1,

                                    opacity: 1


                                }


                        }



                        transition={{


                            duration: .8


                        }}



                        className="
absolute
left-1/2
top-1/2
z-40
flex
h-28
w-28
-translate-x-1/2
-translate-y-1/2
items-center
justify-center
rounded-full
border
border-white
bg-gradient-to-br
from-white
to-gray-300
shadow-[0_20px_50px_rgba(0,0,0,.25)]
"

                    >



                        <span

                            className="
font-serif
text-3xl
font-bold
text-gray-500
"

                        >

                            A&S

                        </span>



                    </motion.div>






                </div>





            </motion.div>









            {/* Click text */}



            {

                !opened &&



                <motion.div



                    initial={{

                        opacity: 0,

                        y: 20

                    }}



                    animate={{


                        opacity: 1,

                        y: 0


                    }}



                    transition={{


                        delay: 1.5


                    }}



                    className="
absolute
bottom-20
text-sm
tracking-[8px]
text-gray-500
"

                >

                    CLICK TO OPEN


                </motion.div>


            }






        </div>


    );

}