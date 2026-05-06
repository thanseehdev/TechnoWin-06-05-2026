import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CloudRain, Sun, Bug, Shield, Droplets, VolumeX } from 'lucide-react';

const WhyUpvc = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const features = [
    {
      id: 'rain',
      icon: <CloudRain className="w-5 h-5 md:w-6 md:h-6" />,
      title: 'Reliable Protection Against Water Leakage',
      bg: '/S1-img.png',
      subtitle: 'What Makes Our Products Stand Out?'
    },
    {
      id: 'sun',
      icon: <Sun className="w-5 h-5 md:w-6 md:h-6" />,
      title: 'Keeps Interiors Cool and Comfortable.',
      bg: '/S2-img.jpeg',
      subtitle: 'What Makes Our Products Stand Out?'
    },
    {
      id: 'bug',
      icon: <Bug className="w-5 h-5 md:w-6 md:h-6" />,
      title: 'Fully Resistant to Termites and Pests.',
      bg: '/S3-img.jpg',
      subtitle: 'What Makes Our Products Stand Out?'
    },
    {
      id: 'shield',
      icon: <Shield className="w-5 h-5 md:w-6 md:h-6" />,
      title: 'Enhanced Safety with Strong Frames.',
      bg: '/S4-img.jpeg',
      subtitle: 'What Makes Our Products Stand Out?'
    },
    {
      id: 'droplets',
      icon: <Droplets className="w-5 h-5 md:w-6 md:h-6" />,
      title: 'Fire Resistant for Added Protection.',
      bg: '/S5-img.jpeg',
      subtitle: 'What Makes Our Products Stand Out?'
    },
    {
      id: 'sound',
      icon: <VolumeX className="w-5 h-5 md:w-6 md:h-6" />,
      title: 'Reduces Outside Noise Effectively.',
      bg: '/S6-img.jpeg',
      subtitle: 'What Makes Our Products Stand Out?'
    },
  ];

  return (
    <section className="relative h-[100vh] min-h-[600px] w-full overflow-hidden bg-white dark:bg-black flex items-center justify-center transition-colors duration-300">

      {/* Background */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          {/* overlays */}
          <div className="absolute inset-0 bg-white/40 dark:bg-black/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80 dark:from-black/60 dark:via-transparent dark:to-black/80 z-10" />

          {/* background image */}
          <img
            src={features[activeIndex].bg}
            alt="Feature background"
            className="w-full h-full object-cover"
          />

          {/* ✅ CENTERED WINDOW (FIXED) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex + "-window"}
              className="absolute bottom-0 left-0 w-full flex justify-center z-20 pointer-events-none"

              initial={{ opacity: 0, y: 200, scale: 0.9 }}

              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: {
                  duration: 1.2,
                  delay: 0.4, // 👈 IMPORTANT (wait for bg to settle)
                  ease: [0.22, 1, 0.36, 1]
                }
              }}

              exit={{
                opacity: 0,
                y: 120,
                scale: 0.95,
                transition: { duration: 0.5, ease: "easeIn" }
              }}
            >
              <img
                src="/windowCROP.png"
                alt="uPVC Window"
                className="w-[85%] md:w-[70%] lg:w-[60%] object-contain border border-red-500"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-30 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center h-full pt-[20vh] pb-24">

        <div className="flex-1 w-full max-w-4xl flex flex-col items-center">

          {/* Subtitle */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex + 'subtitle'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-secondary/30 dark:border-white/30 backdrop-blur-sm mb-6"
            >
              <span className="text-secondary/90 dark:text-white/90 text-xs md:text-sm tracking-widest uppercase font-semibold">
                {features[activeIndex].subtitle}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Title */}
          <AnimatePresence mode="wait">
            <motion.h2
              key={activeIndex + 'title'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-secondary dark:text-white leading-[1.1] tracking-tight drop-shadow-2xl"
            >
              {features[activeIndex].title}
            </motion.h2>
          </AnimatePresence>

        </div>

        {/* Navigation */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-40">
          <div className="flex items-center gap-2 p-2 bg-white dark:bg-secondary rounded-full shadow-2xl border border-secondary/10 dark:border-white/10">
            {features.map((feature, index) => (
              <button
                key={feature.id}
                onClick={() => setActiveIndex(index)}
                className={`relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full transition-all duration-300 z-10 ${activeIndex === index
                  ? 'text-white'
                  : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                {activeIndex === index && (
                  <motion.div
                    layoutId="activePillBg"
                    className="absolute inset-0 bg-primary rounded-full shadow-lg"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{feature.icon}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyUpvc;
