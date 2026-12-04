import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Download, ChevronRight, ChevronLeft, Terminal, Maximize2, X } from 'lucide-react';
import { projects } from '../data/portfolioData';

const YumeTunesMobileShowcase = () => {
  const mobileData = projects.find((p) => p.id === 'yumetunes-mobile');
  const screenshots = mobileData?.media || [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [modalConfig, setModalConfig] = useState({ isOpen: false, index: 0 });

  // Auto-play carousel (pauses when modal is open)
  useEffect(() => {
    if (modalConfig.isOpen || screenshots.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screenshots.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [modalConfig.isOpen, screenshots.length]);

  // Lock scroll when modal is active
  useEffect(() => {
    document.body.style.overflow = modalConfig.isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [modalConfig.isOpen]);

  if (!mobileData) return null;

  const nextIndex = (activeIndex + 1) % screenshots.length;

  const openModal = (index) => {
    setModalConfig({ isOpen: true, index });
  };

  const nextModalMedia = (e) => {
    e.stopPropagation();
    setModalConfig((prev) => ({ ...prev, index: (prev.index + 1) % screenshots.length }));
  };

  const prevModalMedia = (e) => {
    e.stopPropagation();
    setModalConfig((prev) => ({
      ...prev,
      index: (prev.index - 1 + screenshots.length) % screenshots.length,
    }));
  };


  const [latestRelease, setLatestRelease] = useState({
  url: mobileData?.apkUrl || 'https://github.com/Staggered95/yumetunes-mobile/releases/latest',
  version: '',
});

useEffect(() => {
  fetch('https://api.github.com/repos/Staggered95/yumetunes-mobile/releases/latest')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data?.assets) return;
      const arm64Apk = data.assets.find((a) => a.name.includes('arm64-v8a.apk'));
      if (arm64Apk?.browser_download_url) {
        setLatestRelease({
          url: arm64Apk.browser_download_url,
          version: data.tag_name,
        });
      }
    })
    .catch(() => {}); // Silently keep fallback URL
}, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7 }}
        className="mb-32 bg-bg-card border border-accent-primary/30 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(139,92,246,0.1)] relative"
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-accent-primary/20 blur-[100px] pointer-events-none rounded-full" />

        <div className="p-8 md:p-12 flex flex-col-reverse lg:flex-row gap-12 relative z-10">
          {/* Left Column: Staggered Dual-Phone Mockup */}
          <div className="lg:w-1/2 relative min-h-[420px] flex items-center justify-center">
            {/* Secondary Background Phone */}
            {screenshots.length > 1 && (
              <div
                className="hidden sm:block absolute right-6 md:right-12 top-1/2 -translate-y-1/2 w-[195px] aspect-9/19 bg-black rounded-4xl border-4 border-bg-card shadow-2xl overflow-hidden z-10 rotate-6 opacity-60 hover:opacity-90 transition-all duration-300 cursor-pointer"
                onClick={() => openModal(nextIndex)}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-4 bg-bg-card rounded-b-xl z-30" />
                <AnimatePresence mode="wait">
                  <motion.img
                    key={nextIndex}
                    src={screenshots[nextIndex].url}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover"
                    alt="YumeTunes Mobile Preview"
                  />
                </AnimatePresence>
              </div>
            )}

            {/* Primary Foreground Phone */}
            <div
              className="relative sm:-translate-x-10 w-[230px] aspect-9/19 bg-black rounded-4xl border-4 border-bg-card shadow-[20px_20px_40px_rgba(0,0,0,0.8)] overflow-hidden z-20 cursor-pointer group/mobile"
              onClick={() => openModal(activeIndex)}
            >
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/mobile:opacity-100 transition-opacity z-40 flex items-center justify-center backdrop-blur-sm">
                <Maximize2 size={24} className="text-white" />
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-5 bg-bg-card rounded-b-xl z-30" />
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIndex}
                  src={screenshots[activeIndex].url}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="w-full h-full object-cover"
                  alt={`YumeTunes Mobile Screenshot ${activeIndex + 1}`}
                />
              </AnimatePresence>
            </div>

            {/* Dots Indicator */}
            {screenshots.length > 1 && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-1.5 z-30">
                {screenshots.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View screenshot ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex ? 'w-5 bg-accent-primary' : 'w-1.5 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Text, Tech & Actions */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 mb-4"
            >
              {mobileData.logo && (
                <img
                  src={mobileData.logo}
                  alt="YumeTunes Mobile Logo"
                  className="w-12 h-12 rounded-lg object-contain bg-bg-base p-1 border border-border-subtle"
                />
              )}
              <div>
                <h3 className="text-4xl font-bold text-text-main tracking-tight">
                  {mobileData.title}
                </h3>
                <p className="text-accent-primary font-mono text-sm mt-1">
                  {mobileData.subtitle}
                </p>
              </div>
            </motion.div>

            <p className="text-text-muted text-lg mb-6 leading-relaxed">
              {mobileData.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {mobileData.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-text-muted">
                  <Terminal size={16} className="text-accent-primary mt-0.5 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {mobileData.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-bg-base border border-border-subtle rounded-md text-xs font-mono text-accent-primary shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              {mobileData.apkUrl && (
                <a
                    href={latestRelease.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-accent-primary text-white px-6 py-3 rounded-md font-mono text-sm hover:bg-accent-hover transition-colors shadow-lg shadow-accent-primary/25"
                >
                    <Download size={18} /> Download APK {latestRelease.version && `(${latestRelease.version})`}
                </a>
              )}
              <a
                href={mobileData.githubRepo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-border-subtle px-6 py-3 rounded-md font-mono text-sm hover:border-accent-primary hover:text-accent-primary transition-colors"
              >
                <Github size={18} /> Repository
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Full Screen Modal */}
      <AnimatePresence>
        {modalConfig.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8"
            onClick={() => setModalConfig({ ...modalConfig, isOpen: false })}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-black/50 p-2 rounded-full transition-colors z-110"
              onClick={() => setModalConfig({ ...modalConfig, isOpen: false })}
            >
              <X size={24} />
            </button>

            <div
              className="relative w-full max-w-md max-h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={screenshots[modalConfig.index].url}
                alt={`YumeTunes Mobile Fullscreen ${modalConfig.index + 1}`}
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />

              {screenshots.length > 1 && (
                <>
                  <button
                    onClick={prevModalMedia}
                    className="absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 p-3 bg-white/10 text-white rounded-full hover:bg-accent-primary transition-all backdrop-blur-md"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextModalMedia}
                    className="absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 p-3 bg-white/10 text-white rounded-full hover:bg-accent-primary transition-all backdrop-blur-md"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 font-mono text-sm bg-black/50 px-4 py-1.5 rounded-full backdrop-blur-md">
              {modalConfig.index + 1} / {screenshots.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default YumeTunesMobileShowcase;