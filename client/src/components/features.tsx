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
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mengapa MyRepublic?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Layanan internet terpercaya dengan teknologi terdepan dan harga bersahabat.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-lg bg-card border border-border/50 hover:border-primary/20 transition-colors"
            >
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
