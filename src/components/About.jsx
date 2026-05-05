import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section ref={containerRef} id="about" className="py-32 bg-white dark:bg-[#050505] relative overflow-hidden transition-colors duration-300">
      <div className="noise-bg"></div>

      {/* Background Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full overflow-hidden pointer-events-none opacity-[0.05] dark:opacity-[0.02] z-0">
        <h2 className="text-[20vw] font-extrabold whitespace-nowrap text-center text-secondary dark:text-white">uPVC Windows & Doors</h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">About Techno Win</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold text-secondary dark:text-white mb-8 leading-tight">
              Mastering the Art of <span className="text-gradient italic">Precision.</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8 font-light">
              We don't just build windows and doors; we engineer viewpoints and secure entrances. Blending German technological prowess with artisanal attention to detail, TECHNO WIN stands at the vanguard of modern fenestration.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <h4 className="text-5xl font-extrabold text-secondary dark:text-white mb-2">15<span className="text-primary">+</span></h4>
                <p className="text-gray-500 dark:text-gray-500 text-sm tracking-wider uppercase">Years of Mastery</p>
              </div>
              <div>
                <h4 className="text-5xl font-extrabold text-secondary dark:text-white mb-2">10<span className="text-primary">k</span></h4>
                <p className="text-gray-500 dark:text-gray-500 text-sm tracking-wider uppercase">Installations</p>
              </div>
            </div>

            <a href="#services" className="btn-outline inline-block">
              Discover Our Process
            </a>
          </motion.div>

          {/* Parallax Image Composition */}
          <div className="relative h-[600px] hidden md:block">
            <motion.div
              style={{ y: y1 }}
              className="absolute top-0 right-0 w-2/3 h-[400px] rounded-3xl overflow-hidden glass-panel z-10"
            >
              <img
                src="/images/upvc_factory_manufacturing_1777738839532.png"
                alt="Factory"
                className="w-full h-full object-cover scale-110"
              />
              <div className="absolute inset-0 bg-secondary/40 mix-blend-overlay"></div>
            </motion.div>

            <motion.div
              style={{ y: y2 }}
              className="absolute bottom-0 left-0 w-2/3 h-[350px] rounded-3xl overflow-hidden glass-panel z-20 border border-white/10 shadow-2xl"
            >
              <img
                src="/images/upvc_doors_premium_1777738613539.png"
                alt="Premium Door"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Mobile Image Fallback */}
          <div className="md:hidden relative h-[400px] rounded-3xl overflow-hidden">
            <img
              src="/images/upvc_factory_manufacturing_1777738839532.png"
              alt="Factory"
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
