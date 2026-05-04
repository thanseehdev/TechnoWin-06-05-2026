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
    <section id="contact" className="py-32 bg-white dark:bg-[#050505] text-secondary dark:text-white relative border-t border-secondary/5 dark:border-white/5 transition-colors duration-300">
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
            <h2 className="text-5xl md:text-7xl font-extrabold mb-10 leading-tight text-secondary dark:text-white">
              Let's Talk <br /><span className="text-gray-300 dark:text-gray-600 italic">Vision.</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="relative">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 py-4 text-secondary dark:text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                  placeholder="Name"
                  id="name"
                />
                <label htmlFor="name" className="absolute left-0 top-4 text-gray-400 dark:text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary uppercase tracking-wider font-bold">
                  Your Name
                </label>
              </div>

              <div className="relative">
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 py-4 text-secondary dark:text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                  placeholder="Phone"
                  id="phone"
                />
                <label htmlFor="phone" className="absolute left-0 top-4 text-gray-400 dark:text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary uppercase tracking-wider font-bold">
                  Contact Number
                </label>
              </div>

              <div className="relative">
                <textarea
                  required
                  rows="1"
                  value={formData.requirement}
                  onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 py-4 text-secondary dark:text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent resize-none"
                  placeholder="Project"
                  id="req"
                ></textarea>
                <label htmlFor="req" className="absolute left-0 top-4 text-gray-400 dark:text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary uppercase tracking-wider font-bold">
                  Project Details
                </label>
              </div>

              <button type="submit" className="group flex items-center gap-4 text-secondary dark:text-white font-bold tracking-widest uppercase mt-12 hover:text-primary transition-colors">
                <span className="w-12 h-12 rounded-full border border-gray-300 dark:border-gray-800 flex items-center justify-center group-hover:border-primary transition-colors">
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
                <h4 className="text-gray-400 dark:text-gray-500 uppercase tracking-widest text-xs font-bold mb-4">Location</h4>
                <p className="text-xl font-light text-gray-600 dark:text-gray-300">Street no 16, Velliyamparamba, Mattannur<br />Kannur, Kerela 670702</p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-gray-400 dark:text-gray-500 uppercase tracking-widest text-xs font-bold mb-4">Phone</h4>
                  <p className="text-xl font-light text-gray-600 dark:text-gray-300">8547946367</p>
                </div>
                <div>
                  <h4 className="text-gray-400 dark:text-gray-500 uppercase tracking-widest text-xs font-bold mb-4">Email</h4>
                  <p className="text-xl font-light text-gray-600 dark:text-gray-300">info@technowin.com</p>
                </div>
              </div>
            </div>

            {/* Premium Map Container */}
            <div className="w-full h-[300px] rounded-3xl overflow-hidden border border-secondary/5 dark:border-white/5 relative group grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
              <div className="absolute inset-0 bg-primary mix-blend-overlay opacity-20 group-hover:opacity-0 transition-opacity duration-700 pointer-events-none"></div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.452044423027!2d75.54066257587806!3d11.943172736588862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba43936564025df%3A0x4b7fc816fc813ff8!2sTECHNO%20WIN!5e0!3m2!1sen!2sin!4v1777888182136!5m2!1sen!2sin"
                className="w-full h-full"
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
