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
    <section className="py-16 container mx-auto px-4">
      <div className="text-center mb-12">
        <p className="text-primary font-bold text-sm mb-2">PERTANYAAN UMUM</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          FAQ
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Jawaban atas pertanyaan yang sering diajukan tentang MyRepublic Kebumen.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            viewport={{ once: true }}
            className="border border-border/50 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left font-bold"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`h-5 w-5 text-primary transition-transform flex-shrink-0 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>
            {openIndex === index && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="px-4 pb-4 text-muted-foreground border-t border-border/50 text-sm"
              >
                {faq.answer}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
