"use client";

import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";


export default function MusicPlayer({
    autoPlayTrigger
}: {
    autoPlayTrigger:boolean
}) {

    const audioRef = useRef<HTMLAudioElement>(null);

    const [playing,setPlaying] = useState(false);


    useEffect(()=>{

        if(autoPlayTrigger && audioRef.current){

            audioRef.current
                .play()
                .then(()=>{
                    setPlaying(true);
                })
                .catch((error)=>{
                    console.log(
                        "Autoplay blocked:",
                        error
                    );
                });

        }

    },[autoPlayTrigger]);



    function toggleMusic(){

        if(!audioRef.current)
            return;


        if(playing){

            audioRef.current.pause();
            setPlaying(false);

        }else{

            audioRef.current.play();
            setPlaying(true);

        }

    }


    return (

        <>
            <audio
                ref={audioRef}
                src="/music/wedding.mp3"
                loop
            />


            <button

            onClick={toggleMusic}

            className="
            fixed
            right-6
            top-24
            z-50
            rounded-full
            bg-yellow-400
            p-4
            text-black
            shadow-xl
            "

            >

            {
                playing
                ?
                <Music/>
                :
                <VolumeX/>
            }


            </button>

        </>

    )

}