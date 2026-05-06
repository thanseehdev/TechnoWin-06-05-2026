import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen md:min-h-[800px] bg-white dark:bg-[#050505] overflow-hidden flex items-center transition-colors duration-300"
    >
      {/* Background */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <motion.div
          style={{ y: yBg }}
          className="absolute inset-0 w-full h-[120%]"
        >
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            className="w-full h-full"
          >
            <img
              src="/heroIMG.jpg"
              alt="Luxury Architecture"
              className="w-full h-full object-cover object-center"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 dark:from-[#050505] dark:via-[#050505]/80 to-transparent w-full sm:w-[90%] md:w-[80%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent dark:from-[#050505] dark:via-transparent to-white/40 dark:to-[#050505]/40" />
          </motion.div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
          
          {/* Text Section */}
          <motion.div
            style={{ opacity: opacityText }}
            className="lg:col-span-8 flex flex-col justify-center max-w-[90%] sm:max-w-[80%] lg:max-w-full"
          >
            {/* Top Label */}
            <div className="overflow-hidden mb-6 sm:mb-8">
              <motion.div
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="flex items-center gap-3 sm:gap-4"
              >
                <div className="w-10 sm:w-16 h-[1px] bg-primary"></div>
                <span className="text-primary font-bold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs md:text-sm">
                  The Pinnacle of Fenestration
                </span>
              </motion.div>
            </div>

            {/* Headings */}
            <div className="mb-4 sm:mb-6">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                  className="text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-extrabold text-secondary dark:text-white leading-tight md:leading-[0.9] tracking-tighter"
                >
                  CRAFTED
                </motion.h1>
              </div>

              <div className="overflow-hidden flex items-baseline gap-3 sm:gap-6">
                <motion.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                  className="text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-extrabold text-gray-300 dark:text-gray-500 leading-tight md:leading-[0.9] tracking-tighter italic"
                >
                  FOR
                </motion.h1>

                <motion.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                  className="text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-extrabold text-gradient leading-tight md:leading-[0.9] tracking-tighter"
                >
                  DECADES.
                </motion.h1>
              </div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-center mt-8 sm:mt-10 md:mt-12"
            >
              <a
                href="#products"
                className="group relative flex items-center gap-4 text-secondary dark:text-white font-bold tracking-widest uppercase text-xs sm:text-sm"
              >
                <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-secondary/20 dark:border-white/20 flex items-center justify-center group-hover:bg-secondary dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#050505] group-hover:border-secondary dark:group-hover:border-white transition-all duration-500 overflow-hidden">
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 -translate-x-8 group-hover:translate-x-0 transition-transform duration-500 absolute" />
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-8 transition-transform duration-500" />
                </span>
                <span>View Collection</span>
              </a>

              <button className="flex items-center gap-3 sm:gap-4 text-gray-600 dark:text-gray-400 hover:text-secondary dark:hover:text-white transition-colors duration-300 group">
                <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary/5 dark:bg-white/5 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-4 h-4 ml-1 text-primary" fill="currentColor" />
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold">
                  Watch Film
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full flex items-end px-4 sm:px-8 pb-6 sm:pb-8 pointer-events-none z-20">
        <div className="w-full h-[1px] bg-white/10 relative">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 1, ease: "easeInOut" }}
            className="absolute top-0 left-0 h-full bg-primary origin-left w-1/4"
          />
        </div>

        <div className="ml-3 sm:ml-4 text-[9px] sm:text-[10px] text-gray-500 tracking-[0.2em] whitespace-nowrap hidden md:block">
          EST. 2008 &copy;
        </div>
      </div>
    </section>
  );
};

export default Hero;
