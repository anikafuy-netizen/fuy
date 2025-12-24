import { motion } from "framer-motion";

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary via-primary/90 to-primary/80 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-white max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Waktunya Pasang WiFi MyRepublic Kebumen?
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Hubungi tim MyRepublic Kebumen sekarang untuk konsultasi gratis, verifikasi area Kebumen, dan deal eksklusif Anda.
          </p>

          <div className="mt-12 grid sm:grid-cols-3 gap-6 text-sm">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="font-bold text-xl mb-1">Gratis Instalasi</div>
              <div className="text-white/80">Tanpa biaya tambahan</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              viewport={{ once: true }}
            >
              <div className="font-bold text-xl mb-1">Support 24/7</div>
              <div className="text-white/80">Tim siap membantu</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="font-bold text-xl mb-1">Harga Flat</div>
              <div className="text-white/80">24 bulan tetap sama</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
