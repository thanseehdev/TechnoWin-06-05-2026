import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', phone: '', requirement: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Inquiry received. An expert will contact you shortly.');
    setFormData({ name: '', phone: '', requirement: '' });
  };

  return (
    <section id="contact" className="py-32 bg-[#050505] text-white relative border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">Initiate</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-extrabold mb-10 leading-tight">
              Let's Talk <br/><span className="text-gray-600 italic">Vision.</span>
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="relative">
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-transparent border-b border-gray-800 py-4 text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                  placeholder="Name"
                  id="name"
                />
                <label htmlFor="name" className="absolute left-0 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary uppercase tracking-wider font-bold">
                  Your Name
                </label>
              </div>
              
              <div className="relative">
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-transparent border-b border-gray-800 py-4 text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                  placeholder="Phone"
                  id="phone"
                />
                <label htmlFor="phone" className="absolute left-0 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary uppercase tracking-wider font-bold">
                  Contact Number
                </label>
              </div>

              <div className="relative">
                <textarea 
                  required
                  rows="1"
                  value={formData.requirement}
                  onChange={(e) => setFormData({...formData, requirement: e.target.value})}
                  className="w-full bg-transparent border-b border-gray-800 py-4 text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent resize-none"
                  placeholder="Project"
                  id="req"
                ></textarea>
                <label htmlFor="req" className="absolute left-0 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary uppercase tracking-wider font-bold">
                  Project Details
                </label>
              </div>

              <button type="submit" className="group flex items-center gap-4 text-white font-bold tracking-widest uppercase mt-12 hover:text-primary transition-colors">
                <span className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center group-hover:border-primary transition-colors">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                Submit Inquiry
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Map Side */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-12 mb-12">
              <div>
                <h4 className="text-gray-500 uppercase tracking-widest text-xs font-bold mb-4">Headquarters</h4>
                <p className="text-xl font-light text-gray-300">123 Industrial Area, Phase 1,<br/>New Delhi, India 110020</p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-gray-500 uppercase tracking-widest text-xs font-bold mb-4">Direct Line</h4>
                  <p className="text-xl font-light text-gray-300">+91 98765 43210</p>
                </div>
                <div>
                  <h4 className="text-gray-500 uppercase tracking-widest text-xs font-bold mb-4">Electronic Mail</h4>
                  <p className="text-xl font-light text-gray-300">info@technowin.com</p>
                </div>
              </div>
            </div>

            {/* Premium Map Container */}
            <div className="w-full h-[300px] rounded-3xl overflow-hidden border border-white/5 relative group grayscale hover:grayscale-0 transition-all duration-700">
              <div className="absolute inset-0 bg-primary mix-blend-overlay opacity-20 group-hover:opacity-0 transition-opacity duration-700 pointer-events-none"></div>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.06889754725782!3d28.52758200617607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              ></iframe>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
