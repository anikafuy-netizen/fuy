import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Zap } from "lucide-react";

export function Hero() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/6283128613838?text=Halo%20MyRepublic%20Kebumen%2C%20saya%20ingin%20cek%20area%20tercover%20dan%20paket%20internet%20di%20Kebumen", "_blank");
  };

  return (
    <div className="relative py-24 md:py-40 bg-[#0a0a0c] overflow-hidden">
      {/* Premium Dark Background with Glassmorphism and Grain */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] opacity-50"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Badge Promo - More Premium */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 inline-block"
        >
          <div className="px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
            <span className="text-sm md:text-base font-semibold tracking-wide text-primary uppercase">
              ✨ WiFi Terbaik Kebumen 2025
            </span>
          </div>
        </motion.div>

        {/* Headline Utama - Ultra Premium Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9] text-white"
        >
          <span className="block">WiFi MyRepublic</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary/60">
            Kebumen
          </span>
        </motion.h1>

        {/* Subheadline - Premium Copy */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed font-light"
        >
          Solusi internet fiber optic nomor satu untuk <span className="text-white font-medium">warga Kebumen</span>. Nikmati koneksi stabil, tanpa batas, dan pelayanan teknisi resmi tercepat di Kota Kebumen.
        </motion.p>

        {/* CTA Button - High End Interaction */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button 
            size="lg" 
            onClick={handleWhatsApp}
            className="group relative w-full sm:w-auto bg-primary hover:bg-primary/90 text-white font-bold text-lg h-16 px-12 rounded-full overflow-hidden transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30_rgba(255,255,255,0.3)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              <MessageCircle className="h-6 w-6 group-hover:rotate-12 transition-transform" />
              Pasang WiFi Kebumen Sekarang
            </span>
          </Button>
        </motion.div>

        {/* Subtext CTA */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-sm text-gray-500 font-medium mt-8"
        >
          <span className="inline-flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" />
            Respon cepat • Teknisi resmi area Kebumen
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 md:mt-16 grid grid-cols-3 gap-3 md:gap-6 max-w-2xl mx-auto"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary"></div>
            <span className="text-xs md:text-sm font-semibold text-gray-400 uppercase tracking-widest">100% Fiber</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary"></div>
            <span className="text-xs md:text-sm font-semibold text-gray-400 uppercase tracking-widest">Unlimited</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary"></div>
            <span className="text-xs md:text-sm font-semibold text-gray-400 uppercase tracking-widest">Official AE</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
