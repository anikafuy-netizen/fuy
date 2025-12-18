import { motion } from "framer-motion";
import { Trophy, Star, Award } from "lucide-react";

const awards = [
  {
    year: "2025",
    title: "Best Fixed Network",
    organization: "Ookla",
    icon: Trophy
  },
  {
    year: "2025",
    title: "Best ISP Gaming Experience",
    organization: "Ookla",
    icon: Star
  },
  {
    year: "2024",
    title: "Provider Terpercaya Indonesia",
    organization: "Penghargaan Industri",
    icon: Award
  }
];

export function Awards() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary font-bold text-sm mb-2">PENGHARGAAN</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Kepercayaan Dari Industri
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Penghargaan dan sertifikasi yang kami terima membuktikan komitmen kami terhadap kualitas layanan.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-lg border border-primary/20 hover:border-primary/40 transition-all text-center group hover:shadow-lg"
            >
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center text-primary transition-all group-hover:scale-110">
                  <award.icon className="h-8 w-8" />
                </div>
              </div>
              <div className="text-xs font-bold text-primary mb-2 uppercase tracking-widest">
                {award.year}
              </div>
              <h3 className="font-bold text-lg mb-2">{award.title}</h3>
              <p className="text-sm text-muted-foreground">{award.organization}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
