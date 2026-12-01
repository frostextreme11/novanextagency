"use client";

const row1 = [
    "☕ Nays Coffee",
    "🍽️ Warung Nusantara",
    "🧕 Butik Hijab Salma",
    "👕 Konveksi Jaya",
    "🍔 Burger MasBudi",
    "🛒 Toko Kelontong Berkah",
    "🍰 Kue Rumahan Mba Sari",
    "🏥 Klinik Pratama Sehat",
    "🏫 Bimbel Cerdas",
    "🚗 Rental Mobil Lancar",
];

const row2 = [
    "☕ Kedai Kopi Senja",
    "🦀 Seafood Pak Kumis",
    "👗 Fashion UMKM",
    "💈 Barbershop Klasik",
    "🍗 Ayam Geprek Juara",
    "🔧 Bengkel Motor Maju",
    "🧁 Bakery & Pastry",
    "🐾 Pet Shop Sahabat",
    "📚 Kursus Privat",
    "🏠 Agen Properti Mandiri",
];

const row3 = [
    "☕ Coffee Shop Lokal",
    "🍜 Bakmi Ayam 88",
    "👜 Tas Kulit Garut",
    "👟 Cuci Sepatu Kilat",
    "🥤 Minuman Kekinian",
    "📦 Distributor Sembako",
    "💐 Florist Cantik",
    "💆 Salon & Spa",
    "💻 Jasa Konsultan",
    "🏨 Homestay Nyaman",
];

function ScrollRow({ items, reverse = false, speed = "24s" }: { items: string[]; reverse?: boolean; speed?: string }) {
    const doubled = [...items, ...items];
    return (
        <div className="relative flex overflow-x-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)]">
            <div
                className={`whitespace-nowrap flex gap-8 items-center px-4 will-change-transform ${reverse ? "animate-scroll-reverse" : "animate-scroll"}`}
                style={{ animationDuration: speed }}
            >
                {doubled.map((name, i) => (
                    <span
                        key={i}
                        className="text-sm sm:text-base font-semibold text-white/35 hover:text-white/75 transition-colors cursor-default select-none"
                    >
                        {name}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default function Partners() {
    return (
        <section id="portfolio" className="py-12 sm:py-16 border-y border-white/5 bg-black/40 overflow-hidden">
            <div className="mb-6 text-center px-4">
                <p className="text-xs sm:text-sm text-slate-400 uppercase tracking-widest">
                    Cocok untuk berbagai lini bisnis &amp; UMKM di Indonesia
                </p>
            </div>
            <div className="space-y-3">
                <ScrollRow items={row1} speed="24s" />
                <ScrollRow items={row2} speed="28s" reverse />
                <ScrollRow items={row3} speed="22s" />
            </div>
        </section>
    );
}
