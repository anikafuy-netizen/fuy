import { motion } from "framer-motion";
import { Shield, Zap, Upload, Wifi, Headphones, CheckCircle2 } from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Simetris 1:1",
    description: "Kecepatan upload dan download sama cepat tanpa pembatasan."
  },
  {
    icon: Wifi,
    title: "Unlimited Kuota",
    description: "Internet tanpa batas, tanpa FUP selamanya."
  },
  {
    icon: Shield,
    title: "Full Fiber Optic",
    description: "Teknologi serat optik terdepan dengan stabilitas maksimal."
  },
  {
    icon: Zap,
    title: "Gratis Instalasi",
    description: "Pemasangan tanpa biaya tambahan untuk pelanggan baru."
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    description: "Tim support profesional siap membantu kapan saja."
  },
  {
    icon: CheckCircle2,
    title: "Harga Flat",
    description: "Harga tetap 24 bulan, sudah termasuk PPN."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-[#0a0a0c]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            WiFi Terbaik Kebumen
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Menghadirkan standar internet premium untuk seluruh <span className="text-white font-medium">warga Kebumen</span> dengan teknologi fiber optic tercanggih.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all group"
            >
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
