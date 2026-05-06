import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Contact = () => {

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const data = {
      name: form.name.value,
      phone: form.phone.value,
      requirement: form.requirement.value,
    };

    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert("Details submitted successfully ✅");
        form.reset();
      } else {
        alert("Something went wrong ❌");
      }
    } catch (error) {
      alert("Network error ❌");
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 md:py-28 lg:py-32 bg-white dark:bg-[#050505] text-secondary dark:text-white relative border-t border-secondary/5 dark:border-white/5 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 lg:gap-20">

          {/* LEFT - FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs sm:text-sm">
                Initiate
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold mb-8 sm:mb-10 leading-tight text-secondary dark:text-white">
              Let's Talk <br />
              <span className="text-gray-300 dark:text-gray-600 italic">
                Vision.
              </span>
            </h2>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10">

              {/* Name */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  required
                  id="name"
                  placeholder="Name"
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 py-3 sm:py-4 text-sm sm:text-base text-secondary dark:text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                />
                <label
                  htmlFor="name"
                  className="absolute left-0 top-3 sm:top-4 text-gray-400 dark:text-gray-500 text-xs sm:text-sm transition-all 
                  peer-placeholder-shown:text-sm sm:peer-placeholder-shown:text-base 
                  peer-placeholder-shown:top-3 sm:peer-placeholder-shown:top-4 
                  peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary 
                  uppercase tracking-wider font-bold"
                >
                  Your Name
                </label>
              </div>

              {/* Phone */}
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  required
                  id="phone"
                  placeholder="Phone"
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 py-3 sm:py-4 text-sm sm:text-base text-secondary dark:text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                />
                <label
                  htmlFor="phone"
                  className="absolute left-0 top-3 sm:top-4 text-gray-400 dark:text-gray-500 text-xs sm:text-sm transition-all 
                  peer-placeholder-shown:text-sm sm:peer-placeholder-shown:text-base 
                  peer-placeholder-shown:top-3 sm:peer-placeholder-shown:top-4 
                  peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary 
                  uppercase tracking-wider font-bold"
                >
                  Contact Number
                </label>
              </div>

              {/* Requirement */}
              <div className="relative">
                <textarea
                  name="requirement"
                  required
                  rows="2"
                  id="req"
                  placeholder="Project"
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 py-3 sm:py-4 text-sm sm:text-base text-secondary dark:text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent resize-none"
                ></textarea>
                <label
                  htmlFor="req"
                  className="absolute left-0 top-3 sm:top-4 text-gray-400 dark:text-gray-500 text-xs sm:text-sm transition-all 
                  peer-placeholder-shown:text-sm sm:peer-placeholder-shown:text-base 
                  peer-placeholder-shown:top-3 sm:peer-placeholder-shown:top-4 
                  peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary 
                  uppercase tracking-wider font-bold"
                >
                  Project Details
                </label>
              </div>

              <input type="hidden" name="_next" value="https://yourwebsite.com/thank-you" />

              {/* Submit */}
              <button
                type="submit"
                className="group flex items-center gap-4 mt-10 sm:mt-12 text-secondary dark:text-white font-bold tracking-widest uppercase hover:text-primary transition-colors"
              >
                <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-gray-300 dark:border-gray-800 flex items-center justify-center group-hover:border-primary transition-colors">
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                Submit Inquiry
              </button>
            </form>
          </motion.div>

          {/* RIGHT - INFO + MAP */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-10 sm:space-y-12 mb-10 sm:mb-12">

              <div>
                <h4 className="text-gray-400 dark:text-gray-500 uppercase tracking-widest text-xs font-bold mb-3 sm:mb-4">
                  Location
                </h4>
                <p className="text-base sm:text-lg md:text-xl font-light text-gray-600 dark:text-gray-300 leading-relaxed">
                  Street no 16, Velliyamparamba, Mattannur <br />
                  Kannur, Kerala 670702
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <h4 className="text-gray-400 dark:text-gray-500 uppercase tracking-widest text-xs font-bold mb-3 sm:mb-4">
                    Phone
                  </h4>
                  <p className="text-base sm:text-lg md:text-xl font-light text-gray-600 dark:text-gray-300">
                    8547946367
                  </p>
                </div>

                <div>
                  <h4 className="text-gray-400 dark:text-gray-500 uppercase tracking-widest text-xs font-bold mb-3 sm:mb-4">
                    Email
                  </h4>
                  <p className="text-base sm:text-lg md:text-xl font-light text-gray-600 dark:text-gray-300 break-all">
                    info@technowin.com
                  </p>
                </div>
              </div>
            </div>

            {/* MAP */}
            <div className="w-full h-[220px] sm:h-[260px] md:h-[300px] rounded-3xl overflow-hidden border border-secondary/5 dark:border-white/5 relative group grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.4521200534946!2d75.54066257593908!3d11.943167488285578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba43936564025df%3A0x4b7fc816fc813ff8!2sTECHNO%20WIN!5e0!3m2!1sen!2sin!4v1778064489220!5m2!1sen!2sin"
                className="w-full h-full"
                style={{ border: 0 }}
                loading="lazy"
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
