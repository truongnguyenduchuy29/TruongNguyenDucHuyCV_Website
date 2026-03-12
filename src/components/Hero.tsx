import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Code2 } from 'lucide-react';
import { FaReact } from 'react-icons/fa';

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

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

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
      {/* ── Grid ── */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right,#ffffff0f 1px,transparent 1px),linear-gradient(to bottom,#ffffff0f 1px,transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* ── Background Glowing Orbs ── */}
      {/* Left orb – behind text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[620px] h-[620px] bg-sky-500/15 rounded-full blur-[120px] pointer-events-none" />
      {/* Right orb – behind image */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[580px] h-[580px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
      {/* Centre accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* ── Main Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* ════════════════════════════
              LEFT COLUMN
          ════════════════════════════ */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex">
              <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-sm text-sky-300 font-medium">
                {/* Pulsing dot */}
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
                </span>
                Welcome to my portfolio
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-6xl lg:text-7xl font-extrabold tracking-tighter leading-tight mt-6"
            >
              <span className="block text-slate-50">Truong Nguyen</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-300">
                Duc Huy
              </span>
            </motion.h1>

            {/* Typing role */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 text-2xl mt-4 font-semibold text-slate-300"
            >
              <span>I'm a</span>
              <span className="text-sky-400">
                {displayText}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                >
                  |
                </motion.span>
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-slate-400 text-lg max-w-lg leading-relaxed mt-6"
            >
              Building modern web applications, supporting enterprise systems,
              and creating amazing digital content with AI. Passionate about
              clean code and exceptional user experiences.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 mt-8 items-center"
            >
              {/* View Projects */}
              <motion.button
                onClick={scrollToProjects}
                whileHover={{
                  y: -4,
                  boxShadow: '0 0 30px -5px rgba(56,189,248,0.5)',
                }}
                whileTap={{ scale: 0.96 }}
                className="bg-sky-500 text-white px-7 py-3 rounded-xl font-semibold transition-all hover:bg-sky-400 flex items-center gap-2"
              >
                View Projects
                <ArrowRight size={17} />
              </motion.button>

              {/* Download CV */}
              <motion.button
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
                className="bg-white/5 border border-white/10 backdrop-blur-md text-slate-200 px-7 py-3 rounded-xl font-semibold transition-all hover:bg-white/10 hover:text-white flex items-center gap-2"
              >
                <Download size={17} />
                Download CV
              </motion.button>

              {/* Contact */}
              <motion.button
                onClick={scrollToContact}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="text-slate-400 hover:text-sky-400 transition-colors font-medium flex items-center gap-2 ml-2"
              >
                <Mail size={16} />
                Contact
              </motion.button>
            </motion.div>
          </motion.div>

          {/* ════════════════════════════
              RIGHT COLUMN
          ════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
            className="relative flex items-center justify-center"
          >
            {/* Outer glow ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[340px] h-[420px] lg:w-[420px] lg:h-[500px] bg-sky-500/10 rounded-[2rem] blur-2xl" />
            </div>

            {/* Image composition wrapper */}
            <div className="relative w-[320px] h-[400px] lg:w-[400px] lg:h-[480px] mx-auto">
              {/* Tilted glassmorphic background frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-2xl rounded-[2rem] transform rotate-3 scale-105 transition-transform duration-700 hover:rotate-0" />

              {/* Floating image */}
              <motion.img
                src="/src/img/cv.jpg"
                alt="Truong Nguyen Duc Huy - Portfolio"
                animate={{ y: [-8, 8, -8] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 w-full h-full object-cover rounded-[2rem] shadow-2xl z-10"
              />

              {/* Subtle gradient overlay on image */}
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-slate-950/40 via-transparent to-transparent z-10 pointer-events-none" />

              {/* ── Floating badge – TOP LEFT (React) ── */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0,
                }}
                className="absolute -left-12 top-10 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl flex items-center gap-2 shadow-xl z-20"
              >
                <FaReact className="text-sky-400 text-xl" />
                <span className="text-xs font-semibold text-slate-200 whitespace-nowrap">
                  React
                </span>
              </motion.div>

              {/* ── Floating badge – BOTTOM RIGHT (Clean Code) ── */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1.2,
                }}
                className="absolute -right-8 bottom-20 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl flex items-center gap-2 shadow-xl z-20"
              >
                <Code2 className="text-cyan-400" size={18} />
                <span className="text-xs font-semibold text-slate-200 whitespace-nowrap">
                  Clean Code
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
