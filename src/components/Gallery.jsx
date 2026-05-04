import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2 } from 'lucide-react';

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Residences', 'Commercial', 'Factory'];

  const items = [
    { id: 1, category: 'Residences', src: '/images/upvc_windows_luxury_1777738507264.png', title: 'Coastal Villa', span: 'col-span-1 md:col-span-2 row-span-2' },
    { id: 2, category: 'Commercial', src: '/images/upvc_doors_premium_1777738613539.png', title: 'Corporate Entrance', span: 'col-span-1 row-span-1' },
    { id: 3, category: 'Factory', src: '/images/upvc_factory_manufacturing_1777738839532.png', title: 'Precision Hub', span: 'col-span-1 row-span-1' },
    { id: 4, category: 'Residences', src: '/images/upvc_doors_premium_1777738613539.png', title: 'Modern Estate', span: 'col-span-1 md:col-span-2 row-span-1' },
  ];

  const filteredItems = filter === 'All' ? items : items.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-32 bg-white dark:bg-[#050505] relative z-10 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">Portfolio</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-extrabold text-secondary dark:text-white leading-tight">
              Selected <br /><span className="text-gray-300 dark:text-gray-600 italic">Works.</span>
            </h2>
          </div>

          {/* Custom Filters */}
          <div className="flex flex-wrap gap-2 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-3 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-500 ${filter === cat
                  ? 'bg-secondary text-white dark:bg-white dark:text-[#050505]'
                  : 'bg-transparent text-gray-500 border border-secondary/10 dark:border-gray-800 hover:border-secondary/50 dark:hover:border-gray-500 hover:text-secondary dark:hover:text-white'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px]">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, type: "spring" }}
                key={item.id}
                className={`relative group rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-900 cursor-pointer ${item.span}`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000 ease-out opacity-80 group-hover:opacity-100"
                />

                {/* Overlay Elements */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-primary tracking-widest uppercase text-xs font-bold mb-2">{item.category}</span>
                  <h3 className="text-white text-3xl font-bold">{item.title}</h3>
                </div>

                <div className="absolute top-8 right-8 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 border border-white/20">
                  <Maximize2 className="text-white w-5 h-5" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-20 text-center">
          <a href="#contact" className="text-secondary dark:text-white font-bold tracking-widest uppercase text-sm border-b border-primary pb-2 hover:text-primary transition-colors">
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
