"use client";

import { useEffect, useState } from "react";

interface StarInstance {
  id: number;
  top: number;
  left: number;
  delay: number;
  duration: number;
}

export default function ShootingStars({ count = 6 }: { count?: number }) {
  const [stars, setStars] = useState<StarInstance[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: count }).map((_, idx) => ({
    id: idx,
    top: Math.random() * 9,     
    left: 30 + Math.random() * 70, 
    delay: Math.random() * 8,     
    duration: 2.5 + Math.random() * 3, 
  }));
  setStars(generated);
  }, [count]);

  function rotate(arg0: number, deg: any): import("csstype").Property.Transform | undefined {
    throw new Error("Function not implemented.");
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none h-full w-full">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-linear-to-r from-white to-transparent rounded-full animate-shooting-star"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: "80px",            
            height: "2px",             
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
}