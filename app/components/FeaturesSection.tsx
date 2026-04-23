"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Smartphone, Globe, Headphones } from "lucide-react";

const features = [
  {
    id: "feature-security",
    icon: ShieldCheck,
    title: "Keamanan Berlapis",
    description:
      "Dilindungi teknologi enkripsi SSL 256-bit, Two-Factor Authentication (2FA), dan sistem fraud detection real-time. Dana Anda dijamin aman oleh LPS hingga Rp 2 miliar.",
    bgAccent: "bg-emerald-50",
    textAccent: "text-emerald-600",
  },
  {
    id: "feature-mobile",
    icon: Smartphone,
    title: "BNI Mobile Banking",
    description:
      "Akses seluruh layanan perbankan langsung dari smartphone. Transfer, pembayaran tagihan, pembelian pulsa, hingga investasi — semua dalam satu aplikasi yang mudah digunakan.",
    bgAccent: "bg-orange-50",
    textAccent: "text-bni-orange",
  },
  {
    id: "feature-network",
    icon: Globe,
    title: "Jaringan Terluas",
    description:
      "Lebih dari 17.000 ATM dan 2.700 kantor cabang tersebar di seluruh Indonesia. Didukung jaringan ATM Bersama, PRIMA, dan Cirrus untuk kemudahan transaksi di mana saja.",
    bgAccent: "bg-teal-50",
    textAccent: "text-bni-teal",
  },
  {
    id: "feature-support",
    icon: Headphones,
    title: "Layanan 24/7",
    description:
      "Hubungi BNI Call di 1500046 kapan saja, 24 jam sehari, 7 hari seminggu. Tersedia juga layanan chat melalui website resmi bni.co.id dan media sosial resmi BNI.",
    bgAccent: "bg-violet-50",
    textAccent: "text-violet-600",
  },
];

export default function FeaturesSection() {
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.15 }
    );

    const cards = sectionRef.current?.querySelectorAll("[data-feature-card]");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="fitur" className="relative py-24 md:py-32 bg-white" ref={sectionRef}>
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center rounded-full bg-bni-orange/10 px-4 py-1.5 text-sm font-medium text-bni-orange mb-6">
            Layanan Unggulan
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-5">
            Kenapa Pilih{" "}
            <span className="bg-gradient-to-r from-bni-teal to-bni-teal-light bg-clip-text text-transparent">
              BNI?
            </span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Bank BNI menyediakan layanan perbankan terlengkap dengan teknologi modern
            untuk memenuhi kebutuhan finansial generasi digital.
          </p>
        </div>

        {/* Feature cards */}
        <div id="layanan" className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.id}
                id={feature.id}
                data-feature-card
                className={`group relative rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 ${
                  visibleCards.has(feature.id) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-5">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl ${feature.bgAccent} ${feature.textAccent} flex items-center justify-center transition-transform duration-300`}>
                    <IconComponent className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-500 leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
