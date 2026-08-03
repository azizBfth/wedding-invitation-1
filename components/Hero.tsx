"use client";

import { useState } from "react";

import { motion } from "framer-motion";

import InvitationEnvelope from "./InvitationEnvelope";
import FloatingHearts from "./FloatingHearts";
import GoldenParticles from "./GoldenParticles";
import CoupleFrame from "./hero/CoupleFrame";
import Petals from "./hero/Petals";
import MusicPlayer from "./hero/MusicPlayer";

export default function Hero() {


    const [opened, setOpened] = useState(false);

    const [transition, setTransition] = useState(false);

const [musicStarted,setMusicStarted] = useState(false);

    function handleOpen() {
 setTransition(true);


    setTimeout(()=>{

        setOpened(true);

        // Start music after transition
        setMusicStarted(true);

    },2500);

    }



    if (!opened) {


        return (

            <div className="relative">

                {
                    transition && <GoldenParticles />
                }


                <InvitationEnvelope
                    onOpen={handleOpen}
                />


            </div>

        )


    }



    return (

        <section
            id="home"
            className="
relative
flex
min-h-screen
items-center
justify-center
overflow-hidden
"
        >


            {/* Background */}

            <motion.div

                initial={{
                    opacity: 0,
                    scale: 1.2
                }}

                animate={{
                    opacity: 1,
                    scale: 1
                }}

                transition={{
                    duration: 2
                }}

                className="
absolute
inset-0
bg-cover
bg-center
"

                style={{

                    backgroundImage:

                        "url('https://images.unsplash.com/photo-1519741497674-611481863552')"

                }}

            />



            <div
                className="
absolute
inset-0
bg-black/60
"
            />



            <FloatingHearts />



            <Petals />

            <MusicPlayer     autoPlayTrigger={musicStarted}
/>


            <motion.div

                initial={{
                    opacity: 0,
                    y: 50
                }}

                animate={{
                    opacity: 1,
                    y: 0
                }}

                className="
relative
z-20
px-6
text-center
"

            >


                <CoupleFrame />


                <p
                    className="
uppercase
tracking-[10px]
text-yellow-300
"
                >

                    THE WEDDING OF

                </p>



                <h1
                    className="
mt-6
font-serif
text-6xl
text-white
md:text-8xl
"
                >

                    Aziz

                    <span
                        className="
mx-4
text-yellow-400
"
                    >
                        &
                    </span>

                    Souha

                </h1>




                <p
                    className="
mt-8
text-3xl
text-gray-200
"
                >

                    14 October 2028

                </p>




                <button

                    onClick={() => {

                        document
                            .getElementById("countdown")
                            ?.scrollIntoView({
                                behavior: "smooth"
                            })

                    }}

                    className="
mt-10
rounded-full
border
border-yellow-300
px-10
py-4
text-yellow-300
transition
hover:bg-yellow-300
hover:text-black
"

                >

                    Discover Our Story

                </button>


            </motion.div>



        </section>

    )

}