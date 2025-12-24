import { motion } from "framer-motion";
import { CheckCircle2, Zap, Clock } from "lucide-react";

export function CheckArea() {
  return (
    <section className="py-24 bg-[#0a0a0c] border-y border-white/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <p className="text-primary font-bold tracking-[0.2em] text-xs mb-4">NETWORK COVERAGE</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Area MyRepublic Kebumen
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Verifikasi ketersediaan <span className="text-white font-medium">WiFi Terbaik Kebumen</span> di lokasi Anda secara real-time melalui tim Account Executive resmi kami.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center gap-4 p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-primary/30 transition-all group"
            >
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-white font-bold mb-1">Cek Area Kebumen</p>
                <p className="text-gray-500 text-sm">Respon kilat dalam hitungan menit</p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              viewport={{ once: true }}
              className="flex items-start gap-3 p-4 bg-white/50 dark:bg-white/10 rounded-lg border border-primary/10"
            >
              <Zap className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold">Dicek Langsung</p>
                <p className="text-muted-foreground text-xs">Verifikasi real-time oleh AE</p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="flex items-start gap-3 p-4 bg-white/50 dark:bg-white/10 rounded-lg border border-primary/10"
            >
              <Clock className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold">Tanpa Biaya</p>
                <p className="text-muted-foreground text-xs">Gratis pengecekan lokasi Anda</p>
              </div>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xs text-muted-foreground text-center mt-6"
          >
            Tim kami: +62 831-2861-3838 (08:00 - 21:00 setiap hari)
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
