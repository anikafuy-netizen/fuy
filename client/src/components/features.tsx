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
    <section className="py-32 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-primary font-black tracking-[0.3em] uppercase text-xs mb-5 block">World Class Standard</span>
          <h2 className="text-5xl md:text-7xl font-black text-[#1a1a1a] mb-8 tracking-tighter">
            WiFi Terbaik Kebumen
          </h2>
          <p className="text-gray-500 max-w-3xl mx-auto text-xl leading-relaxed font-light">
            Menghadirkan standar internet premium untuk seluruh <span className="text-[#1a1a1a] font-bold">warga Kebumen</span> dengan teknologi fiber optic tercanggih.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-10 rounded-[2.5rem] bg-[#f8f9ff] border border-transparent hover:border-primary/10 hover:bg-white hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 group"
            >
              <div className="h-16 w-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-black text-[#1a1a1a] mb-4">{feature.title}</h3>
              <p className="text-gray-500 text-lg leading-relaxed font-light">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
