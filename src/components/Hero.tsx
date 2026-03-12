import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { FaFacebook, FaGithub } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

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
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[620px] h-[620px] bg-sky-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[580px] h-[580px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* ── Main Content ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ════════════ LEFT COLUMN ════════════ */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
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
              <span className="text-slate-400 text-base font-medium">
                I'm a
              </span>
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
              className="w-12 h-px bg-gradient-to-r from-sky-400 to-transparent mb-5"
            />

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-slate-400 text-sm md:text-base max-w-md leading-relaxed mb-8"
            >
              Building modern web applications, supporting enterprise systems,
              and creating amazing digital content with AI. Passionate about
              clean code and exceptional user experiences.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4"
            >
              <motion.button
                onClick={scrollToProjects}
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

          {/* ════════════ RIGHT COLUMN ════════════ */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
            className="flex flex-col items-center justify-center"
          >
            {/* Image wrapper */}
            <div className="relative w-[280px] h-[360px] lg:w-[340px] lg:h-[420px] mx-auto">
              {/* Glow behind image */}
              <div className="absolute inset-0 bg-sky-500/10 rounded-[2rem] blur-2xl scale-110 pointer-events-none" />

              {/* Rotating glassmorphic frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-400/20 via-white/5 to-transparent border border-white/15 backdrop-blur-xl rounded-[2rem] rotate-3 scale-105 transition-transform duration-700 hover:rotate-0" />

              {/* Image */}
              <motion.img
                src="/src/img/cv.jpg"
                alt="Truong Nguyen Duc Huy"
                animate={{ y: [-6, 6, -6] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 w-full h-full object-cover rounded-[2rem] shadow-2xl z-10"
              />

              {/* Bottom gradient on image */}
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-slate-950/50 via-transparent to-transparent z-10 pointer-events-none" />
            </div>

            {/* ── Social Dock ── */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: 'easeOut' }}
              className="mt-6 flex items-center gap-2 bg-slate-800/60 border border-slate-600/50 backdrop-blur-xl rounded-2xl px-4 py-2.5 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            >
              {/* Gmail */}
              <a
                href="mailto:truongnguyenduchuy29@gmail.com"
                aria-label="Gmail"
                className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-300 hover:text-red-400 hover:bg-red-500/10 hover:-translate-y-0.5 transition-all duration-200 text-lg"
              >
                <SiGmail />
              </a>

              <span className="w-px h-5 bg-slate-600/60" />

              {/* Zalo */}
              <a
                href="https://zalo.me/0334023662"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Zalo"
                className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-300 hover:text-blue-400 hover:bg-blue-500/10 hover:-translate-y-0.5 transition-all duration-200"
              >
                <MessageCircle size={18} />
              </a>

              <span className="w-px h-5 bg-slate-600/60" />

              {/* Facebook */}
              <a
                href="https://www.facebook.com/duchuy2909"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-300 hover:text-blue-500 hover:bg-blue-500/10 hover:-translate-y-0.5 transition-all duration-200 text-lg"
              >
                <FaFacebook />
              </a>

              <span className="w-px h-5 bg-slate-600/60" />

              {/* GitHub */}
              <a
                href="https://github.com/truongnguyenduchuy29"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200 text-lg"
              >
                <FaGithub />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
