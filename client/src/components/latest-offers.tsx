import { motion } from "framer-motion";
import { Zap, Gift, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const offers = [
  {
    icon: Zap,
    title: "Free Upgrade Speed 6 Bulan",
    description: "Upgrade gratis ke kecepatan lebih tinggi untuk 6 bulan pertama.",
    color: "from-yellow-400 to-orange-400"
  },
  {
    icon: Gift,
    title: "Gratis Instalasi",
    description: "Pemasangan teknisi profesional tanpa biaya tambahan untuk Anda.",
    color: "from-pink-400 to-rose-400"
  },
  {
    icon: TrendingUp,
    title: "Harga Flat 24 Bulan",
    description: "Harga tetap stabil selama 24 bulan, tidak ada kenaikan tarif.",
    color: "from-purple-400 to-indigo-400"
  }
];

export function LatestOffers() {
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
            className="relative overflow-hidden rounded-xl border border-border/50 hover:border-primary/30 transition-all group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
            <div className="p-8 relative z-10">
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${offer.color} text-white mb-4`}>
                <offer.icon className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">{offer.title}</h3>
              <p className="text-muted-foreground text-sm mb-6">{offer.description}</p>
              <Button 
                variant="outline" 
                size="sm"
                className="w-full hover:bg-primary/5"
                onClick={() => window.open('https://wa.me/6283128613838', '_blank')}
              >
                Info Lebih Lanjut
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
