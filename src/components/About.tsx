import { motion } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';
import { useState } from 'react';

const About = () => {
  const [activeParagraph, setActiveParagraph] = useState(0);

  const paragraphs = [
    {
      text: (
        <>
          I am an{' '}
          <span className="font-semibold text-sky-400">
            IT Support Specialist
          </span>
          {' '}and{' '}
          <span className="font-semibold text-sky-400">
            Frontend Developer
          </span>
          {' '}currently studying Information Technology at{' '}
          <span className="font-semibold text-sky-400">
            Industrial University of Ho Chi Minh City
          </span>
          .
        </>
      ),
    },
    {
      text: (
        <>
          I specialize in building modern web interfaces using{' '}
          <span className="font-semibold text-sky-400">
            React
          </span>
          {' '}and{' '}
          <span className="font-semibold text-sky-400">
            TypeScript
          </span>
          , while also supporting enterprise systems and office users with technical solutions.
        </>
      ),
    },
    {
      text: (
        <>
          Beyond coding, I leverage{' '}
          <span className="font-semibold text-sky-400">
            AI tools
          </span>
          {' '}for video creation, automation, and digital content production to help teams work smarter.
        </>
      ),
    },
  ];

  const highlights = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description: 'Building modern, responsive web applications with React and TypeScript',
    },
    {
      icon: Sparkles,
      title: 'AI Innovation',
      description: 'Leveraging AI tools for automation, video creation, and content production',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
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
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900/50 to-slate-950"></div>

      {/* Ambient Glowing Orbs */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-sky-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter">
            <span className="text-slate-50">About</span>
            {' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400">
              Me
            </span>
          </h2>
          <p className="text-lg text-slate-400 mt-6 tracking-wide font-medium">
            Student, Developer, and Tech Enthusiast
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT COLUMN - Text Content with Dots on Border */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative flex items-center justify-center lg:justify-start"
          >
            {/* Vertical Line with Dots */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-sky-500/30 via-sky-500/20 to-transparent flex flex-col items-center justify-start pt-8 space-y-16">
              {paragraphs.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveParagraph(index)}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 transform -translate-x-1 ${
                    index === activeParagraph
                      ? 'bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)] scale-125'
                      : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>

            {/* Text Content - Centered */}
            <div className="pl-16 space-y-6 min-h-[250px] flex items-center justify-center">
              <motion.p
                key={activeParagraph}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.4 }}
                className="text-xl text-slate-300 leading-relaxed text-center lg:text-left"
              >
                {paragraphs[activeParagraph].text}
              </motion.p>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - Feature Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                {/* Card Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-blue-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg -z-10"></div>

                {/* Glassmorphic Card */}
                <div className="relative bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-7 transition-all duration-300 group-hover:bg-white/10 group-hover:border-sky-500/30 group-hover:shadow-[0_0_30px_-5px_rgba(56,189,248,0.3)]">
                  {/* Icon Container */}
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                      className="bg-sky-500/10 border border-sky-500/20 text-sky-400 p-3 rounded-xl flex-shrink-0"
                    >
                      <item.icon size={32} />
                    </motion.div>
                  </div>

                  {/* Card Content */}
                  <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-sky-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-base">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
