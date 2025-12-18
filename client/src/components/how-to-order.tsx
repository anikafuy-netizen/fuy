import { motion } from "framer-motion";
import { MessageCircle, CheckCircle2, Zap, Home } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "Chat WhatsApp",
    description: "Hubungi Account Executive kami untuk konsultasi paket yang tepat.",
    number: "1"
  },
  {
    icon: CheckCircle2,
    title: "Verifikasi Data",
    description: "Konfirmasi lokasi, paket, dan data pribadi Anda untuk proses order.",
    number: "2"
  },
  {
    icon: Zap,
    title: "Instalasi Gratis",
    description: "Teknisi profesional kami akan memasang router dan kabel fiber di rumah Anda.",
    number: "3"
  },
  {
    icon: Home,
    title: "Aktif & Nikmati",
    description: "Selesai! Internet Anda sudah siap digunakan dengan kecepatan penuh.",
    number: "4"
  }
];

export function HowToOrder() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-bold text-sm mb-2">PROSES MUDAH</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Cara Berlangganan MyRepublic
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Proses cepat dan mudah, tanpa ribet. Mulai dari chat hingga aktif hanya 1-2 hari kerja.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-card p-6 rounded-lg border border-border/50 text-center h-full">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                  <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                    {step.number}
                  </div>
                </div>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4 mt-2 text-primary">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 -right-3 w-6 h-0.5 bg-gradient-to-r from-primary to-transparent"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
