import { useEffect, useState } from 'react';

const BackgroundFX = () => {
  const [mouse, setMouse] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMove = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* 1. Ambient slow-breathing orbs */}
      <div
        className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full blur-[150px] opacity-[0.07] animate-pulse"
        style={{ background: '#8b5cf6', animationDuration: '9s' }}
      />
      <div
        className="absolute top-1/2 -right-40 w-[450px] h-[450px] rounded-full blur-[160px] opacity-[0.06] animate-pulse"
        style={{ background: '#6366f1', animationDuration: '12s' }}
      />

      {/* 2. Faint static dot grid */}
      <div
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage: 'radial-gradient(#525252 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* 3. Cursor-following spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(500px circle at ${mouse.x}px ${mouse.y}px, rgba(139, 92, 246, 0.09), transparent 65%)`,
        }}
      />
    </div>
  );
};

export default BackgroundFX;