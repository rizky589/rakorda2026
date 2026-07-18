import { useEffect, useState } from 'react';

const BUBBLE_COUNT = 18;

function generateBubbles() {
  return Array.from({ length: BUBBLE_COUNT }, (_, i) => ({
    id: i,
    size: Math.random() * 40 + 8,
    left: Math.random() * 100,
    delay: Math.random() * 12,
    duration: Math.random() * 8 + 7,
  }));
}

export default function Bubbles() {
  const [bubbles] = useState(generateBubbles);

  return (
    <>
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="bubble"
          style={{
            width:  b.size,
            height: b.size,
            left:   `${b.left}%`,
            animationDuration: `${b.duration}s`,
            animationDelay:    `${b.delay}s`,
          }}
        />
      ))}
    </>
  );
}
