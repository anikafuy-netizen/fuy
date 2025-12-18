import { motion, AnimatePresence } from "framer-motion";
import { Zap, Gift, TrendingUp, ChevronDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const offers = [
  {
    icon: Zap,
    title: "Free Upgrade Speed 6 Bulan",
    shortDescription: "Upgrade gratis ke kecepatan lebih tinggi untuk 6 bulan pertama.",
    fullDescription: "Upgrade kecepatan gratis selama 6 bulan pertama setelah instalasi aktif. Setelah periode promo berakhir, kecepatan kembali ke paket awal. Ini adalah kesempatan bagus untuk mencoba kecepatan yang lebih tinggi.",
    color: "from-yellow-400 to-orange-400",
    colorBg: "from-yellow-500/10 to-orange-500/10",
    colorBorder: "border-yellow-500/30"
  },
  {
    icon: Gift,
    title: "Gratis Instalasi",
    shortDescription: "Pemasangan teknisi profesional tanpa biaya tambahan untuk Anda.",
    fullDescription: "Bebas biaya pemasangan untuk area yang memenuhi syarat teknis. Instalasi dilakukan oleh teknisi resmi MyRepublic dengan standar profesional. Ketersediaan tergantung lokasi, pastikan dengan Account Executive terlebih dahulu.",
    color: "from-pink-400 to-rose-400",
    colorBg: "from-pink-500/10 to-rose-500/10",
    colorBorder: "border-pink-500/30"
  },
  {
    icon: TrendingUp,
    title: "Harga Flat 24 Bulan",
    shortDescription: "Harga tetap stabil selama 24 bulan, tidak ada kenaikan tarif.",
    fullDescription: "Harga bulanan tetap selama 24 bulan masa kontrak. Tidak ada kenaikan tarif selama periode tersebut. Ini memberikan kepastian biaya untuk perencanaan keuangan Anda.",
    color: "from-purple-400 to-indigo-400",
    colorBg: "from-purple-500/10 to-indigo-500/10",
    colorBorder: "border-purple-500/30"
  }
];

export function LatestOffers() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleWhatsApp = () => {
    window.open("https://wa.me/6283128613838?text=Halo%2C%20saya%20ingin%20tanya%20lebih%20lanjut%20tentang%20promo%20MyRepublic", "_blank");
  };

  return (
    <section className="py-16 container mx-auto px-4">
      <div className="text-center mb-12">
        <p className="text-primary font-bold text-sm mb-2">PENAWARAN TERBARU</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Promo Spesial Kebumen
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {offers.map((offer, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`relative overflow-hidden rounded-xl border transition-all group ${openIndex === index ? offer.colorBorder + " border-opacity-100" : "border-border/50 hover:border-primary/30"}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
            
            {/* Main card content */}
            <div className="p-6 md:p-8 relative z-10">
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${offer.color} text-white mb-4`}>
                <offer.icon className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">{offer.title}</h3>
              <p className="text-muted-foreground text-sm mb-6">{offer.shortDescription}</p>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full hover:bg-primary/5 transition-all flex items-center justify-between"
              >
                <span>Info Lebih Lanjut</span>
                <ChevronDown 
                  className={`h-4 w-4 transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                />
              </Button>
            </div>

            {/* Expanded accordion content */}
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`border-t bg-gradient-to-br ${offer.colorBg}`}
                >
                  <div className="p-6 md:p-8">
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {offer.fullDescription}
                    </p>
                    <Button 
                      onClick={handleWhatsApp}
                      size="sm"
                      className="w-full bg-primary hover:bg-primary/90 text-white font-semibold transition-all flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Tanya via WhatsApp
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-10 p-4 rounded-lg bg-primary/5 border border-primary/20 text-center"
      >
        <p className="text-sm text-muted-foreground">
          💡 <span className="font-semibold text-foreground">Tips:</span> Klik "Info Lebih Lanjut" untuk melihat detail lengkap setiap promo dan syarat & ketentuan.
        </p>
      </motion.div>
    </section>
  );
}
