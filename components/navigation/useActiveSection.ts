"use client";

import {
useEffect,
useState
} from "react";


export function useActiveSection(){


const [active,setActive]=useState("home");


useEffect(()=>{


const sections =
document.querySelectorAll("section");


const observer =
new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

setActive(
entry.target.id
);

}

})


},
{
threshold:.5
}
);



sections.forEach(section=>
observer.observe(section)
);



return ()=>observer.disconnect();



},[]);



return active;

}