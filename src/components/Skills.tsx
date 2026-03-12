import { motion } from 'framer-motion';
import {
  Code2,
  FileText,
  Sparkles,
  Zap,
  Mic,
  Brain,
  Video,
} from 'lucide-react';
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiGoogle,
  SiOpenai,
} from 'react-icons/si';

const Skills = () => {
  const skillGroups = [
    {
      icon: Code2,
      title: 'Programming',
      color: 'from-blue-400 to-sky-400',
      skills: [
        { name: 'HTML', icon: SiHtml5, color: 'text-orange-500' },
        { name: 'CSS', icon: Code2, color: 'text-blue-500' },
        { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400' },
        { name: 'React', icon: SiReact, color: 'text-cyan-400' },
        { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600' },
        { name: 'TailwindCSS', icon: SiTailwindcss, color: 'text-cyan-500' },
        { name: 'Vite', icon: SiVite, color: 'text-purple-500' },
      ],
    },
    {
      icon: FileText,
      title: 'Office & Productivity',
      color: 'from-green-400 to-cyan-400',
      skills: [
        { name: 'Microsoft Excel', icon: FileText, color: 'text-green-600' },
        { name: 'Microsoft Word', icon: FileText, color: 'text-blue-600' },
        { name: 'Microsoft PowerPoint', icon: FileText, color: 'text-red-500' },
        { name: 'Google Workspace', icon: SiGoogle, color: 'text-sky-400' },
      ],
    },
    {
      icon: Sparkles,
      title: 'AI & Tools',
      color: 'from-purple-400 to-pink-400',
      skills: [
        { name: 'ChatGPT', icon: SiOpenai, color: 'text-emerald-400' },
        { name: 'AI Video Generation', icon: Zap, color: 'text-purple-400' },
        { name: 'CapCut AI Editing', icon: Video, color: 'text-slate-300' },
        { name: 'AI Voice Tools', icon: Mic, color: 'text-sky-400' },
        { name: 'Prompt Engineering', icon: Brain, color: 'text-pink-400' },
        {
          name: 'Content Automation',
          icon: Sparkles,
          color: 'text-violet-400',
        },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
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

  const skillItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="skills"
      className="relative py-16 md:py-20 overflow-hidden bg-slate-950 scroll-mt-20"
    >
      {/* Ambient Glowing Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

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
            <span className="text-slate-50">My</span>{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400">
              Skills
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 mt-2 tracking-wide font-medium">
            Expertise across development, office productivity, and AI innovation
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillGroups.map((group, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
              whileHover={{ y: -8 }}
            >
              {/* Card Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-purple-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"></div>

              {/* Glassmorphic Card */}
              <div className="relative bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-3xl p-6 transition-all duration-500 group-hover:border-sky-500/30 group-hover:shadow-[0_0_40px_-10px_rgba(56,189,248,0.15)]">
                {/* Card Header */}
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className={`bg-gradient-to-br ${group.color} p-2.5 rounded-xl flex-shrink-0`}
                  >
                    <group.icon className="text-white" size={22} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-slate-100">
                    {group.title}
                  </h3>
                </div>

                {/* Divider */}
                <div className="border-b border-white/10 pb-4 mb-4"></div>

                {/* Skills List */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-3"
                >
                  {group.skills.map((skill, skillIndex) => {
                    const IconComponent = skill.icon;
                    return (
                      <motion.div
                        key={skillIndex}
                        variants={skillItemVariants}
                        whileHover={{ x: 4 }}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10 group/item cursor-pointer"
                      >
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          transition={{ duration: 0.3 }}
                          className={`flex-shrink-0 ${skill.color}`}
                        >
                          <IconComponent size={20} />
                        </motion.div>
                        <span className="text-slate-300 text-sm font-medium group-hover/item:text-white transition-colors">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
