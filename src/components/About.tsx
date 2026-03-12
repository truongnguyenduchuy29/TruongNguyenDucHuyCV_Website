import { motion } from 'framer-motion';
import {
  GraduationCap,
  Code2,
  Sparkles,
  MapPin,
  User,
  MessageCircle,
} from 'lucide-react';
import { FaFacebook, FaGithub } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const About = () => {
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

                {/* Social Dock */}
                <div className="mt-3 flex items-center justify-center gap-2 bg-slate-800/60 border border-slate-600/50 backdrop-blur-xl rounded-2xl px-4 py-2.5 shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
                  <a
                    href="mailto:truongnguyenduchuy29@gmail.com"
                    aria-label="Gmail"
                    className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-300 hover:text-red-400 hover:bg-red-500/10 hover:-translate-y-0.5 transition-all duration-200 text-lg"
                  >
                    <SiGmail />
                  </a>
                  <span className="w-px h-5 bg-slate-600/60" />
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
                  <a
                    href="https://github.com/truongnguyenduchuy29"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200 text-lg"
                  >
                    <FaGithub />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
