import React from "react";
import { motion } from "framer-motion";

const ServiceCoverage = () => {
    return (
        <section className="w-full py-24 bg-white relative overflow-hidden">

            {/* subtle background like reviews */}
            <div className="absolute top-0 right-0 w-[50vw] h-full bg-gray-50 rounded-l-[100px] z-0 hidden lg:block"></div>

            <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center relative z-10">

                {/* LEFT SIDE - VIDEO */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full h-[350px] md:h-[450px] rounded-sm overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)]"
                >
                    <video
                        src="/videos/TECHNOWIN.mp4"
                        autoPlay
                        muted
                        loop
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                {/* RIGHT SIDE */}
                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-white rounded-3xl p-10 relative overflow-hidden border border-gray-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]"
                >

                    {/* inner soft layer */}
                    <div className="absolute top-0 right-0 w-[60%] h-full bg-gray-50 rounded-l-[80px] z-0"></div>

                    <div className="relative z-10">

                        {/* heading */}
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-[1px] bg-primary"></div>
                            <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">
                                Service Coverage
                            </span>
                        </div>

                        <h2 className="text-5xl font-extrabold text-[#050505] leading-tight mb-4">
                            South India's <br />
                            <span className="text-gray-400 italic">
                                Trusted Network.
                            </span>
                        </h2>

                        <p className="text-gray-600 max-w-md mb-8 font-light">
                            Manufacturing, supply, and installation of premium uPVC windows
                            and doors across Kerala, Tamil Nadu, Karnataka, and Coimbatore.
                        </p>

                        {/* MAP */}
                        <div className="relative w-full h-[360px] mb-8">

                            <img
                                src="/mapTB2.PNG"
                                alt="South India Map"
                                className="w-full h-full object-contain"
                            />

                            {/* KOCHI (main hub) */}
                            <div className="absolute top-[64%] left-[42%]">
                                <span className="w-4 h-4 bg-primary rounded-full block animate-ping"></span>
                                <span className="w-4 h-4 bg-primary rounded-full block absolute top-0"></span>
                            </div>

                            {/* BANGALORE */}
                            <div className="absolute top-[50%] left-[48%]">
                                <span className="w-3 h-3 bg-[#050505] rounded-full"></span>
                            </div>

                            {/* CHENNAI */}
                            <div className="absolute top-[55%] left-[70%]">
                                <span className="w-3 h-3 bg-[#050505] rounded-full"></span>
                            </div>

                            {/* COIMBATORE */}
                            <div className="absolute top-[68%] left-[50%]">
                                <span className="w-3 h-3 bg-[#050505] rounded-full"></span>
                            </div>

                            {/* LABEL */}
                            <div className="absolute top-[60%] left-[44%] bg-white px-3 py-1 rounded-lg shadow border border-gray-100 text-sm">
                                Kochi Hub
                            </div>

                        </div>

                        {/* STATS */}
                        <div className="inline-flex items-center gap-4 p-6 bg-white shadow-xl rounded-2xl border border-gray-100">
                            <span className="text-4xl font-extrabold text-[#050505]">
                                16+
                            </span>
                            <div>
                                <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">
                                    Branches Across South India
                                </p>
                            </div>
                        </div>

                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default ServiceCoverage;