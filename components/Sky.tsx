"use client";

import { useEffect, useState } from "react";

interface Star {
  top: number;
  left: number;
}

export default function Sky({ numberOfStar }: { numberOfStar: number }) {
  const [stars, setStars] = useState<Star[]>([]);

  // useEffect only runs on the client browser, preventing server-side mismatches
  useEffect(() => {
    const generatedStars = Array.from({ length: numberOfStar }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
    }));
    setStars(generatedStars);
  }, [numberOfStar]);

  return (
    <div className="absolute inset-0 h-full w-full pointer-events-none">
      {stars.map((star, index) => (
        <div
          key={index}
          className="size-0.5 bg-white rounded-full absolute"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
          }}
        />
      ))}
    </div>
  );
}