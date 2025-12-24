import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-24 bg-[#0a0a0c] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]"></div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Exclusive for Kebumen</span>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
            WiFi Terbaik Kebumen<br/><span className="text-primary">Mulai Dari Sini</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Jangan biarkan koneksi lambat menghambat produktivitas Anda. Bergabunglah dengan ribuan warga Kebumen yang telah beralih ke MyRepublic.
          </p>

          <Button 
            size="lg"
            onClick={() => window.open("https://wa.me/6283128613838?text=Halo%20MyRepublic%20Kebumen%2C%20saya%20ingin%20pasang%20WiFi%20Terbaik%20di%20Kebumen", "_blank")}
            className="bg-white text-black hover:bg-gray-200 font-black text-xl h-20 px-16 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-all"
          >
            Daftar Sekarang
          </Button>

          <div className="mt-12 grid sm:grid-cols-3 gap-6 text-sm">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="font-bold text-xl mb-1 text-white">Gratis Instalasi</div>
              <div className="text-white/80">Tanpa biaya tambahan</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              viewport={{ once: true }}
            >
              <div className="font-bold text-xl mb-1 text-white">Support 24/7</div>
              <div className="text-white/80">Tim siap membantu</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="font-bold text-xl mb-1 text-white">Harga Flat</div>
              <div className="text-white/80">24 bulan tetap sama</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
