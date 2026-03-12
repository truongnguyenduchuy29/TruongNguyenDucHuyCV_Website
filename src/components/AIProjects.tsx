import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Film, Sparkles } from 'lucide-react';

const AIProjects = () => {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<{
    id: number;
    title: string;
    thumbnail: string;
    videoUrl: string;
  } | null>(null);

  const videoProjects = [
    {
      id: 1,
      title: 'AI Marketing Campaign — Tech Product Launch',
      thumbnail:
        'https://images.unsplash.com/photo-1611339555312-e607c90352fd?q=80&w=800&auto=format&fit=crop',
      videoUrl:
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    },
    {
      id: 2,
      title: 'Automated Social Media Content Generation',
      thumbnail:
        'https://images.unsplash.com/photo-1633356122544-f134324ef6db?q=80&w=800&auto=format&fit=crop',
      videoUrl:
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    },
    {
      id: 3,
      title: 'AI-Powered Brand Storytelling Video',
      thumbnail:
        'https://images.unsplash.com/photo-1656576235607-f762f9c47a1a?q=80&w=800&auto=format&fit=crop',
      videoUrl:
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    },
    {
      id: 4,
      title: 'Dynamic AI Video Editing & Montage',
      thumbnail:
        'https://images.unsplash.com/photo-1516534775068-bb57100d4f10?q=80&w=800&auto=format&fit=crop',
      videoUrl:
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    },
  ];

  return (
    <section
      id="ai-work"
      className="relative bg-slate-950 py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-20"
    >
      {/* Orbs */}
      <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-20 w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center justify-center min-h-[55vh]">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-5"
        >
          <span className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full">
            <Sparkles size={12} /> AI Work
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-center mb-4"
        >
          <span className="text-slate-50">AI Content</span>{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-300 to-violet-400">
            Showcase
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-slate-400 text-base md:text-lg text-center max-w-xl mb-12 leading-relaxed"
        >
          Explore automated marketing videos and AI-generated media. Discover
          the power of creative automation.
        </motion.p>

        {/* Click Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.6 }}
          onClick={() => setIsGalleryOpen(true)}
          whileHover={{ scale: 1.03, y: -4 }}
          className="relative cursor-pointer group max-w-sm w-full"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 to-fuchsia-600/20 rounded-2xl blur-2xl scale-95 group-hover:scale-105 transition-transform duration-500" />
          <div className="relative bg-white/[0.04] border border-white/10 group-hover:border-violet-500/40 backdrop-blur-xl rounded-2xl px-8 py-10 flex flex-col items-center gap-5 transition-all duration-400">
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full blur-lg opacity-40 scale-150" />
              <div className="relative w-16 h-16 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Film size={32} className="text-white" strokeWidth={1.5} />
              </div>
            </motion.div>
            <div className="text-center">
              <p className="text-slate-100 font-bold text-lg mb-1">
                View AI Video Gallery
              </p>
              <p className="text-slate-500 text-sm">
                {videoProjects.length} projects inside
              </p>
            </div>
            <motion.div
              className="flex items-center gap-2 text-violet-400 text-sm font-semibold"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              <Play size={14} fill="currentColor" />
              Click to Explore
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ═══════════════ GALLERY MODAL ═══════════════ */}
      <AnimatePresence>
        {isGalleryOpen && !selectedVideo && (
          <motion.div
            key="gallery-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={() => setIsGalleryOpen(false)}
          >
            <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-2xl" />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.35, ease: 'easeOut' as const }}
              className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-2xl p-6 md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-3">
                    <Sparkles size={12} /> AI Video Gallery
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                    AI Video Projects
                  </h2>
                  <div className="h-px w-14 bg-gradient-to-r from-violet-500 to-fuchsia-500 mt-2 rounded-full" />
                </div>
                <motion.button
                  onClick={() => setIsGalleryOpen(false)}
                  className="text-slate-400 hover:text-red-400 p-2.5 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:border-red-400/50 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Video Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {videoProjects.map((video, i) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedVideo(video)}
                  >
                    <div className="relative bg-white/[0.03] border border-white/8 group-hover:border-violet-500/30 rounded-2xl overflow-hidden transition-all duration-300 group-hover:shadow-[0_0_40px_-10px_rgba(139,92,246,0.3)]">
                      <div className="relative aspect-video overflow-hidden bg-slate-900">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full blur-lg opacity-50 scale-125" />
                            <div className="relative w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
                              <Play
                                size={22}
                                className="text-white fill-white ml-1"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-bold text-slate-100 group-hover:text-violet-300 transition-colors leading-snug">
                          {video.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1.5">
                          AI-generated video showcase
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════ VIDEO LIGHTBOX ═══════════════ */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl" />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.35, ease: 'easeOut' as const }}
              className="relative z-10 w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button
                onClick={() => setSelectedVideo(null)}
                className="fixed top-6 right-6 text-white hover:text-red-400 p-2.5 bg-white/10 backdrop-blur-md rounded-full border border-white/15 hover:border-red-400/50 transition-all duration-300 z-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={20} />
              </motion.button>
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900">
                <video
                  src={selectedVideo.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-5 text-center"
              >
                <h3 className="text-xl font-bold text-white mb-1">
                  {selectedVideo.title}
                </h3>
                <p className="text-sm text-slate-400">
                  Powered by AI Content Generation Technology
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AIProjects;
