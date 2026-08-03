"use client";

import {useRef,useState} from "react";

import {
Music,
Pause
} from "lucide-react";


export default function MusicPlayer(){

const audioRef =
useRef<HTMLAudioElement>(null);


const [playing,setPlaying]=useState(false);



function toggle(){

if(!audioRef.current)
return;


if(playing){

audioRef.current.pause();

}else{

audioRef.current.play();

}


setPlaying(!playing);

}


return (

<>

<audio
ref={audioRef}
src="/music/wedding.mp3"
/>


<button

onClick={toggle}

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
<Pause/>
:
<Music/>
}

</button>


</>

)

}