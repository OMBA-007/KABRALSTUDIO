import React, { useEffect, useState } from 'react';

const SpotlightCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setOpacity(1);
    };

    const handleMouseLeave = () => {
      setOpacity(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Light Mode Spotlight - Subtle Brand Purple Glow */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500 dark:hidden mix-blend-multiply"
        style={{
          background: `radial-gradient(600px at ${position.x}px ${position.y}px, rgba(144, 0, 255, 0.05), transparent 80%)`,
          opacity: opacity
        }}
      />
      
      {/* Dark Mode Spotlight - Luminous Blue/Purple effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500 hidden dark:block mix-blend-screen"
        style={{
          background: `radial-gradient(800px at ${position.x}px ${position.y}px, rgba(144, 0, 255, 0.1), transparent 80%)`,
          opacity: opacity
        }}
      />
    </>
  );
};

export default SpotlightCursor;