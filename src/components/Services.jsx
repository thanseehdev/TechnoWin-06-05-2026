import React from 'react';
import { motion } from 'framer-motion';
import { Ruler, Factory, Truck, Wrench, HeadphonesIcon, Layers } from 'lucide-react';

const Services = () => {
  const services = [
    { icon: <Ruler className="w-8 h-8" />, title: 'Measurement', desc: 'Precision mapping of your architectural canvas.' },
    { icon: <Layers className="w-8 h-8" />, title: 'Bespoke Design', desc: 'Crafting visions into tangible blueprints.' },
    { icon: <Factory className="w-8 h-8" />, title: 'Fabrication', desc: 'German engineering meets master craftsmanship.' },
    { icon: <Truck className="w-8 h-8" />, title: 'Logistics', desc: 'White-glove delivery to your threshold.' },
    { icon: <Wrench className="w-8 h-8" />, title: 'Installation', desc: 'Flawless execution by certified artisans.' },
    { icon: <HeadphonesIcon className="w-8 h-8" />, title: 'Concierge', desc: 'Dedicated post-installation care.' },
  ];

  return (
    <section id="services" className="py-32 bg-gray-50 dark:bg-[#0a0a0a] relative z-10 border-t border-secondary/[0.02] dark:border-white/[0.02] transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-extrabold text-secondary dark:text-white mb-6 tracking-tight">
              The <span className="text-primary italic">Process.</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-xl font-light max-w-2xl mx-auto">
              An orchestrated journey from concept to completion.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-12 bg-white dark:bg-[#050505] hover:bg-secondary/[0.02] dark:hover:bg-white/[0.02] transition-colors duration-500 overflow-hidden border border-secondary/[0.05] dark:border-white/[0.05]"
            >
              {/* Animated borders */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent transform translate-x-full group-hover:-translate-x-full transition-transform duration-1000"></div>

              <div className="relative z-10">
                <div className="text-secondary/20 dark:text-white/20 group-hover:text-primary mb-8 transition-colors duration-500 transform group-hover:-translate-y-2">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-secondary dark:text-white mb-4">{service.title}</h3>
                <p className="text-gray-500 font-light leading-relaxed group-hover:text-secondary dark:group-hover:text-gray-300 transition-colors">
                  {service.desc}
                </p>
              </div>

              {/* Large background number */}
              <div className="absolute -bottom-4 -right-4 text-9xl font-extrabold text-secondary/[0.05] dark:text-white/[0.02] group-hover:text-primary/[0.05] transition-colors duration-500 pointer-events-none leading-none">
                0{index + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
