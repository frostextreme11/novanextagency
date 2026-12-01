"use client";

import Link from "next/link";

// ponytail: removed mousemove state, full-screen radial-gradient repaint, blur-[120px] blobs, and LCP-blocking initial opacity:0 animations
export default function Hero() {
    return (
        <section className="relative min-h-[100svh] flex items-center justify-center pt-32 pb-20 overflow-hidden bg-[#030308] selection:bg-purple-500/30">
            {/* Static Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            {/* Static Ambient Radial Glow (zero GPU blur cost) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(99,102,241,0.16),transparent_45%),radial-gradient(circle_at_80%_75%,rgba(168,85,247,0.14),transparent_45%)]"
            />

            {/* Floating UI Cards (Desktop Only, solid surface instead of backdrop-blur-xl) */}
            <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-[28%] xl:top-[24%] left-[5%] xl:left-[10%] w-60 rounded-2xl p-5 border border-white/10 bg-[#0d0d1c]/90 shadow-2xl animate-float will-change-transform">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-green-400 to-emerald-600 flex items-center justify-center">
                            <span className="material-icons text-white text-base">done</span>
                        </div>
                        <div>
                            <div className="text-white/80 text-sm font-semibold tracking-wide">Lighthouse</div>
                            <div className="text-emerald-400 text-lg font-mono font-bold">100/100</div>
                        </div>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="w-full h-full bg-emerald-400" />
                    </div>
                </div>

                <div
                    className="absolute top-[38%] xl:top-[34%] right-[5%] xl:right-[10%] w-68 rounded-2xl p-5 border border-white/10 bg-[#0d0d1c]/90 shadow-2xl animate-float will-change-transform"
                    style={{ animationDelay: "1.2s" }}
                >
                    <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-green-500/80" />
                        </div>
                        <div className="text-xs text-white/40 font-mono tracking-wider">app.tsx</div>
                    </div>
                    <div className="space-y-3">
                        <div className="h-2 w-3/4 bg-indigo-500/50 rounded-full" />
                        <div className="h-2 w-1/2 bg-purple-500/50 rounded-full" />
                        <div className="h-2 w-full bg-white/10 rounded-full" />
                        <div className="h-2 w-5/6 bg-white/10 rounded-full" />
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center justify-center">
                <div className="text-center max-w-5xl mx-auto w-full flex flex-col items-center mt-[-5vh] sm:mt-0">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-3 px-5 py-2 sm:px-6 sm:py-2.5 rounded-full border border-white/10 bg-white/5 mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                        </span>
                        <span className="text-xs sm:text-sm font-display font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500 tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                            Jasa Website &amp; Aplikasi Bisnis
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black text-white leading-[1.08] tracking-tight mb-8 w-full relative z-10 flex flex-col items-center">
                        <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white/95 to-white/70 pb-1">
                            Website &amp; Aplikasi Bisnis
                        </span>
                        <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 pb-2">
                            Siap Pakai, Harga Transparan.
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed px-4">
                        <strong className="text-white font-medium">NovaNext</strong> membantu UMKM hingga perusahaan membangun{" "}
                        <span className="text-indigo-300 font-medium">website company profile, toko online, sistem kasir (POS), dan aplikasi mobile</span>{" "}
                        — cepat diakses, rapi di semua layar, dan siap dipakai jualan.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full items-center relative z-20">
                        <Link
                            href="#pricing"
                            className="group relative w-full sm:w-auto flex justify-center"
                        >
                            <div className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-2xl leading-none flex items-center justify-center gap-3 border border-white/15 transition-colors duration-200 shadow-lg shadow-indigo-500/20">
                                <span className="font-display font-bold text-white text-base sm:text-lg tracking-wide">
                                    Lihat Paket Harga
                                </span>
                                <span className="material-icons text-white transform group-hover:translate-x-1 transition-transform duration-200">
                                    arrow_forward
                                </span>
                            </div>
                        </Link>

                        <Link
                            href="/showcase"
                            className="group relative w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 rounded-2xl text-white font-display font-semibold transition-colors duration-200 flex items-center justify-center gap-3 bg-white/[0.04] hover:bg-white/[0.09] border border-white/10"
                        >
                            <span className="text-base sm:text-lg tracking-wide text-slate-200 group-hover:text-white transition-colors">
                                Lihat Contoh Proyek
                            </span>
                            <span className="material-icons text-slate-400 group-hover:text-white transition-colors">
                                view_carousel
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
