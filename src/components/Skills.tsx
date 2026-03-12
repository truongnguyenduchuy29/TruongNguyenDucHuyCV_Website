import { motion } from 'framer-motion';
import {
  Code2,
  FileText,
  Sparkles,
  Zap,
  Mic,
  Brain,
  Video,
  Layers,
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
      label: 'Programming',
      accent: 'from-sky-500 to-blue-500',
      glowColor: 'rgba(56,189,248,0.12)',
      borderHover: 'group-hover:border-sky-500/30',
      badgeColor: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
      skills: [
        { name: 'HTML5', icon: SiHtml5, color: 'text-orange-400' },
        { name: 'CSS3', icon: Code2, color: 'text-blue-400' },
        { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400' },
        { name: 'React', icon: SiReact, color: 'text-cyan-400' },
        { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-500' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-400' },
        { name: 'Vite', icon: SiVite, color: 'text-violet-400' },
      ],
    },
    {
      icon: FileText,
      label: 'Office & Productivity',
      accent: 'from-emerald-500 to-teal-400',
      glowColor: 'rgba(16,185,129,0.12)',
      borderHover: 'group-hover:border-emerald-500/30',
      badgeColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
      skills: [
        { name: 'Microsoft Excel', icon: FileText, color: 'text-emerald-400' },
        { name: 'Microsoft Word', icon: FileText, color: 'text-blue-400' },
        { name: 'PowerPoint', icon: FileText, color: 'text-red-400' },
        { name: 'Google Workspace', icon: SiGoogle, color: 'text-sky-400' },
      ],
    },
    {
      icon: Sparkles,
      label: 'AI & Tools',
      accent: 'from-violet-500 to-fuchsia-500',
      glowColor: 'rgba(139,92,246,0.12)',
      borderHover: 'group-hover:border-violet-500/30',
      badgeColor: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
      skills: [
        { name: 'ChatGPT', icon: SiOpenai, color: 'text-emerald-400' },
        { name: 'AI Video Generation', icon: Zap, color: 'text-violet-400' },
        { name: 'CapCut AI', icon: Video, color: 'text-slate-300' },
        { name: 'AI Voice Tools', icon: Mic, color: 'text-sky-400' },
        { name: 'Prompt Engineering', icon: Brain, color: 'text-pink-400' },
        {
          name: 'Content Automation',
          icon: Sparkles,
          color: 'text-fuchsia-400',
        },
      ],
    },
  ];

  return (
    <section
      id="skills"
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
          <span className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full">
            <Layers size={12} /> Skill Set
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
            <span className="text-slate-50">My</span>{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-300 to-violet-400">
              Skills
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center text-slate-400 text-base md:text-lg mb-14 max-w-xl mx-auto leading-relaxed"
        >
          Expertise across development, office productivity, and AI innovation
        </motion.p>

        {/* ── Card Grid ── */}
        <div className="grid md:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: i * 0.12 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              data-tilt
              className={`group relative bg-white/[0.03] border border-white/8 backdrop-blur-xl rounded-2xl p-6 transition-all duration-400 ${group.borderHover}`}
              style={{
                boxShadow: `0 0 0 0 ${group.glowColor}`,
              }}
            >
              {/* top accent bar */}
              <div
                className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${group.accent} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
              />

              {/* header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`p-2.5 rounded-xl bg-gradient-to-br ${group.accent} flex-shrink-0`}
                >
                  <group.icon size={18} className="text-white" />
                </div>
                <h3 className="text-base font-bold text-slate-100 tracking-tight">
                  {group.label}
                </h3>
              </div>

              {/* divider */}
              <div className="h-px bg-white/6 mb-5" />

              {/* skill badges */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, si) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={si}
                      whileHover={{ scale: 1.06, y: -2 }}
                      transition={{ duration: 0.2 }}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium ${group.badgeColor} transition-all duration-200`}
                    >
                      <Icon size={13} className={skill.color} />
                      {skill.name}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
