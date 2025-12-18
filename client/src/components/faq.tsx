import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Berapa lama proses instalasi?",
    answer: "Proses instalasi biasanya memakan waktu 1-2 hari kerja setelah verifikasi data. Teknisi kami akan menghubungi Anda untuk menjadwalkan waktu yang tepat."
  },
  {
    question: "Apakah ada biaya tambahan?",
    answer: "Tidak ada biaya tersembunyi. Harga sudah termasuk PPN dan flat selama 24 bulan. Instalasi juga gratis untuk pelanggan baru."
  },
  {
    question: "Berapa kecepatan internet yang saya dapatkan?",
    answer: "Kecepatan tergantung paket yang Anda pilih, mulai dari 200 Mbps hingga 1 Gbps. Semua paket menjamin kecepatan 1:1 (upload = download)."
  },
  {
    question: "Apa jika internet putus/bermasalah?",
    answer: "Hubungi tim support kami melalui WhatsApp atau telepon. Support kami siap 24/7 untuk membantu dan troubleshoot masalah Anda."
  },
  {
    question: "Apakah bisa upgrade paket di tengah kontrak?",
    answer: "Tentu bisa! Anda dapat upgrade paket kapan saja dengan menghubungi Account Executive kami. Selisih harga akan dihitung proporsional."
  },
  {
    question: "Daerah mana saja yang terjangkau?",
    answer: "MyRepublic telah menjangkau lebih dari 50 area di seluruh Indonesia termasuk Kebumen. Cek ketersediaan dengan chat WhatsApp kami."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 container mx-auto px-4">
      <div className="text-center mb-12">
        <p className="text-primary font-bold text-sm mb-2">PERTANYAAN UMUM</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Temukan jawaban atas pertanyaan umum tentang layanan MyRepublic Kebumen.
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
                className={`h-5 w-5 text-primary transition-transform ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>
            {openIndex === index && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="px-4 pb-4 text-muted-foreground border-t border-border/50"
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
