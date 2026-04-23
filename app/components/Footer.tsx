import Image from "next/image";

export default function Footer() {
  return (
    <footer id="kontak" className="bg-gray-900 text-white">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="relative rounded-3xl bg-gradient-to-r from-bni-teal to-bni-teal-light p-8 md:p-12 overflow-hidden shadow-xl">
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    Siap Memulai Perjalanan Finansialmu?
                  </h3>
                  <p className="text-white/70 text-sm md:text-base">
                    Buka rekening BNI sekarang dan nikmati kemudahan layanan perbankan digital.
                  </p>
                </div>
              </div>
              <a
                href="https://www.bni.co.id"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-cta"
                className="flex-shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-bni-teal shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95"
              >
                Daftar Sekarang
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-8">
              <Image
                src="/bni-logo.png"
                alt="Bank BNI Logo"
                width={240}
                height={80}
                style={{ width: "auto", height: "80px" }}
                className="object-contain brightness-0 invert"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              PT Bank Negara Indonesia (Persero) Tbk. Bank BUMN terpercaya sejak 1946 yang melayani kebutuhan perbankan masyarakat Indonesia.
            </p>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Layanan</h4>
            <ul className="space-y-3">
              {["Tabungan", "Deposito", "Kredit", "BNI Mobile Banking", "Internet Banking"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-bni-orange transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Bantuan */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Bantuan</h4>
            <ul className="space-y-3">
              {["Pusat Bantuan", "Syarat & Ketentuan", "Kebijakan Privasi", "Keamanan", "Lokasi Cabang"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-bni-orange transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-bni-orange flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <div>
                  <p className="text-sm text-gray-400">BNI Call (24 Jam)</p>
                  <p className="text-sm font-semibold text-white">1500046</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-bni-orange flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="text-sm font-semibold text-white">bnicall@bni.co.id</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2025 PT Bank Negara Indonesia (Persero) Tbk. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Terdaftar dan diawasi oleh Otoritas Jasa Keuangan (OJK). Dijamin oleh LPS.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
