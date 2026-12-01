import type { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Tentang Kami - NovaNext IT Agency',
    description: 'Kenalan dengan tim NovaNext: developer dan desainer yang membantu UMKM hingga perusahaan membangun website dan aplikasi yang rapi, cepat, dan terukur.',
};

export default function AboutUs() {
    return (
        <main className="relative min-h-screen">
            <Navbar />

            <div className="pt-32 pb-20 px-4 md:px-6">
                <div className="max-w-7xl mx-auto space-y-16">

                    {/* Header Section */}
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl md:text-6xl font-display font-bold text-white">
                            Tentang <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">NovaNext</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
                            Tim developer dan desainer yang membantu bisnis membangun sistem digital yang rapi, cepat, dan terukur.
                        </p>
                    </div>

                    {/* Main Content Card */}
                    <div className="glass-panel border border-white/10 rounded-3xl p-6 md:p-12 overflow-hidden relative">
                        <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">

                            {/* Image Column */}
                            <div className="relative group">
                                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                                    <Image
                                        src="/our_team/OurTeam.jpeg"
                                        alt="Tim NovaNext"
                                        fill
                                        className="object-cover transform transition-transform duration-700 group-hover:scale-105"
                                        priority
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                                </div>
                            </div>

                            {/* Text Column */}
                            <div className="space-y-6 md:pl-4">
                                <h2 className="text-3xl font-display font-bold text-white leading-tight">
                                    Partner Teknis yang <br />
                                    <span className="text-primary">Mudah Diajak Diskusi</span>
                                </h2>

                                <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed font-body">
                                    <p>
                                        NovaNext hadir untuk membantu pemilik bisnis, UMKM, hingga perusahaan yang ingin punya website atau aplikasi tanpa harus pusing memikirkan urusan teknis. Mulai dari company profile, toko online, sistem kasir (POS), hingga aplikasi mobile custom — semua kami kerjakan dari nol sampai siap pakai.
                                    </p>
                                    <p>
                                        Kami percaya proyek IT yang bagus tidak harus rumit dan berbelit-belit. Di sini, Anda bisa berdiskusi langsung dengan tim yang mengerjakan proyek Anda. Setiap kebutuhan kami bahas secara terbuka: fitur apa yang benar-benar Anda perlukan sekarang, berapa estimasi waktunya, dan berapa biayanya — tanpa istilah teknis yang membingungkan.
                                    </p>
                                    <p>
                                        Bagi kami, pekerjaan tidak selesai saat website atau aplikasi resmi rilis. Kami memastikan sistem Anda berjalan stabil, mudah digunakan oleh tim Anda, dan siap dikembangkan kapan pun bisnis Anda bertumbuh.
                                    </p>
                                </div>

                                <div className="pt-4">
                                    <a
                                        href="https://wa.me/6281224621353?text=Halo%20NovaNext,%20saya%20mau%20diskusi%20proyek."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-primary/25 transform hover:-translate-y-1"
                                    >
                                        Diskusikan Proyek Anda
                                        <span className="material-icons text-sm">arrow_forward</span>
                                    </a>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
