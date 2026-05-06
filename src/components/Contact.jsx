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
      form.reset(); // clear form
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
      className="py-32 bg-white dark:bg-[#050505] text-secondary dark:text-white relative border-t border-secondary/5 dark:border-white/5 transition-colors duration-300"
    >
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
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">
                Initiate
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-extrabold mb-10 leading-tight text-secondary dark:text-white">
              Let's Talk <br />
              <span className="text-gray-300 dark:text-gray-600 italic">
                Vision.
              </span>
            </h2>

            {/* ✅ FORM START */}
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Name */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 py-4 text-secondary dark:text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                  placeholder="Name"
                  id="name"
                />
                <label
                  htmlFor="name"
                  className="absolute left-0 top-4 text-gray-400 dark:text-gray-500 text-sm transition-all 
                  peer-placeholder-shown:text-base peer-placeholder-shown:top-4 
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
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 py-4 text-secondary dark:text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                  placeholder="Phone"
                  id="phone"
                />
                <label
                  htmlFor="phone"
                  className="absolute left-0 top-4 text-gray-400 dark:text-gray-500 text-sm transition-all 
                  peer-placeholder-shown:text-base peer-placeholder-shown:top-4 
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
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 py-4 text-secondary dark:text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent resize-none"
                  placeholder="Project"
                  id="req"
                ></textarea>
                <label
                  htmlFor="req"
                  className="absolute left-0 top-4 text-gray-400 dark:text-gray-500 text-sm transition-all 
                  peer-placeholder-shown:text-base peer-placeholder-shown:top-4 
                  peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary 
                  uppercase tracking-wider font-bold"
                >
                  Project Details
                </label>
              </div>

              {/* Optional: Redirect after submit */}
              <input type="hidden" name="_next" value="https://yourwebsite.com/thank-you" />

              {/* Submit */}
              <button
                type="submit"
                className="group flex items-center gap-4 text-secondary dark:text-white font-bold tracking-widest uppercase mt-12 hover:text-primary transition-colors"
              >
                <span className="w-12 h-12 rounded-full border border-gray-300 dark:border-gray-800 flex items-center justify-center group-hover:border-primary transition-colors">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                Submit Inquiry
              </button>
            </form>
            {/* ✅ FORM END */}
          </motion.div>

          {/* Right Side (Contact Info + Map) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-12 mb-12">
              <div>
                <h4 className="text-gray-400 dark:text-gray-500 uppercase tracking-widest text-xs font-bold mb-4">
                  Location
                </h4>
                <p className="text-xl font-light text-gray-600 dark:text-gray-300">
                  Street no 16, Velliyamparamba, Mattannur <br />
                  Kannur, Kerala 670702
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-gray-400 dark:text-gray-500 uppercase tracking-widest text-xs font-bold mb-4">
                    Phone
                  </h4>
                  <p className="text-xl font-light text-gray-600 dark:text-gray-300">
                    8547946367
                  </p>
                </div>

                <div>
                  <h4 className="text-gray-400 dark:text-gray-500 uppercase tracking-widest text-xs font-bold mb-4">
                    Email
                  </h4>
                  <p className="text-xl font-light text-gray-600 dark:text-gray-300">
                    info@technowin.com
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="w-full h-[300px] rounded-3xl overflow-hidden border border-secondary/5 dark:border-white/5 relative group grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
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
