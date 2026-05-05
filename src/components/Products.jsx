import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from "react-router-dom";

const Products = () => {

  const navigate = useNavigate(); // ✅ navigation hook

  const products = [
    {
      id: 'windows', // ✅ fixed (was windows)
      title: 'uPVC Windows',
      image: '/images/uPVC_Window.png',
      description: 'Engineered for seamless indoor-outdoor transition. Ultra-slim profiles paired with maximum thermal efficiency.',
      specs: ['Double & Triple Glazing', 'Multi-point Security', 'Acoustic Insulation']
    },
    {
      id: 'doors', // ✅ fixed (was doors)
      title: 'uPVC Doors',
      image: '/images/uPVC_Door.png',
      description: 'The definitive threshold. Crafting an imposing entrance while maintaining absolute security and weather resistance.',
      specs: ['Heavy-duty Hinges', 'Zero Threshold Options', 'Custom Finishes']
    }
  ];

  return (
    <section id="products" className="py-40 bg-white dark:bg-[#050505] relative z-10 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-[1px] bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">The Collection</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-extrabold text-secondary dark:text-white leading-[0.9] tracking-tighter">
              Bespoke <br /><span className="text-gray-300 dark:text-gray-600 italic">Systems.</span>
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 max-w-sm font-light text-lg leading-relaxed md:pb-4">
            Masterpieces of engineering, meticulously designed to redefine spatial boundaries and elevate architectural aesthetics.
          </p>
        </div>

        <div className="flex flex-col gap-32">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col gap-12 lg:gap-20 items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
            >

              {/* Image Side */}
              <div
                className="w-full lg:w-3/5 group cursor-pointer relative"
                onClick={() => navigate(`/${product.id}`)} // ✅ navigation here
              >
                <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="w-full h-full"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover filter brightness-[0.8] group-hover:brightness-100 transition-all duration-1000"
                    />
                  </motion.div>

                  <div className="absolute inset-0 bg-black/20 mix-blend-overlay pointer-events-none"></div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20">
                    <div className="w-32 h-32 rounded-full backdrop-blur-md bg-white/5 border border-white/20 flex flex-col items-center justify-center text-white scale-50 group-hover:scale-100 transition-transform duration-700 ease-out">
                      <span className="text-xs tracking-[0.2em] font-bold uppercase mb-1">Explore</span>
                      <ArrowUpRight className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </div>

                <div className={`absolute -top-12 ${index % 2 === 0 ? '-left-8' : '-right-8'} text-[150px] font-extrabold text-secondary/[0.05] dark:text-white/[0.03] pointer-events-none leading-none select-none z-0`}>
                  0{index + 1}
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full lg:w-2/5 flex flex-col justify-center">
                <h3 className="text-4xl md:text-5xl font-extrabold text-secondary dark:text-white mb-8 tracking-tight">
                  {product.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-xl font-light leading-relaxed mb-12">
                  {product.description}
                </p>

                <ul className="space-y-6 mb-16">
                  {product.specs.map((spec, i) => (
                    <li key={i} className="flex items-center gap-6 group">
                      <span className="w-8 h-[1px] bg-gray-200 dark:bg-gray-800 group-hover:bg-primary group-hover:w-16 transition-all duration-500"></span>
                      <span className="text-sm tracking-widest uppercase font-bold text-gray-400 dark:text-gray-500 group-hover:text-secondary dark:group-hover:text-white transition-colors duration-500">
                        {spec}
                      </span>
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="inline-flex items-center gap-4 text-primary font-bold tracking-[0.2em] uppercase text-sm group w-max">
                  <span>Discover Specifications</span>
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                </a>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
