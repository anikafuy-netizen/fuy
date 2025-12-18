import { motion } from "framer-motion";
import { CheckCircle2, Zap, Clock } from "lucide-react";

export function CheckArea() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 to-primary/10 border-y border-primary/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-8">
            <p className="text-primary font-bold text-sm mb-2">CEK KETERSEDIAAN</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Apakah Area Anda Sudah Tercover?
            </h2>
            <p className="text-muted-foreground">
              Untuk memastikan jaringan MyRepublic tersedia di lokasi Anda, silakan hubungi Account Executive resmi. Pengecekan dilakukan langsung ke sistem.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-3 p-4 bg-white/50 dark:bg-white/10 rounded-lg border border-primary/10"
            >
              <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold">Respon Cepat</p>
                <p className="text-muted-foreground text-xs">Dijawab dalam hitungan menit</p>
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
            Account Executive: +62 831-2861-3838 (Siap membantu jam 08:00 - 21:00)
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
