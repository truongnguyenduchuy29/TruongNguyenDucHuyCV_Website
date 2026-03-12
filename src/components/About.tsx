import { motion } from 'framer-motion';
import { GraduationCap, Code2, Sparkles, MapPin, User } from 'lucide-react';

const About = () => {
  const stats = [
    { value: '4+', label: 'Projects' },
    { value: '2+', label: 'Yrs Coding' },
    { value: '3+', label: 'Tech Stacks' },
    { value: '1', label: 'Internship' },
  ];

  const tags = [
    { icon: GraduationCap, text: 'IUH – Information Technology' },
    { icon: Code2, text: 'React · TypeScript · Tailwind' },
    { icon: Sparkles, text: 'AI Tools & Automation' },
  ];

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 overflow-hidden bg-slate-950 scroll-mt-20"
    >
      {/* ── Orbs ── */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── Label ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-4"
        >
          <span className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full">
            <User size={12} /> About Me
          </span>
        </motion.div>

        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="text-slate-50">Who</span>{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400">
              I Am
            </span>
          </h2>
        </motion.div>

        {/* ── 2-col Grid ── */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* LEFT: Text + Tags + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            viewport={{ once: true }}
            className="flex flex-col gap-7"
          >
            <span className="flex items-center gap-1.5 text-slate-400 text-sm">
              <MapPin size={14} className="text-sky-400" />
              Ho Chi Minh City, Vietnam
            </span>

            <div className="space-y-4 text-slate-300 text-base leading-relaxed">
              <p>
                I am an{' '}
                <span className="font-semibold text-sky-300">
                  IT Support Specialist
                </span>{' '}
                and{' '}
                <span className="font-semibold text-sky-300">
                  Frontend Developer
                </span>{' '}
                currently studying Information Technology at{' '}
                <span className="font-semibold text-sky-300">
                  Industrial University of Ho Chi Minh City
                </span>
                .
              </p>
              <p>
                I specialize in building modern web interfaces with{' '}
                <span className="font-semibold text-sky-300">React</span> &amp;{' '}
                <span className="font-semibold text-sky-300">TypeScript</span>,
                and leverage{' '}
                <span className="font-semibold text-sky-300">AI tools</span> for
                video creation and content automation.
              </p>
            </div>

            {/* tag pills */}
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-slate-300 text-xs font-medium px-3 py-1.5 rounded-lg"
                >
                  <tag.icon size={12} className="text-sky-400" />
                  {tag.text}
                </motion.span>
              ))}
            </div>

            {/* stats row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/8"
            >
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center py-5 px-2 bg-slate-950/80 hover:bg-white/[0.03] transition-colors duration-300"
                >
                  <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-br from-sky-300 to-cyan-400">
                    {s.value}
                  </span>
                  <span className="text-slate-500 text-[10px] font-medium mt-1 tracking-wide uppercase text-center">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT: Photo Frame */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* outer glow */}
              <div className="absolute -inset-3 bg-gradient-to-br from-sky-500/20 via-cyan-500/10 to-blue-600/20 rounded-3xl blur-2xl" />

              {/* frame */}
              <div className="relative bg-white/[0.03] border border-white/10 rounded-3xl p-2 shadow-2xl backdrop-blur-xl">
                <img
                  src="/src/img/cv.jpg"
                  alt="Trương Nguyễn Đức Huy"
                  className="w-[280px] h-[360px] md:w-[320px] md:h-[410px] object-cover rounded-2xl"
                />

                {/* info bar */}
                <div className="mt-2 px-3 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="text-slate-100 text-sm font-bold leading-tight">
                      Trương Nguyễn Đức Huy
                    </p>
                    <p className="text-sky-400 text-xs mt-0.5">
                      Frontend Developer
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-semibold px-2 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available
                  </span>
                </div>
              </div>

              {/* badge top-right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  delay: 0.5,
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -top-4 -right-4 bg-slate-800/90 border border-sky-500/30 backdrop-blur-xl rounded-2xl px-3 py-2 shadow-lg"
              >
                <p className="text-sky-300 text-xs font-bold">React · TS</p>
                <p className="text-slate-400 text-[10px]">Frontend Stack</p>
              </motion.div>

              {/* badge bottom-left */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                animate={{ y: [4, -4, 4] }}
                transition={{
                  delay: 0.65,
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -bottom-4 -left-4 bg-slate-800/90 border border-violet-500/30 backdrop-blur-xl rounded-2xl px-3 py-2 shadow-lg"
              >
                <p className="text-violet-300 text-xs font-bold">AI Tools</p>
                <p className="text-slate-400 text-[10px]">& Automation</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
