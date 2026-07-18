// Swimming fish animation across screen
import { useState, useEffect } from 'react';

const FISH_TYPES = ['🐠','🐟','🐡','🦑','🐙'];

function Fish({ id, top, emoji, duration, delay, size }) {
  return (
    <div
      className="fish-swim"
      key={id}
      style={{
        top,
        fontSize: size,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
    >
      {emoji}
    </div>
  );
}

export default function FishAnimation() {
  const [fishes] = useState(() =>
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      top: `${10 + Math.random() * 80}%`,
      emoji: FISH_TYPES[i % FISH_TYPES.length],
      duration: 14 + Math.random() * 12,
      delay: Math.random() * 20,
      size: `${1.2 + Math.random() * 1.2}rem`,
    }))
  );

  return (
    <>
      {fishes.map(f => <Fish key={f.id} {...f} />)}
    </>
  );
}
