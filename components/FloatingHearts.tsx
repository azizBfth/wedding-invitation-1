"use client";

import { Heart } from "lucide-react";

export default function FloatingHearts() {
  const hearts = Array.from({ length: 18 });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((_, index) => (
        <Heart
          key={index}
          className="absolute text-amber-300/20 animate-pulse"
          size={18 + Math.random() * 18}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }}
        />
      ))}
    </div>
  );
}