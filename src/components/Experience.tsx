import { motion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronRight,
  Layers,
} from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: 'XTECH789 JSC',
      role: 'Frontend Developer Intern',
      period: 'July 2025 – September 2025',
      location: 'Ho Chi Minh City',
      responsibilities: [
        'Participated in 4 website projects spanning from requirements analysis and UI design to full product deployment.',
        'Developed modern, user-friendly interfaces utilizing HTML, CSS, JavaScript, React, and TypeScript.',
        'Implemented core functionalities including authentication (login/register), CRUD operations, advanced search, and booking/ordering systems.',
        'Collaborated closely with the team to conduct testing, optimize system performance, and enhance the overall user experience.',
      ],
      technologies: [
        'React',
        'TypeScript',
        'HTML',
        'CSS',
        'JavaScript',
        'TailwindCSS',
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="relative bg-slate-950 py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-20"
    >
      {/* Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* ── Label ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-4"
        >
          <span className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full">
            <Layers size={12} /> Career
          </span>
        </motion.div>

        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-center mb-4"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="text-slate-50">Work</span>{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400">
              Experience
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center text-slate-400 text-base md:text-lg mb-14 max-w-xl mx-auto"
        >
          Professional journey and achievements
        </motion.p>

        {/* ── Timeline ── */}
        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500/40 via-slate-700/30 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className="relative sm:pl-16"
              >
                {/* timeline node */}
                <motion.div
                  className="absolute left-[14px] top-6 w-2.5 h-2.5 rounded-full bg-sky-400 ring-4 ring-sky-500/20 shadow-[0_0_12px_rgba(56,189,248,0.7)] hidden sm:block"
                  animate={{
                    boxShadow: [
                      '0 0 10px rgba(56,189,248,0.4)',
                      '0 0 20px rgba(56,189,248,0.8)',
                      '0 0 10px rgba(56,189,248,0.4)',
                    ],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />

                {/* Card */}
                <div
                  data-tilt
                  className="group bg-white/[0.03] border border-white/8 hover:border-sky-500/25 backdrop-blur-xl rounded-2xl p-6 transition-all duration-400 hover:shadow-[0_0_40px_-12px_rgba(56,189,248,0.2)]"
                >
                  {/* ── Card Top Row ── */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 bg-sky-500/10 border border-sky-500/20 text-sky-400 p-2.5 rounded-xl mt-0.5">
                        <Briefcase size={18} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-100 group-hover:text-sky-300 transition-colors leading-tight">
                          {exp.role}
                        </h3>
                        <p className="text-sky-400 font-semibold text-sm mt-0.5">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    {/* meta badges */}
                    <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end sm:gap-1.5">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-white/5 border border-white/8 px-2.5 py-1 rounded-lg">
                        <Calendar size={11} className="text-sky-400" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-white/5 border border-white/8 px-2.5 py-1 rounded-lg">
                        <MapPin size={11} className="text-sky-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* divider */}
                  <div className="h-px bg-white/6 mb-5" />

                  {/* responsibilities */}
                  <div className="mb-5">
                    <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-3">
                      Key Responsibilities
                    </p>
                    <ul className="space-y-2.5">
                      {exp.responsibilities.map((resp, ri) => (
                        <motion.li
                          key={ri}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: ri * 0.06, duration: 0.4 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-2.5 group/item"
                        >
                          <ChevronRight
                            size={14}
                            className="text-sky-500 mt-1 flex-shrink-0 group-hover/item:text-sky-300 transition-colors"
                          />
                          <span className="text-slate-300 text-sm leading-relaxed group-hover/item:text-slate-100 transition-colors">
                            {resp}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* technologies */}
                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-3">
                      Technologies Used
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, ti) => (
                        <motion.span
                          key={ti}
                          initial={{ opacity: 0, scale: 0.85 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: ti * 0.04, duration: 0.3 }}
                          whileHover={{ y: -2 }}
                          className="bg-sky-500/8 border border-sky-500/20 hover:border-sky-500/40 text-sky-300 hover:text-sky-200 px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
