import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();

  const products = [
    {
      id: 'windows',
      title: 'uPVC Windows',
      image: '/images/uPVC_Window.jpg',
      description:
        'Engineered for seamless indoor-outdoor transition. Ultra-slim profiles paired with maximum thermal efficiency.',
      specs: [
        'Double & Triple Glazing',
        'Multi-point Security',
        'Acoustic Insulation'
      ]
    },
    {
      id: 'doors',
      title: 'uPVC Doors',
      image: '/images/uPVC_Door.png',
      description:
        'The definitive threshold. Crafting an imposing entrance while maintaining absolute security and weather resistance.',
      specs: [
        'Heavy-duty Hinges',
        'Zero Threshold Options',
        'Custom Finishes'
      ]
    }
  ];

  return (
    <section
      id="products"
      className="py-16 sm:py-24 md:py-32 lg:py-40 bg-white dark:bg-[#050505] relative z-10 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 sm:mb-20 md:mb-24 lg:mb-32 gap-6 sm:gap-8">
          <div className="max-w-[90%] sm:max-w-[80%] lg:max-w-full">
            <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
              <div className="w-10 sm:w-16 h-[1px] bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs">
                The Collection
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold text-secondary dark:text-white leading-tight md:leading-[0.9] tracking-tighter">
              Bespoke <br />
              <span className="text-gray-300 dark:text-gray-600 italic">
                Systems.
              </span>
            </h2>
          </div>

          <p className="text-gray-600 dark:text-gray-400 max-w-sm font-light text-base sm:text-lg md:text-lg leading-relaxed md:pb-4">
            Masterpieces of engineering, meticulously designed to redefine spatial boundaries and elevate architectural aesthetics.
          </p>
        </div>

        {/* Product List */}
        <div className="flex flex-col gap-16 sm:gap-20 md:gap-24 lg:gap-32">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col gap-10 sm:gap-12 lg:gap-20 items-center ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >

              {/* Image */}
              <div
                className="w-full lg:w-3/5 group cursor-pointer relative"
                onClick={() => navigate(`/${product.id}`)}
              >
                <div className="relative h-[260px] sm:h-[360px] md:h-[500px] lg:h-[80vh] w-full overflow-hidden rounded-2xl sm:rounded-3xl">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="w-full h-full"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover brightness-[0.85] group-hover:brightness-100 transition-all duration-700"
                    />
                  </motion.div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/20 mix-blend-overlay pointer-events-none"></div>

                  {/* Hover Circle */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full backdrop-blur-md bg-white/5 border border-white/20 flex flex-col items-center justify-center text-white scale-50 group-hover:scale-100 transition-transform duration-500 ease-out">
                      <span className="text-[10px] sm:text-xs tracking-[0.2em] font-bold uppercase mb-1">
                        Explore
                      </span>
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </div>
                  </div>
                </div>

                {/* Index Number */}
                <div
                  className={`hidden sm:block absolute -top-10 md:-top-12 ${
                    index % 2 === 0 ? '-left-4 md:-left-8' : '-right-4 md:-right-8'
                  } text-[100px] md:text-[120px] lg:text-[150px] font-extrabold text-secondary/[0.05] dark:text-white/[0.03] pointer-events-none leading-none select-none z-0`}
                >
                  0{index + 1}
                </div>
              </div>

              {/* Text */}
              <div className="w-full lg:w-2/5 flex flex-col justify-center max-w-[90%] sm:max-w-[80%] lg:max-w-full">
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-secondary dark:text-white mb-6 sm:mb-8 tracking-tight">
                  {product.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg md:text-xl font-light leading-relaxed mb-8 sm:mb-10 md:mb-12">
                  {product.description}
                </p>

                <ul className="space-y-4 sm:space-y-5 md:space-y-6 mb-10 sm:mb-12 md:mb-16">
                  {product.specs.map((spec, i) => (
                    <li key={i} className="flex items-center gap-4 sm:gap-6 group">
                      <span className="w-6 sm:w-8 h-[1px] bg-gray-200 dark:bg-gray-800 group-hover:bg-primary group-hover:w-12 sm:group-hover:w-16 transition-all duration-500"></span>
                      <span className="text-[10px] sm:text-xs tracking-widest uppercase font-bold text-gray-400 dark:text-gray-500 group-hover:text-secondary dark:group-hover:text-white transition-colors duration-500">
                        {spec}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 sm:gap-4 text-primary font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-xs sm:text-sm group w-max"
                >
                  <span>Discover Specifications</span>
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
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
