import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const roles = useMemo(
    () => ['FRONTEND DEVELOPER', 'IT SUPPORT', 'AI CONTENT CREATOR'],
    [],
  );
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentWord.length) {
            setDisplayText(currentWord.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2500);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80,
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole, roles]);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.14, delayChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: 'easeOut' as const },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      {/* ── Orbs ── */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* ── Main Content ── */}
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-20 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex mb-6">
            <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-sky-300 font-semibold tracking-wider uppercase">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-sky-400" />
              </span>
              Welcome to my portfolio
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="font-black tracking-tight leading-[1.05] mb-4"
          >
            <span className="block text-white text-5xl lg:text-6xl xl:text-7xl">
              Truong Nguyen
            </span>
            <span className="block text-5xl lg:text-6xl xl:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-300 drop-shadow-[0_0_30px_rgba(56,189,248,0.4)]">
              Duc Huy
            </span>
          </motion.h1>

          {/* Typing role */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 mb-5"
          >
            <span className="text-slate-400 text-base font-medium">I'm a</span>
            <span className="text-sky-400 text-base font-bold tracking-wide">
              {displayText}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.85, repeat: Infinity }}
                className="ml-0.5"
              >
                |
              </motion.span>
            </span>
          </motion.div>

          {/* Divider line */}
          <motion.div
            variants={itemVariants}
            className="w-12 h-px bg-gradient-to-r from-sky-400 to-transparent mb-5 mx-auto"
          />

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed mb-8"
          >
            Building modern web applications, supporting enterprise systems, and
            creating amazing digital content with AI. Passionate about clean
            code and exceptional user experiences.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4"
          >
            <motion.button
              onClick={scrollToProjects}
              data-magnetic
              whileHover={{
                y: -3,
                boxShadow: '0 0 35px -5px rgba(56,189,248,0.6)',
              }}
              whileTap={{ scale: 0.96 }}
              className="group bg-gradient-to-r from-sky-500 to-cyan-400 text-white px-7 py-3 rounded-xl font-bold text-sm tracking-wide transition-all flex items-center gap-2 shadow-[0_0_20px_-5px_rgba(56,189,248,0.4)]"
            >
              View Projects
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </motion.button>

            {/* Availability badge */}
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for work
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
