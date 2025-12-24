import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/white-diamond.png')]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]"></div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <span className="text-primary font-black tracking-[0.4em] uppercase text-sm mb-6 block">Premium Connectivity</span>
          <h2 className="text-6xl md:text-8xl font-black text-[#1a1a1a] mb-10 leading-[0.9] tracking-tighter">
            WiFi Terbaik Kebumen<br/><span className="text-primary">Mulai Dari Sini</span>
          </h2>
          <p className="text-2xl text-gray-500 mb-16 max-w-2xl mx-auto font-light leading-relaxed">
            Jangan biarkan koneksi lambat menghambat produktivitas Anda. Bergabunglah dengan ribuan <span className="text-[#1a1a1a] font-bold">warga Kebumen</span> yang telah beralih ke MyRepublic.
          </p>

          <Button 
            size="lg"
            onClick={() => window.open("https://wa.me/6283128613838?text=Halo%20MyRepublic%20Kebumen%2C%20saya%20ingin%20pasang%20WiFi%20Terbaik%20di%20Kebumen", "_blank")}
            className="bg-[#1a1a1a] text-white hover:bg-black font-black text-2xl h-24 px-20 rounded-full shadow-2xl transition-all hover:scale-105"
          >
            Daftar Sekarang
          </Button>

          <div className="mt-24 grid sm:grid-cols-3 gap-12 text-sm">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="font-black text-2xl mb-2 text-[#1a1a1a]">Gratis Instalasi</div>
              <div className="text-gray-500 text-lg font-light">Tanpa biaya tambahan</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              viewport={{ once: true }}
            >
              <div className="font-black text-2xl mb-2 text-[#1a1a1a]">Support 24/7</div>
              <div className="text-gray-500 text-lg font-light">Tim siap membantu</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="font-black text-2xl mb-2 text-[#1a1a1a]">Harga Flat</div>
              <div className="text-gray-500 text-lg font-light">24 bulan tetap sama</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
