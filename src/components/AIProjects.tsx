import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Film, ArrowLeft } from 'lucide-react';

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
      title: 'AI Marketing Campaign - Tech Product Launch',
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.3 } },
  };

  return (
    <section
      id="ai-work"
      className="relative bg-slate-950 py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-20"
    >
      {/* Ambient Glowing Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-20 w-80 h-80 bg-fuchsia-600/15 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {!isGalleryOpen ? (
            // ========== COVER STATE ==========
            <motion.div
              key="cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center min-h-[60vh]"
            >
              {/* Glowing Background Circle Behind Card */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="w-96 h-96 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-600 rounded-full blur-[100px] opacity-20"></div>
              </motion.div>

              {/* Massive Cover Card */}
              <motion.div
                onClick={() => setIsGalleryOpen(true)}
                className="relative max-w-4xl mx-auto bg-white/[0.02] border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-center cursor-pointer group hover:border-purple-500/50 transition-all duration-500 hover:shadow-[0_0_50px_-10px_rgba(168,85,247,0.3)]"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                {/* Floating Icon with Glow */}
                <motion.div
                  className="flex justify-center mb-6"
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <motion.div
                    className="relative"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-full blur-lg opacity-30"></div>
                    <Film
                      size={80}
                      className="text-purple-400 relative z-10"
                      strokeWidth={1.5}
                    />
                  </motion.div>
                </motion.div>

                {/* Main Title */}
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-purple-300 via-fuchsia-300 to-purple-300 bg-clip-text text-transparent">
                  AI Content & Video Showcase
                </h2>

                {/* Subtitle */}
                <p className="text-base md:text-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                  Click to explore automated marketing videos and AI-generated
                  media. Discover the power of creative automation.
                </p>

                {/* Call-to-Action Text */}
                <motion.div
                  className="flex items-center justify-center gap-3 text-purple-400 group-hover:text-purple-300 transition-colors"
                  animate={{ x: [0, 8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-lg font-semibold">
                    Click to Explore
                  </span>
                  <Play size={20} fill="currentColor" />
                </motion.div>
              </motion.div>
            </motion.div>
          ) : (
            // ========== GALLERY STATE ==========
            <motion.div
              key="gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Back Button */}
              <motion.button
                onClick={() => {
                  setIsGalleryOpen(false);
                  setSelectedVideo(null);
                }}
                className="flex items-center gap-2 text-slate-400 hover:text-purple-300 mb-8 cursor-pointer transition-colors duration-300 group"
                whileHover={{ x: -4 }}
              >
                <ArrowLeft size={20} className="group-hover:text-purple-400" />
                <span className="font-semibold">Back to Portfolio</span>
              </motion.button>

              {/* Gallery Title */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  AI Video Projects
                </h2>
                <div className="h-1 w-16 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-full"></div>
              </motion.div>

              {/* Video Grid */}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {videoProjects.map((video) => (
                  <motion.div
                    key={video.id}
                    variants={itemVariants}
                    whileHover={{ y: -8 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedVideo(video)}
                  >
                    {/* Card Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-fuchsia-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"></div>

                    {/* Glassmorphic Card */}
                    <div className="relative bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-3xl overflow-hidden transition-all duration-500 group-hover:border-purple-500/30 group-hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.2)]">
                      {/* Thumbnail Container */}
                      <div className="relative aspect-video overflow-hidden bg-slate-900">
                        <motion.img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.08 }}
                          transition={{ duration: 0.6 }}
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

                        {/* Play Button Overlay */}
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center"
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <motion.div
                            className="relative"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-full blur-lg opacity-40 scale-125"></div>
                            <div className="relative w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 hover:bg-white/30 transition-all">
                              <Play
                                size={32}
                                className="text-white fill-white ml-1"
                              />
                            </div>
                          </motion.div>
                        </motion.div>
                      </div>

                      {/* Card Content */}
                      <div className="p-5">
                        <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                          {video.title}
                        </h3>
                        <p className="text-sm text-slate-400 mt-2 group-hover:text-slate-300 transition-colors">
                          Watch this AI-generated video showcase
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========== FULLSCREEN LIGHTBOX MODAL ========== */}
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
              {/* Dark Backdrop */}
              <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-2xl"></div>

              {/* Video Container */}
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative z-10 w-full max-w-5xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <motion.button
                  onClick={() => setSelectedVideo(null)}
                  className="fixed top-6 right-6 text-white hover:text-red-400 cursor-pointer p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:border-red-400/50 transition-all duration-300 hover:bg-white/20 z-50"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={24} />
                </motion.button>

                {/* Video Player */}
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-slate-900">
                  <video
                    src={selectedVideo.videoUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Video Title Below Player */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-6 text-center"
                >
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {selectedVideo.title}
                  </h3>
                  <p className="text-slate-400">
                    Powered by AI Content Generation Technology
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AIProjects;
