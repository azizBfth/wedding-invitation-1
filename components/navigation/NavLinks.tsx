"use client";

const links = [
    {
        name:"Home",
        href:"#home"
    },
    {
        name:"Story",
        href:"#story"
    },
    {
        name:"Details",
        href:"#details"
    },
    {
        name:"Gallery",
        href:"#gallery"
    },
    {
        name:"RSVP",
        href:"#rsvp"
    }
];


export default function NavLinks(){

return (

<ul className="
hidden
items-center
gap-8
md:flex
">

{
links.map(link=>(

<li key={link.name}>

<a

href={link.href}

className="
relative
text-sm
uppercase
tracking-widest
text-white
transition
hover:text-yellow-300
group
"

>

{link.name}


<span

className="
absolute
bottom-[-8px]
left-0
h-[2px]
w-0
bg-yellow-300
transition-all
group-hover:w-full
"

/>


</a>

</li>

))
}

</ul>

)

}