"use client";

import { useState } from "react";

const faqItems = [
  {
    id: "faq-1",
    question: "Bagaimana cara buka rekening BNI secara online?",
    answer:
      "Anda bisa membuka rekening BNI secara online melalui aplikasi BNI Mobile Banking atau website bni.co.id. Cukup siapkan KTP, NPWP (opsional), dan foto selfie. Proses pendaftaran hanya memakan waktu sekitar 5-10 menit dan rekening langsung aktif setelah verifikasi berhasil.",
  },
  {
    id: "faq-2",
    question: "Apakah ada biaya administrasi bulanan?",
    answer:
      "Ya, terdapat biaya administrasi bulanan tergantung jenis tabungan. Untuk BNI Taplus Muda, biaya admin mulai dari Rp 5.000 per bulan. Biaya ini bisa dibebaskan jika saldo rata-rata memenuhi syarat tertentu.",
  },
  {
    id: "faq-3",
    question: "Apa saja jenis tabungan yang tersedia untuk mahasiswa?",
    answer:
      "BNI menyediakan BNI Taplus Muda dengan setoran awal Rp 100.000 dan biaya admin terjangkau, BNI Tapenas untuk perencanaan jangka panjang, serta BNI SimPel (Simpanan Pelajar) dengan fitur e-banking lengkap.",
  },
  {
    id: "faq-4",
    question: "Bagaimana cara mengaktifkan BNI Mobile Banking?",
    answer:
      "Unduh aplikasi dari Google Play Store atau App Store. Pilih 'Aktivasi', masukkan nomor kartu debit dan nomor ponsel terdaftar. Verifikasi dengan kode OTP via SMS, lalu buat password transaksi dan PIN login. Proses selesai kurang dari 5 menit.",
  },
  {
    id: "faq-5",
    question: "Apakah transaksi di BNI Mobile Banking aman?",
    answer:
      "Sangat aman. Dilengkapi enkripsi SSL 256-bit, autentikasi 2FA melalui OTP, fitur biometrik (sidik jari dan face recognition), serta sistem deteksi fraud real-time untuk melindungi rekening Anda.",
  },
  {
    id: "faq-6",
    question: "Bagaimana cara menghubungi customer service BNI?",
    answer:
      "Hubungi BNI Call di 1500046 (24/7), email bnicall@bni.co.id, live chat di bni.co.id, atau via media sosial resmi: Twitter @BNI, Instagram @baborni, dan Facebook Bank BNI.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-32 bg-gray-50/50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-5">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-bni-orange to-bni-orange-light bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Temukan jawaban untuk pertanyaan yang sering diajukan seputar layanan BNI.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, index) => (
            <div
              key={item.id}
              id={item.id}
              className={`rounded-2xl border transition-all duration-300 ${
                openIndex === index
                  ? "border-bni-teal/20 bg-white shadow-lg shadow-bni-teal/5"
                  : "border-gray-100 bg-white hover:border-gray-200 hover:shadow-md"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
                aria-expanded={openIndex === index}
              >
                <span className={`text-base font-semibold pr-4 transition-colors duration-200 ${openIndex === index ? "text-bni-teal" : "text-gray-800"}`}>
                  {item.question}
                </span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${openIndex === index ? "bg-bni-teal text-white rotate-180" : "bg-gray-100 text-gray-500"}`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="px-6 pb-5">
                  <div className="w-full h-0.5 bg-gradient-to-r from-bni-orange to-bni-orange-light rounded-full mb-4" />
                  <p className="text-gray-500 leading-relaxed text-sm">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
