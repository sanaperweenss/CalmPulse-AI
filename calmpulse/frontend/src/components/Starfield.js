import React, { useEffect, useRef } from 'react';

export default function Starfield() {
  const ref = useRef();
  useEffect(() => {
    const stars = [];
    for (let i = 0; i < 90; i++) {
      const s = document.createElement('div');
      const size = Math.random() < 0.7 ? 2 : 4;
      Object.assign(s.style, {
        position: 'fixed', width: size + 'px', height: size + 'px',
        background: '#FFE88A', top: Math.random() * 80 + '%',
        left: Math.random() * 100 + '%', zIndex: 0, pointerEvents: 'none',
        animation: `twinkle ${1.5 + Math.random() * 2}s ${Math.random() * 3}s infinite alternate`
      });
      ref.current?.appendChild(s);
      stars.push(s);
    }
    return () => stars.forEach(s => s.remove());
  }, []);

  return (
    <>
      <style>{`@keyframes twinkle{0%{opacity:.2;transform:scale(1)}100%{opacity:1;transform:scale(1.4)}}`}</style>
      <div ref={ref} style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }} />
    </>
  );
}
