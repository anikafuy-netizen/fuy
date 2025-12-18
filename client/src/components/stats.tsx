import { motion } from "framer-motion";
import { Users, Zap, MapPin, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "10,000+",
    label: "Pelanggan Puas"
  },
  {
    icon: Zap,
    value: "99.9%",
    label: "Uptime Network"
  },
  {
    icon: MapPin,
    value: "50+ Area",
    label: "Jangkauan Layanan"
  },
  {
    icon: TrendingUp,
    value: "#1",
    label: "Provider Terpercaya"
  }
];

export function Stats() {
  return (
    <section className="py-12 bg-gradient-to-r from-primary/5 via-transparent to-primary/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="flex justify-center mb-3">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
