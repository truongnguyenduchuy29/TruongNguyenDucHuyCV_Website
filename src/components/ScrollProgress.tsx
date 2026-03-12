import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const spring = useSpring(0, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? scrollTop / docHeight : 0;
      setProgress(pct);
      spring.set(pct);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [spring]);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[100] pointer-events-none">
      {/* track */}
      <div className="absolute inset-0 bg-white/5" />
      {/* fill */}
      <motion.div
        className="absolute top-0 left-0 h-full bg-gradient-to-r from-violet-500 via-sky-400 to-cyan-400"
        style={{ scaleX: spring, transformOrigin: 'left' }}
      />
      {/* glow dot at tip */}
      {progress > 0.01 && (
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_2px_rgba(56,189,248,0.8)]"
          style={{
            left: `calc(${progress * 100}% - 4px)`,
          }}
        />
      )}
    </div>
  );
};

export default ScrollProgress;
