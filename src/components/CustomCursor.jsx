import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const springConfig = { damping: 25, stiffness: 150 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleHover = (e) => {
      const target = e.target;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleHover);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleHover);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          x: cursorX,
          y: cursorY,
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      >
        <motion.div
          animate={{
            scale: isHovering ? 2.5 : 1,
            backgroundColor: isHovering ? 'rgba(0, 242, 255, 0.2)' : 'rgba(0, 242, 255, 0.4)',
            border: isHovering ? '1px solid rgba(0, 242, 255, 0.8)' : '1px solid rgba(0, 242, 255, 0.3)',
          }}
          className="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors duration-300"
        >
          <div className="w-1 h-1 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </>
  );
};

export default CustomCursor;
