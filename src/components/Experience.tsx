import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: 'XTECH789 JSC',
      role: 'Frontend Developer Intern',
      period: 'July 2025 - September 2025',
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

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="experience"
      className="relative bg-slate-950 py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-20"
    >
      {/* Ambient Glowing Orb */}
      <div className="absolute top-32 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-50 mb-2">
            Work{' '}
            <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 mt-2">
            Professional journey and achievements
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="relative"
            >
              {/* Timeline Line and Node */}
              <div className="absolute left-8 top-10 bottom-10 border-l-2 border-slate-700 hidden md:block"></div>
              <motion.div
                animate={{
                  boxShadow: [
                    '0_0_15px_rgba(56,189,248,0.6)',
                    '0_0_25px_rgba(56,189,248,0.8)',
                    '0_0_15px_rgba(56,189,248,0.6)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute left-[27px] top-10 w-4 h-4 rounded-full bg-sky-500 hidden md:block z-10"
              ></motion.div>

              {/* Card Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-blue-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10 group"></div>

              {/* Glassmorphic Card */}
              <div className="group relative ml-0 md:ml-8 bg-white/[0.02] border border-white/10 backdrop-blur-xl rounded-3xl p-6 transition-all duration-500 hover:border-sky-500/30 hover:shadow-[0_0_40px_-10px_rgba(56,189,248,0.15)]">
                {/* Card Header */}
                <div className="flex items-start gap-3 mb-4">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="flex-shrink-0 bg-sky-500/10 text-sky-400 p-2.5 rounded-xl border border-sky-500/20"
                  >
                    <Briefcase size={22} />
                  </motion.div>

                  {/* Role & Company Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-sky-300 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sky-400 font-semibold text-base mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                </div>

                {/* Meta Info (Date & Location) */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-slate-400 text-sm mb-4">
                  <motion.div
                    className="flex items-center gap-2 group/meta"
                    whileHover={{ x: 4 }}
                  >
                    <Calendar
                      size={16}
                      className="text-sky-500/70 group-hover/meta:text-sky-400"
                    />
                    <span className="font-medium group-hover/meta:text-slate-300 transition-colors">
                      {exp.period}
                    </span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-2 group/meta"
                    whileHover={{ x: 4 }}
                  >
                    <MapPin
                      size={16}
                      className="text-sky-500/70 group-hover/meta:text-sky-400"
                    />
                    <span className="font-medium group-hover/meta:text-slate-300 transition-colors">
                      {exp.location}
                    </span>
                  </motion.div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 my-4"></div>

                {/* Key Responsibilities */}
                <div className="mb-5">
                  <h4 className="text-xs font-bold tracking-widest text-slate-500 mb-4 uppercase">
                    Key Responsibilities
                  </h4>
                  <div className="space-y-3">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <motion.div
                        key={respIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: respIndex * 0.05, duration: 0.4 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-3 group/item"
                      >
                        <ChevronRight
                          size={18}
                          className="text-sky-500 mt-1 flex-shrink-0 group-hover/item:text-sky-400 transition-colors"
                        />
                        <span className="text-slate-300 leading-relaxed text-sm md:text-base group-hover/item:text-slate-100 transition-colors">
                          {resp}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Technologies Used */}
                <div>
                  <h4 className="text-xs font-bold tracking-widest text-slate-500 mb-4 uppercase">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: techIndex * 0.05, duration: 0.4 }}
                        whileHover={{
                          y: -2,
                          borderColor: 'rgba(56,189,248,0.5)',
                        }}
                        className="bg-white/5 border border-white/10 hover:border-sky-500/30 text-slate-300 hover:text-sky-300 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-300"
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
    </section>
  );
};

export default Experience;
