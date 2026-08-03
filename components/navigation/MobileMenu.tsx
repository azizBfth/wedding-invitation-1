"use client";


import {
useState
} from "react";


import {
Menu,
X
} from "lucide-react";


const links=[
"Home",
"Story",
"Details",
"Gallery",
"RSVP"
];


export default function MobileMenu(){


const [open,setOpen]=useState(false);


return (

<>


<button

onClick={()=>setOpen(!open)}

className="
md:hidden
text-yellow-300
"

>

{
open
?
<X/>
:
<Menu/>
}

</button>



{

open && (

<div

className="
fixed
inset-0
z-50
bg-black/90
flex
flex-col
items-center
justify-center
gap-10
"

>


{
links.map(item=>(

<a

key={item}

href={`#${item.toLowerCase()}`}

onClick={()=>setOpen(false)}

className="
text-3xl
text-white
hover:text-yellow-300
"

>

{item}

</a>

))
}



</div>

)

}



</>

)

}