import { motion } from 'framer-motion';
import { ExternalLink, FolderOpen, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      num: '01',
      title: 'Ant Logistic Website',
      description:
        'Logistics company website providing service information and an industry knowledge blog.',
      gradient: 'from-blue-600 via-blue-500 to-sky-400',
      accentColor: 'text-blue-400',
      borderHover: 'hover:border-blue-500/40',
      glowColor: 'rgba(59,130,246,0.15)',
      tech: ['HTML', 'CSS', 'JavaScript'],
      techColor: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
      features: [
        'Company & Service Introduction',
        'News & Knowledge Blog',
        'Scalable Intuitive UI',
      ],
      liveUrl: 'https://truongnguyenduchuy29.github.io/Ant-Logistic-Website/',
    },
    {
      num: '02',
      title: 'Bean Hotel Website',
      description:
        'Online hotel booking system supporting advanced search and filtering capabilities.',
      gradient: 'from-amber-600 via-orange-500 to-yellow-400',
      accentColor: 'text-amber-400',
      borderHover: 'hover:border-amber-500/40',
      glowColor: 'rgba(245,158,11,0.15)',
      tech: ['HTML', 'CSS', 'JavaScript'],
      techColor: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
      features: [
        'Smart Room Search (Date/Type/Price)',
        'Advanced Criteria Filtering',
        'Optimized User Experience',
      ],
      liveUrl: 'https://truongnguyenduchuy29.github.io/Bean_Hotel/',
    },
    {
      num: '03',
      title: 'Bean COS Website',
      description:
        'Online cosmetics store built with modern web technologies and deployed on Netlify.',
      gradient: 'from-pink-600 via-rose-500 to-fuchsia-400',
      accentColor: 'text-pink-400',
      borderHover: 'hover:border-pink-500/40',
      glowColor: 'rgba(236,72,153,0.15)',
      tech: ['React', 'TypeScript', 'Tailwind CSS'],
      techColor: 'bg-pink-500/10 text-pink-300 border-pink-500/20',
      features: [
        'Cosmetics Product Catalog',
        'Detailed Product Views',
        'Modern Responsive UI',
      ],
      liveUrl: 'https://beancos-mypham.netlify.app/',
    },
  ];

  return (
    <section
      id="projects"
      className="relative py-20 md:py-28 overflow-hidden bg-slate-950 scroll-mt-20"
    >
      {/* Orbs */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none translate-x-1/2" />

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
            <FolderOpen size={12} /> Portfolio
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
            <span className="text-slate-50">Featured</span>{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400">
              Projects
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
          Crafted with modern web technologies and best practices
        </motion.p>

        {/* ── Projects Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className={`group relative bg-white/[0.03] border border-white/8 backdrop-blur-xl rounded-2xl overflow-hidden flex flex-col transition-all duration-400 ${project.borderHover}`}
            >
              {/* ── Number Accent ── */}
              <div
                className={`absolute top-4 right-5 text-5xl font-black opacity-[0.06] ${project.accentColor} select-none pointer-events-none`}
              >
                {project.num}
              </div>

              {/* ── Gradient Banner ── */}
              <div
                className={`relative h-40 bg-gradient-to-br ${project.gradient} overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 right-3 w-20 h-20 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute bottom-3 left-3 w-28 h-28 bg-black/20 rounded-full blur-3xl" />
                {/* project number on banner */}
                <span
                  className={`absolute bottom-3 left-4 text-xs font-bold tracking-widest uppercase opacity-70 ${project.accentColor}`}
                >
                  Project {project.num}
                </span>
              </div>

              {/* ── Card Body ── */}
              <div className="p-5 flex flex-col flex-grow">
                {/* title */}
                <h3
                  className={`text-lg font-bold text-slate-100 mb-2 group-hover:${project.accentColor} transition-colors`}
                >
                  {project.title}
                </h3>

                {/* description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* tech pills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t, ti) => (
                    <span
                      key={ti}
                      className={`px-2.5 py-0.5 rounded-md border text-xs font-medium ${project.techColor}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* features */}
                <ul className="space-y-2 mb-6 flex-grow">
                  {project.features.map((f, fi) => (
                    <li
                      key={fi}
                      className="flex items-start gap-2 text-sm text-slate-400"
                    >
                      <span
                        className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gradient-to-br ${project.gradient}`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto flex items-center justify-center gap-2 border border-white/10 ${project.borderHover} hover:bg-white/5 text-slate-300 hover:text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 group/btn`}
                >
                  <ExternalLink size={15} />
                  Live Demo
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 group-hover/btn:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all duration-200"
                  />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
