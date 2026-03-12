import { motion } from 'framer-motion';
import { FaFacebook, FaGithub } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { TbMessageCircle } from 'react-icons/tb';

const Contact = () => {
  const contactMethods = [
    {
      id: 'gmail',
      icon: SiGmail,
      href: 'mailto:truongnguyenduchuy29@gmail.com',
      hoverColor:
        'hover:border-red-500/50 hover:shadow-[0_0_40px_-10px_rgba(239,68,68,0.3)]',
      iconColor: 'text-red-400 group-hover:text-red-500',
    },
    {
      id: 'zalo',
      icon: TbMessageCircle,
      href: 'https://zalo.me/0334023662',
      hoverColor:
        'hover:border-blue-400/50 hover:shadow-[0_0_40px_-10px_rgba(96,165,250,0.3)]',
      iconColor: 'text-blue-400 group-hover:text-blue-500',
    },
    {
      id: 'facebook',
      icon: FaFacebook,
      href: 'https://www.facebook.com/duchuy2909',
      hoverColor:
        'hover:border-blue-600/50 hover:shadow-[0_0_40px_-10px_rgba(37,99,235,0.3)]',
      iconColor: 'text-blue-500 group-hover:text-blue-600',
    },
    {
      id: 'github',
      icon: FaGithub,
      href: 'https://github.com/truongnguyenduchuy29',
      hoverColor:
        'hover:border-white/50 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.2)]',
      iconColor: 'text-slate-300 group-hover:text-white',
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
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: index * 0.1 },
    }),
  };

  return (
    <section
      id="contact"
      className="relative bg-slate-950 py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-20"
    >
      {/* Ambient Glowing Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-50 mb-2">
            Let's Work{' '}
            <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg mt-2 max-w-2xl mx-auto">
            Ready to collaborate? Reach out to me directly via any of these
            platforms.
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon;

            return (
              <motion.a
                key={method.id}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                custom={index}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className={`group relative bg-white/[0.02] border border-white/10 backdrop-blur-xl rounded-3xl p-6 flex flex-col items-center text-center justify-center aspect-square transition-all duration-500 overflow-hidden ${method.hoverColor}`}
              >
                {/* Card Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-cyan-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"></div>

                {/* Icon Only */}
                <motion.div
                  className={`${method.iconColor} transition-all duration-300 text-4xl group-hover:scale-125`}
                >
                  <IconComponent />
                </motion.div>

                {/* Hover Indicator */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 rounded-full bg-sky-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                ></motion.div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Call-to-Action Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-slate-400 text-base md:text-lg">
            Choose any platform above and let's start a conversation!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
