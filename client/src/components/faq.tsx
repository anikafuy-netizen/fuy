import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Apakah semua wilayah Kebumen sudah tercover?",
    answer: "Belum semua area terjangkau. Setiap lokasi memiliki status ketersediaan yang berbeda. Silakan hubungi Account Executive MyRepublic Kebumen untuk pengecekan sesuai alamat spesifik Anda. Tim kami akan melakukan verifikasi langsung ke sistem."
  },
  {
    question: "Berapa lama proses instalasi setelah area dikonfirmasi?",
    answer: "Proses instalasi biasanya memakan waktu 1-2 hari kerja setelah verifikasi data dan pembayaran. Teknisi profesional kami akan menghubungi Anda untuk menjadwalkan waktu yang tepat."
  },
  {
    question: "Apakah ada biaya tersembunyi?",
    answer: "Tidak ada biaya tersembunyi. Harga sudah termasuk PPN dan flat selama 24 bulan. Instalasi juga gratis untuk pelanggan baru. Semua biaya sudah dijelaskan di awal."
  },
  {
    question: "Bagaimana jika internet bermasalah?",
    answer: "Hubungi tim support kami melalui WhatsApp atau telepon. Support kami siap 24/7 untuk membantu troubleshoot masalah Anda dengan cepat dan profesional."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-[#fafafc] border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <p className="text-primary font-black tracking-[0.3em] text-xs mb-5 uppercase">Common Inquiries</p>
          <h2 className="text-5xl md:text-6xl font-black text-[#1a1a1a] mb-8 tracking-tighter">
            FAQ MyRepublic Kebumen
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-xl leading-relaxed font-light">
            Informasi lengkap seputar pemasangan <span className="text-primary font-bold">WiFi Kebumen</span> untuk kebutuhan Anda.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-8 flex items-center justify-between text-left font-black text-xl text-[#1a1a1a] group"
              >
                <span>{faq.question}</span>
                <div className={`h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center transition-all duration-500 ${openIndex === index ? "bg-primary rotate-180" : "group-hover:bg-primary/5"}`}>
                  <ChevronDown className={`h-6 w-6 transition-colors duration-500 ${openIndex === index ? "text-white" : "text-primary"}`} />
                </div>
              </button>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-8 pb-8 text-gray-500 text-lg leading-relaxed font-light border-t border-gray-50 pt-6"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
