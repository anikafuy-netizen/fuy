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
    <section className="py-24 bg-[#0a0a0c] border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-bold tracking-[0.2em] text-xs mb-4">COMMON INQUIRIES</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            FAQ MyRepublic Kebumen
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Informasi lengkap seputar pemasangan <span className="text-white font-medium">WiFi Kebumen</span> untuk kebutuhan Anda.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-left font-bold text-lg text-white group"
              >
                <span>{faq.question}</span>
                <div className={`h-8 w-8 rounded-full bg-white/5 flex items-center justify-center transition-all ${openIndex === index ? "bg-primary rotate-180" : "group-hover:bg-white/10"}`}>
                  <ChevronDown className={`h-5 w-5 transition-colors ${openIndex === index ? "text-white" : "text-primary"}`} />
                </div>
              </button>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4"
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
