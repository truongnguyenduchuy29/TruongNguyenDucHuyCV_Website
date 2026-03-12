import { motion } from 'framer-motion';
import {
  ExternalLink,
  FolderOpen,
  ArrowUpRight,
  Globe,
  Hotel,
  Sparkles,
} from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      num: '01',
      title: 'Ant Logistic Website',
      description:
        'Logistics company website providing service information and an industry knowledge blog.',
      gradient: 'from-blue-600 via-blue-500 to-sky-400',
      gradientBg: 'bg-gradient-to-br from-blue-600 via-blue-500 to-sky-400',
      accentColor: 'text-blue-300',
      accentBorder: 'hover:border-blue-500/40',
      accentShadow: 'hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.3)]',
      glowBg: 'bg-blue-500',
      Icon: Globe,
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
      gradientBg:
        'bg-gradient-to-br from-amber-600 via-orange-500 to-yellow-400',
      accentColor: 'text-amber-300',
      accentBorder: 'hover:border-amber-500/40',
      accentShadow: 'hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.3)]',
      glowBg: 'bg-amber-500',
      Icon: Hotel,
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
      gradientBg: 'bg-gradient-to-br from-pink-600 via-rose-500 to-fuchsia-400',
      accentColor: 'text-pink-300',
      accentBorder: 'hover:border-pink-500/40',
      accentShadow: 'hover:shadow-[0_0_40px_-10px_rgba(236,72,153,0.3)]',
      glowBg: 'bg-pink-500',
      Icon: Sparkles,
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
              data-tilt
              className={`group relative bg-white/[0.03] border border-white/8 backdrop-blur-xl rounded-2xl overflow-hidden flex flex-col transition-all duration-400 ${project.accentBorder} ${project.accentShadow}`}
            >
              {/* ── Banner ── */}
              <div className="relative h-44 bg-slate-900 overflow-hidden flex items-center justify-center">
                {/* dot-grid pattern */}
                <div
                  className="absolute inset-0 opacity-[0.15]"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />

                {/* gradient wash from bottom */}
                <div
                  className={`absolute inset-0 ${project.gradientBg} opacity-20`}
                />
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-900 to-transparent" />

                {/* large blurred glow circle */}
                <div
                  className={`absolute w-40 h-40 ${project.glowBg} rounded-full blur-[60px] opacity-25`}
                />

                {/* corner rings */}
                <div
                  className={`absolute -top-6 -right-6 w-28 h-28 rounded-full border-2 border-white/10`}
                />
                <div
                  className={`absolute -bottom-8 -left-8 w-36 h-36 rounded-full border border-white/5`}
                />

                {/* center icon + number */}
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 6 }}
                    transition={{ duration: 0.3 }}
                    className={`w-14 h-14 rounded-2xl ${project.gradientBg} flex items-center justify-center shadow-lg`}
                  >
                    <project.Icon
                      size={28}
                      className="text-white"
                      strokeWidth={1.5}
                    />
                  </motion.div>
                  <span className="text-white/30 text-xs font-bold tracking-[0.2em] uppercase">
                    Project {project.num}
                  </span>
                </div>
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
                        className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${project.glowBg} opacity-80`}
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
                  className={`mt-auto flex items-center justify-center gap-2 border border-white/10 ${project.accentBorder} hover:bg-white/5 text-slate-300 hover:text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 group/btn`}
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
