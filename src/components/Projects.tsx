import { motion } from 'framer-motion';
import { ExternalLink, ChevronRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Ant Logistic Website',
      description:
        'Logistics company website providing service information and an industry knowledge blog.',
      gradient: 'from-blue-600 to-blue-400',
      tech: ['HTML', 'CSS', 'JavaScript'],
      features: [
        'Company & Service Introduction',
        'News & Knowledge Blog',
        'Scalable Intuitive UI',
      ],
      liveUrl: 'https://truongnguyenduchuy29.github.io/Ant-Logistic-Website/',
    },
    {
      title: 'Bean Hotel Website',
      description:
        'Online hotel booking system supporting advanced search and filtering capabilities.',
      gradient: 'from-amber-600 to-orange-400',
      tech: ['HTML', 'CSS', 'JavaScript'],
      features: [
        'Smart Room Search (Date/Type/Price)',
        'Advanced Criteria Filtering',
        'Optimized User Experience',
      ],
      liveUrl: 'https://truongnguyenduchuy29.github.io/Bean_Hotel/',
    },
    {
      title: 'Bean COS Website',
      description:
        'Online cosmetics store built with modern web technologies and deployed on Netlify.',
      gradient: 'from-pink-600 to-rose-400',
      tech: ['React', 'TypeScript', 'Tailwind CSS'],
      features: [
        'Cosmetics Product Catalog',
        'Detailed Product Views',
        'Modern Responsive UI',
      ],
      liveUrl: 'https://beancos-mypham.netlify.app/',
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  };

  return (
    <section
      id="projects"
      className="relative py-16 md:py-20 overflow-hidden bg-slate-950 scroll-mt-20"
    >
      {/* Ambient Glowing Orbs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none translate-x-1/2"></div>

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
            <span className="text-slate-50">Featured</span>{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400">
              Projects
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 mt-2 tracking-wide font-medium">
            Crafted with modern web technologies and best practices
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* Card Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-blue-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"></div>

              {/* Glassmorphic Card */}
              <div className="relative bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-3xl overflow-hidden flex flex-col transition-all duration-500 group-hover:border-sky-500/30 group-hover:shadow-[0_0_40px_-10px_rgba(56,189,248,0.15)]">
                {/* Gradient Background */}
                <motion.div
                  className={`relative h-44 bg-gradient-to-br ${project.gradient} overflow-hidden flex items-center justify-center`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7 }}
                >
                  {/* Gradient Overlay with Pattern */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/20"></div>
                  {/* Decorative Circles */}
                  <div className="absolute top-4 right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                  <div className="absolute bottom-4 left-4 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
                </motion.div>

                {/* Card Body */}
                <div className="p-5 flex flex-col flex-grow">
                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: techIndex * 0.05 }}
                        className="bg-sky-500/10 text-sky-300 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-6">
                    {project.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: featureIndex * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <ChevronRight
                          size={18}
                          className="text-sky-400 flex-shrink-0 mt-0.5"
                        />
                        <span className="text-slate-300 text-sm">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-auto w-full flex items-center justify-center gap-2 bg-sky-500/10 hover:bg-sky-500 text-sky-400 hover:text-white border border-sky-500/50 hover:border-sky-500 px-4 py-2.5 rounded-xl font-semibold transition-all duration-300"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
