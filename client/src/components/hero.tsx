import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Zap } from "lucide-react";

export function Hero() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/6283128613838?text=Halo%20MyRepublic%20Kebumen%2C%20saya%20ingin%20cek%20area%20tercover%20dan%20paket%20internet%20di%20Kebumen", "_blank");
  };

  return (
    <div className="relative py-24 md:py-44 bg-[#fafafc] overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] opacity-40"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 inline-block"
        >
          <div className="px-6 py-2 rounded-full bg-white border border-primary/20 shadow-xl shadow-primary/5">
            <span className="text-sm md:text-base font-bold tracking-wider text-primary uppercase">
              ✨ WiFi Terbaik Kebumen 2025
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-6xl sm:text-7xl md:text-9xl font-black tracking-tighter mb-10 leading-[0.85] text-[#1a1a1a]"
        >
          <span className="block">WiFi MyRepublic</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">
            Kebumen
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed"
        >
          Layanan internet fiber optic kelas dunia untuk <span className="text-[#1a1a1a] font-bold">warga Kebumen</span>. Nikmati koneksi stabil dan tanpa batas di seluruh area Kota Kebumen.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <Button 
            size="lg" 
            onClick={handleWhatsApp}
            className="group relative w-full sm:w-auto bg-primary hover:bg-primary/95 text-white font-black text-xl h-20 px-16 rounded-full overflow-hidden transition-all duration-500 shadow-2xl shadow-primary/30 hover:shadow-primary/50"
          >
            <span className="relative z-10 flex items-center gap-3">
              <MessageCircle className="h-7 w-7 group-hover:rotate-12 transition-transform" />
              Pasang Sekarang
            </span>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-3 md:gap-12 max-w-2xl mx-auto border-t border-gray-100 pt-12"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xl md:text-2xl font-black text-[#1a1a1a]">100%</span>
            <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Fiber</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-xl md:text-2xl font-black text-[#1a1a1a]">Unlimited</span>
            <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">No FUP</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-xl md:text-2xl font-black text-[#1a1a1a]">Official</span>
            <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">AE Kebumen</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
