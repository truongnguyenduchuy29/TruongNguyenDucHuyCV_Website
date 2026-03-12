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
          </span>{' '}
          and{' '}
          <span className="font-semibold text-sky-400">Frontend Developer</span>{' '}
          currently studying Information Technology at{' '}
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
          <span className="font-semibold text-sky-400">React</span> and{' '}
          <span className="font-semibold text-sky-400">TypeScript</span>, while
          also supporting enterprise systems and office users with technical
          solutions.
        </>
      ),
    },
    {
      text: (
        <>
          Beyond coding, I leverage{' '}
          <span className="font-semibold text-sky-400">AI tools</span> for video
          creation, automation, and digital content production to help teams
          work smarter.
        </>
      ),
    },
  ];

  const highlights = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description:
        'Building modern, responsive web applications with React and TypeScript',
    },
    {
      icon: Sparkles,
      title: 'AI Innovation',
      description:
        'Leveraging AI tools for automation, video creation, and content production',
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
    <section
      id="about"
      className="relative py-16 md:py-20 overflow-hidden bg-slate-950 scroll-mt-20"
    >
      {/* Background with subtle gradient */}
      <div className="absolute inset-0 bg-transparent"></div>

      {/* ── Grid – giống Hero ── */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right,#ffffff0f 1px,transparent 1px),linear-gradient(to bottom,#ffffff0f 1px,transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* ── Ambient Glowing Orbs – giống Hero ── */}
      {/* Left orb */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[620px] h-[620px] bg-sky-500/15 rounded-full blur-[120px] pointer-events-none" />
      {/* Right orb */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[580px] h-[580px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
      {/* Bottom centre accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter">
            <span className="text-slate-50">About</span>{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-300">
              Me
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 mt-2 tracking-wide font-medium">
            Student, Developer, and Tech Enthusiast
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          {/* LEFT COLUMN - Text Content with Dots on Border */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative flex items-center justify-center lg:justify-start"
          >
            {/* Vertical Line with Dots */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-slate-800/50 flex flex-col items-center justify-start pt-6 space-y-10">
              {paragraphs.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveParagraph(index)}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 transform -translate-x-[5px] ${
                    index === activeParagraph
                      ? 'bg-sky-400 ring-4 ring-sky-500/30 shadow-[0_0_15px_rgba(56,189,248,0.8)] scale-125'
                      : 'bg-slate-700 hover:bg-slate-500 cursor-pointer'
                  }`}
                />
              ))}
            </div>

            {/* Text Content - Centered */}
            <div className="pl-10 space-y-4 min-h-[180px] flex items-center justify-center">
              <motion.p
                key={activeParagraph}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.4 }}
                className="text-slate-300 text-sm md:text-base leading-relaxed font-medium text-center lg:text-left"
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
                {/* Glassmorphic Card */}
                <div className="relative bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:border-sky-500/30 hover:shadow-[0_0_40px_-10px_rgba(56,189,248,0.15)]">
                  {/* Icon Container */}
                  <div className="bg-white/5 border border-white/10 text-sky-400 p-3 rounded-2xl mb-4 inline-flex">
                    <item.icon size={22} />
                  </div>

                  {/* Card Content */}
                  <h3 className="text-xl font-bold text-slate-100 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm md:text-base">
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
