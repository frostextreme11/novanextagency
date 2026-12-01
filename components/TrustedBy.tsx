"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const companies = [
    { name: "TechFlow", icon: "api" },
    { name: "StackSys", icon: "layers" },
    { name: "Cloudify", icon: "cloud_circle" },
    { name: "VoltEdge", icon: "bolt" },
];

const highlights = [
    { value: "3–7 Hari", label: "Estimasi Web Siap Tayang", gradient: "from-primary to-purple-400" },
    { value: "100%", label: "Mobile & SEO Friendly", gradient: "from-purple-400 to-pink-400" },
    { value: "Gratis", label: "Domain, Hosting & SSL Thn 1", gradient: "from-pink-400 to-orange-400" },
    { value: "Direct WA", label: "Diskusi Langsung Tim Teknis", gradient: "from-orange-400 to-yellow-400" },
];

export default function TrustedBy() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

    return (
        <section
            ref={sectionRef}
            className="py-12 border-y border-white/5 bg-black/40 relative overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16"
                >
                    <div className="w-full md:w-1/2 text-center md:text-left">
                        <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">
                            Dibangun untuk Kebutuhan Bisnis Nyata
                        </h3>
                        <p className="text-sm text-slate-400">
                            Dari UMKM yang baru go-digital hingga sistem operasional perusahaan — proses jelas, hasil siap pakai.
                        </p>
                    </div>
                    <div className="w-full md:w-1/2">
                        <div className="flex flex-wrap justify-center md:justify-end gap-6 sm:gap-8 opacity-75">
                            {companies.map((company, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-300"
                                >
                                    <span className="material-icons text-primary-glow text-lg">{company.icon}</span>
                                    {company.name}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Highlights Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
                    {highlights.map((stat, i) => (
                        <div
                            key={i}
                            className="glass-panel p-6 rounded-2xl text-center hover:bg-white/5 transition-colors"
                        >
                            <h4 className={`text-2xl sm:text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r ${stat.gradient}`}>
                                {stat.value}
                            </h4>
                            <p className="text-xs text-slate-400 uppercase tracking-widest mt-2">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
