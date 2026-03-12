import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';

const Hero = () => {
  const roles = useMemo(
    () => ['FRONTEND DEVELOPER', 'IT SUPPORT', 'AI CONTENT CREATOR'],
    []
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
      isDeleting ? 40 : 80
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole, roles]);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Background Pattern Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      {/* Large Ambient Glowing Orbs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-sky-500/15 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-pulse"></div>
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/15 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none animate-pulse"
        style={{ animationDelay: '1s' }}
      ></div>
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* LEFT COLUMN - Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Stunning Badge with Pulsing Dot */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 hover:bg-white/10 transition-all duration-300 group"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-cyan-400 rounded-full"
              ></motion.div>
              <span className="text-sm font-medium text-sky-300">
                Welcome to my portfolio
              </span>
            </motion.div>

            {/* Massive Bold Name with Gradient */}
            <motion.div variants={itemVariants} className="space-y-2">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-tight">
                <span className="block text-slate-50">Truong Nguyen</span>
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-300 to-cyan-400">
                  Duc Huy
                </span>
              </h1>
            </motion.div>

            {/* Typing Effect Roles */}
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="flex items-baseline gap-4">
                <span className="text-base md:text-lg font-semibold text-slate-300">
                  I'm a
                </span>
                <div className="h-9 md:h-11 relative">
                  <motion.p
                    className="text-2xl md:text-3xl font-semibold text-cyan-400"
                    key={currentRole}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {displayText}
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                      className="ml-2"
                    >
                      |
                    </motion.span>
                  </motion.p>
                </div>
              </div>
            </motion.div>

            {/* Elegant Description */}
            <motion.p
              variants={itemVariants}
              className="text-slate-400 text-lg leading-relaxed max-w-lg mt-6"
            >
              Building modern web applications, supporting enterprise systems,
              and creating amazing digital content with AI. Passionate about
              clean code and exceptional user experiences.
            </motion.p>

            {/* Modern Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-6"
            >
              <motion.button
                onClick={scrollToProjects}
                whileHover={{
                  y: -3,
                  boxShadow: '0 0 30px -5px rgba(56, 189, 248, 0.5)',
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-sky-500 text-white px-8 py-3 rounded-xl font-medium transition-all hover:bg-sky-400 flex items-center gap-2 shadow-lg"
              >
                View Projects
                <ArrowRight size={18} />
              </motion.button>

              <motion.button
                whileHover={{
                  y: -3,
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/5 border border-white/10 backdrop-blur-md text-white px-8 py-3 rounded-xl font-medium transition-all hover:bg-white/10 flex items-center gap-2"
              >
                <Download size={18} />
                Download CV
              </motion.button>

              <motion.button
                onClick={scrollToContact}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="text-slate-300 hover:text-cyan-400 px-8 py-3 rounded-xl font-medium transition-all flex items-center gap-2 group"
              >
                <Mail size={18} />
                Contact
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN - Premium Image Composition */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-full flex items-center justify-center"
          >
            {/* Main Floating Image Container */}
            <motion.div
              animate={{
                y: [-15, 15, -15],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full max-w-sm"
            >
              {/* Glassmorphism Frame with Gradient Border */}
              <div className="relative rounded-3xl p-2 bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-lg shadow-2xl overflow-hidden group">
                {/* Gradient Border Overlay */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/30 via-sky-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                {/* Image with Inner Shadow */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-800/50">
                  <img
                    src="/src/img/cv.jpg"
                    alt="Truong Nguyen Duc Huy - Portfolio"
                    className="w-full h-auto object-cover"
                  />
                  {/* Inner Shadow & Overlay */}
                  <div className="absolute inset-0 rounded-2xl shadow-inner shadow-black/30"></div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-transparent to-transparent mix-blend-overlay pointer-events-none"></div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
