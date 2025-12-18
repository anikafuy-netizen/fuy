import { motion } from "framer-motion";
import { Shield, Zap, Upload, CloudLightning, Wallet, Wifi } from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "1:1 Upload & Download",
    description: "Kecepatan simetris untuk upload dan download tanpa hambatan."
  },
  {
    icon: Zap,
    title: "Tanpa Batasan Kuota",
    description: "Nikmati internet unlimited tanpa FUP (Fair Usage Policy) selamanya."
  },
  {
    icon: Shield,
    title: "Tahan Cuaca Ekstrem",
    description: "Jaringan 100% Full Fiber Optic yang stabil di segala kondisi cuaca."
  },
  {
    icon: Wallet,
    title: "Harga Terjangkau",
    description: "Paket internet berkualitas premium dengan harga yang bersahabat."
  },
  {
    icon: Wifi,
    title: "Internet Stabil",
    description: "Koneksi yang andal untuk streaming, gaming, dan bekerja dari rumah."
  },
  {
    icon: CloudLightning,
    title: "Gratis Instalasi",
    description: "Pemasangan gratis tanpa biaya tambahan untuk pelanggan baru."
  }
];

export function Features() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Kenapa Memilih MyRepublic?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nikmati pengalaman internet terbaik dengan berbagai keunggulan premium khusus untuk Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-border/50"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
