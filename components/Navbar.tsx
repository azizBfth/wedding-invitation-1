"use client";

export default function Navbar() {
  return (
    <nav className="fixed left-0 top-0 z-50 w-full bg-black/20 backdrop-blur-xl">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

        <div className="text-3xl font-bold text-amber-400">
          A & S
        </div>

        <ul className="hidden gap-8 text-white md:flex">
  <li>
    <a href="#" className="hover:text-amber-300 transition-colors">
      Home
    </a>
  </li>

  <li>
    <a href="#story" className="hover:text-amber-300 transition-colors">
      Our Story
    </a>
  </li>

  <li>
    <a href="#gallery" className="hover:text-amber-300 transition-colors">
      Gallery
    </a>
  </li>

  <li>
    <a href="#rsvp" className="hover:text-amber-300 transition-colors">
      RSVP
    </a>
  </li>
</ul>

      </div>

    </nav>
  );
}