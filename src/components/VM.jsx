import React from "react";
import { motion } from "framer-motion";

const ServiceCoverage = () => {
    return (
        <section className="w-full py-32 bg-grey-500 text-white relative overflow-hidden">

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
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-[1px] bg-primary"></div>
                            <p className="text-primary font-bold tracking-[0.2em] uppercase text-sm">
                                Service Coverage
                            </p>
                        </div>

                        <h2 className="text-5xl md:text-6xl text-[#050505] font-extrabold leading-tight">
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
                        className="lg:col-span-3 relative order-2 lg:order-1"
                    >
                        <div className="relative rounded-3xl overflow-hidden bg-white/5 border border-white/10">
                            <img
                                src="/mapTB2.PNG"
                                alt="Map"
                                className="w-full h-[420px] object-contain opacity-90"
                            />

                            {/* KOCHI HUB (Green → moved left & down) */}
                            <div className="absolute top-[68%] left-[41%]">
                                <span className="w-2 h-2 bg-blue-500 rounded-full block animate-ping"></span>
                                <span className="w-2 h-2 bg-blue-500 rounded-full block absolute top-0"></span>
                            </div>
                            <div className="absolute top-[64%] left-[40%] text-xs text-[#050505]">
                                Kochi Hub
                            </div>

                            {/* COIMBATORE HUB (Blue → unchanged) */}
                            <div className="absolute top-[72%] left-[52%]">
                                <span className="w-2 h-2 bg-blue-500 rounded-full block animate-ping"></span>
                                <span className="w-2 h-2 bg-blue-500 rounded-full block absolute top-0"></span>
                            </div>
                            <div className="absolute top-[68%] left-[54%] text-xs text-[#050505]">
                                Coimbatore Hub
                            </div>

                            {/* ANDHRA HUB (Grey → moved slightly left) */}
                            <div className="absolute top-[45%] left-[57%]">
                                <span className="w-2 h-2 bg-blue-500 rounded-full block animate-ping"></span>
                                <span className="w-2 h-2 bg-blue-500 rounded-full block absolute top-0"></span>
                            </div>
                            <div className="absolute top-[41%] left-[59%] text-xs text-[#050505]">
                                Andhra Hub
                            </div>

                            {/* MYSORE HUB (Red → moved up & slightly right) */}
                            <div className="absolute top-[52%] left-[42%]">
                                <span className="w-2 h-2 bg-blue-500 rounded-full block animate-ping"></span>
                                <span className="w-2 h-2 bg-blue-500 rounded-full block absolute top-0"></span>
                            </div>
                            <div className="absolute top-[48%] left-[44%] text-xs text-[#050505]">
                                Mysore Hub
                            </div>

                            {/* TELANGANA HUB (Orange → moved up & right) */}
                            <div className="absolute top-[24%] left-[52%]">
                                <span className="w-2 h-2 bg-blue-500 rounded-full block animate-ping"></span>
                                <span className="w-2 h-2 bg-blue-500 rounded-full block absolute top-0"></span>
                            </div>
                            <div className="absolute top-[20%] left-[54%] text-xs text-[#050505]">
                                Telangana Hub
                            </div>

                        </div>
                    </motion.div>

                    {/* RIGHT STACK */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-2 flex flex-col gap-8 order-1 lg:order-2"
                    >

                        {/* video */}
                        <div className="rounded-2xl overflow-hidden border border-white/10">
                            <video
                                src="/videos/TECHNOWIN.mp4"
                                autoPlay
                                muted
                                loop
                                className="w-full h-[250px] object-cover"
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
                        <div className="flex flex-wrap gap-6 text-sm text-white/80">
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
