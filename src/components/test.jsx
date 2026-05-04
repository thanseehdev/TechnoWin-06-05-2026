import React from "react";
import { motion } from "framer-motion";

const ServiceCoverage = () => {
  return (
    <section className="w-full py-32 bg-[#0b0b0b] text-white relative overflow-hidden">

      {/* subtle glow */}
      <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl"></div>

      <div className="max-w-[1300px] mx-auto px-6 md:px-10 relative z-10">

        {/* TOP ROW */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-20">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mb-4">
              Service Coverage
            </p>

            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Network That
              <span className="block text-gray-500 italic">
                Moves Faster
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-10"
          >
            <div>
              <p className="text-4xl font-extrabold">16+</p>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Branches
              </p>
            </div>

            <div>
              <p className="text-4xl font-extrabold">4</p>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                States
              </p>
            </div>
          </motion.div>
        </div>

        {/* MAIN LAYOUT */}
        <div className="grid lg:grid-cols-5 gap-10 items-center">

          {/* LEFT MAP */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-white/5 border border-white/10">
              <img
                src="/mapTB2.PNG"
                alt="Map"
                className="w-full h-[420px] object-contain opacity-90"
              />

              {/* hub */}
              <div className="absolute top-[64%] left-[42%]">
                <span className="w-4 h-4 bg-white rounded-full block animate-ping"></span>
                <span className="w-4 h-4 bg-white rounded-full block absolute top-0"></span>
              </div>

              {/* points */}
              <div className="absolute top-[50%] left-[48%] w-2 h-2 bg-white/80 rounded-full"></div>
              <div className="absolute top-[55%] left-[70%] w-2 h-2 bg-white/80 rounded-full"></div>
              <div className="absolute top-[68%] left-[50%] w-2 h-2 bg-white/80 rounded-full"></div>

              <div className="absolute top-[60%] left-[44%] text-xs text-white/80">
                Kochi Hub
              </div>
            </div>
          </motion.div>

          {/* RIGHT STACK */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >

            {/* video */}
            <div className="rounded-2xl overflow-hidden border border-white/10">
              <video
                src="/videos/TECHNOWIN.mp4"
                autoPlay
                muted
                loop
                className="w-full h-[200px] object-cover"
              />
            </div>

            {/* text */}
            <div>
              <p className="text-gray-400 leading-relaxed">
                Our strategically placed network ensures faster execution,
                reliable service, and consistent product quality across all
                major regions in South India.
              </p>
            </div>

            {/* regions list */}
            <div className="space-y-2 text-sm text-white/80">
              <p>Kerala</p>
              <p>Tamil Nadu</p>
              <p>Karnataka</p>
              <p>Coimbatore</p>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ServiceCoverage;




import React from "react";
import { motion } from "framer-motion";

const ServiceCoverage = () => {
    return (
        <section className="w-full py-28 bg-white relative overflow-hidden">

            {/* subtle background */}
            <div className="absolute top-0 right-0 w-[50vw] h-full bg-gray-50 rounded-l-[100px] z-0 hidden lg:block"></div>

            <div className="max-w-[1300px] mx-auto px-6 md:px-10 relative z-10">

                {/* TOP HEADING */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="flex justify-center items-center gap-4 mb-4">
                        <div className="w-12 h-[1px] bg-primary"></div>
                        <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">
                            Service Coverage
                        </span>
                        <div className="w-12 h-[1px] bg-primary"></div>
                    </div>

                    <h2 className="text-5xl font-extrabold text-[#050505] leading-tight">
                        South India's{" "}
                        <span className="text-gray-400 italic">
                            Trusted Network.
                        </span>
                    </h2>

                    <p className="text-gray-600 max-w-xl mx-auto mt-4 font-light">
                        Manufacturing, supply, and installation of premium uPVC
                        windows and doors across South India.
                    </p>
                </motion.div>

                {/* MAP + VIDEO */}
                <div className="grid md:grid-cols-2 gap-10 items-center">

                    {/* MAP */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full h-[380px] md:h-[420px] bg-white rounded-sm ]  flex items-center justify-center"
                    >
                        <img
                            src="/mapTB2.PNG"
                            alt="South India Map"
                            className="w-full h-full object-contain p-6"
                        />

                        {/* KOCHI */}
                        <div className="absolute top-[64%] left-[42%]">
                            <span className="w-4 h-4 bg-primary rounded-full block animate-ping"></span>
                            <span className="w-4 h-4 bg-primary rounded-full block absolute top-0"></span>
                        </div>

                       

                        {/* LABEL */}
                        <div className="absolute top-[60%] left-[44%] bg-white px-3 py-1 rounded-lg shadow text-sm border">
                            Kochi Hub
                        </div>
                    </motion.div>

                    {/* VIDEO */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full h-[380px] md:h-[420px] rounded-sm overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)]"
                    >
                        <video
                            src="/videos/TECHNOWIN.mp4"
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-cover"
                        />
                    </motion.div>

                </div>

                {/* BOTTOM STAT (OPTIONAL) */}
                <div className="flex justify-center mt-16">
                    <div className="inline-flex items-center gap-4 px-8 py-5 bg-white shadow-xl rounded-2xl border border-gray-100">
                        <span className="text-4xl font-extrabold text-[#050505]">
                            16+
                        </span>
                        <p className="text-gray-500 text-sm font-medium">
                            Branches Across South India
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ServiceCoverage;