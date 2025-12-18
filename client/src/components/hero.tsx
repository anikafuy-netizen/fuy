import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/purple_abstract_fiber_optic_background.png";

export function Hero() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-purple-800/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="container relative z-10 px-4 py-20 text-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-block mb-6 px-6 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md"
        >
          <span className="font-bold tracking-widest uppercase text-sm md:text-base text-yellow-300 drop-shadow-md">
            Limited Offer • Promo Akhir Tahun 2025
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight leading-none"
        >
          INTERNET <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-300">SUPER CEPAT</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-10 font-light"
        >
          Nikmati kecepatan hingga 1 Gbps dengan harga promo spesial. Gratis instalasi dan upgrade speed untuk pelanggan baru!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button size="lg" className="bg-yellow-400 text-purple-950 hover:bg-yellow-300 font-bold text-lg h-14 px-8 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.5)]">
            Lihat Paket Promo
          </Button>
          <Button size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/10 font-medium text-lg h-14 px-8 rounded-full backdrop-blur-sm">
            Hubungi Sales
          </Button>
        </motion.div>
      </div>
      
      {/* Decorative Gradient at bottom to blend with content */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
