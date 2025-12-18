import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Pengusaha",
    text: "Jaringan fiber optic MyRepublic sangat stabil dan cepat untuk bisnis online saya. Customer service juga sangat responsif!",
    rating: 5
  },
  {
    name: "Siti Nurhaliza",
    role: "Content Creator",
    text: "Kecepatan upload unlimited sangat membantu untuk produksi konten saya. Instalasi juga gratis dan cepat selesai. Rekomendasi banget!",
    rating: 5
  },
  {
    name: "Ahmad Wijaya",
    role: "Gamers",
    text: "Internet MyRepublic ping rendah dan stabil. Cocok untuk main game kompetitif. Sudah 1 tahun pakai dan tidak pernah mengecewakan.",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="py-16 container mx-auto px-4">
      <div className="text-center mb-12">
        <p className="text-primary font-bold text-sm mb-2">KEPUASAN PELANGGAN</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Testimoni Pengguna MyRepublic
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Jutaan pengguna di seluruh Indonesia telah merasakan manfaat internet fiber optic MyRepublic.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-card p-6 rounded-lg border border-border/50 hover:border-primary/20 transition-all hover:shadow-md"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
            <div>
              <p className="font-bold text-sm">{testimonial.name}</p>
              <p className="text-xs text-muted-foreground">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
