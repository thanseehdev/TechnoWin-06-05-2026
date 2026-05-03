import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    { id: 1, author: 'Rajesh Kumar', rating: 5, text: 'The structural integrity and acoustic performance are genuinely unmatched. A masterpiece of engineering for our home.', role: 'Homeowner' },
    { id: 2, author: 'Priya Sharma', rating: 5, text: 'Architecturally stunning. The slim profiles allowed us to maximize our ocean views without compromising on thermal efficiency.', role: 'Architect' },
    { id: 3, author: 'Amit Patel', rating: 5, text: 'From the initial consultation to the final white-glove installation, the experience was flawlessly executed.', role: 'Developer' },
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[50vw] h-full bg-gray-50 rounded-l-[100px] z-0 hidden lg:block"></div>
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">Testimonials</span>
            </div>
            <h2 className="text-5xl font-extrabold text-[#050505] leading-tight mb-6">
              Client <br/><span className="text-gray-400 italic">Perspectives.</span>
            </h2>
            <div className="flex items-center gap-3 mt-8 p-6 bg-white shadow-xl rounded-2xl border border-gray-100 inline-flex">
              <span className="text-4xl font-extrabold text-[#050505]">4.9</span>
              <div>
                <div className="flex text-primary mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-gray-500 text-xs font-bold uppercase tracking-wider">Google Reviews</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex overflow-x-auto hide-scrollbar gap-8 pb-8 snap-x">
              {reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="min-w-[300px] md:min-w-[400px] bg-white p-10 rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100 snap-center relative group"
                >
                  <Quote className="absolute top-10 right-10 w-12 h-12 text-gray-100 group-hover:text-primary/10 transition-colors duration-500" />
                  
                  <div className="flex text-primary mb-8">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  
                  <p className="text-gray-600 text-lg leading-relaxed mb-10 font-light relative z-10">
                    "{review.text}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#050505] text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#050505]">{review.author}</h4>
                      <span className="text-xs text-gray-500 uppercase tracking-widest">{review.role}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Reviews;
