"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-bni-teal/5 pt-20"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-bni-orange/5 blur-3xl animate-pulse-soft" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-bni-teal/5 blur-3xl animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/4 right-1/4 w-2 h-2 rounded-full bg-bni-orange/30 animate-float" />
        <div className="absolute top-1/3 left-1/4 w-3 h-3 rounded-full bg-bni-teal/20 animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 rounded-full bg-bni-orange/20 animate-float" style={{ animationDelay: "4s" }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-bni-teal/10 px-4 py-2 text-sm font-medium text-bni-teal">
              #1 Bank Digital Indonesia
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-gray-900">
              Buka Rekening BNI{" "}
              <span className="bg-gradient-to-r from-bni-orange to-bni-orange-light bg-clip-text text-transparent">
                Langsung
              </span>{" "}
              dari Smartphone
            </h1>

            <p className="text-lg sm:text-xl text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Nikmati kemudahan membuka tabungan BNI kapan saja, di mana saja.
              Didukung jaringan luas di Indonesia dengan keamanan bertaraf internasional.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="https://www.bni.co.id"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-cta-primary"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-bni-orange to-bni-orange-light px-8 py-4 text-base font-bold text-white shadow-xl shadow-bni-orange/25 transition-all duration-300 hover:shadow-2xl hover:shadow-bni-orange/30 hover:scale-105 active:scale-95"
              >
                Buka Tabungan Sekarang
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#fitur"
                id="hero-cta-secondary"
                className="inline-flex items-center gap-2 rounded-full border-2 border-gray-200 px-6 py-3.5 text-sm font-semibold text-gray-600 transition-all duration-300 hover:border-bni-teal hover:text-bni-teal hover:bg-bni-teal/5"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Pelajari Fitur
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-8 justify-center lg:justify-start pt-4">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-bold text-bni-teal">17K+</span>
                <span className="text-xs text-gray-400">ATM Tersedia</span>
              </div>
              <div className="w-px h-10 bg-gray-200"></div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-bold text-bni-teal">20Jt+</span>
                <span className="text-xs text-gray-400">Nasabah Aktif</span>
              </div>
              <div className="w-px h-10 bg-gray-200"></div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-bold text-bni-teal">24/7</span>
                <span className="text-xs text-gray-400">Layanan Online</span>
              </div>
            </div>
          </div>

          {/* Right: Visual / Phone Mockup */}
          <div className="relative flex items-center justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative w-full max-w-md">
              {/* Phone frame */}
              <div className="relative mx-auto w-64 sm:w-72 animate-float">
                <div className="rounded-[2.5rem] bg-gradient-to-b from-gray-800 to-gray-900 p-3 shadow-2xl border-4 border-gray-700/50">
                  <div className="rounded-[2rem] bg-white overflow-hidden relative">
                    <Image
                      src="/tampilan-wondr.jpg"
                      alt="Wondr by BNI App Interface"
                      width={288}
                      height={624}
                      className="w-full h-auto object-cover"
                      priority
                    />
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -left-8 top-1/4 bg-white rounded-2xl shadow-xl shadow-black/5 p-4 animate-float hidden sm:block" style={{ animationDelay: "1s" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800">Aman & Terpercaya</p>
                      <p className="text-[10px] text-gray-400">Enkripsi 256-bit</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-4 bottom-1/3 bg-white rounded-2xl shadow-xl shadow-black/5 p-4 animate-float hidden sm:block" style={{ animationDelay: "2.5s" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-bni-orange/10 flex items-center justify-center">
                      <svg className="w-5 h-5 text-bni-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800">Instan & Cepat</p>
                      <p className="text-[10px] text-gray-400">Aktivasi &lt; 5 menit</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
