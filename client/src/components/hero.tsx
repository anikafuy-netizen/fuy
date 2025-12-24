import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Zap } from "lucide-react";

export function Hero() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/6283128613838?text=Halo%20MyRepublic%20Kebumen%2C%20saya%20ingin%20cek%20area%20tercover%20dan%20paket%20internet%20di%20Kebumen", "_blank");
  };

  return (
    <div className="relative py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-primary/10 overflow-hidden">
      {/* Premium decorative background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-primary/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Animated line accent */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-md"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Badge Promo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-block"
        >
          <div className="px-4 py-2.5 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 backdrop-blur-sm hover:border-primary/50 transition-all">
            <span className="text-sm md:text-base font-bold text-primary">
              🎉 Promo Akhir Tahun 2025 — Gratis Instalasi & Upgrade Speed
            </span>
          </div>
        </motion.div>

        {/* Headline Utama - Premium Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-4 md:mb-6 leading-tight"
          data-testid="text-hero-title"
        >
          <span className="block text-foreground">MyRepublic Kebumen</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-primary/80 mt-2 md:mt-3">
            Internet Fiber Cepat • Stabil
          </span>
        </motion.h1>

        {/* Subheadline - Focused Benefits */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-6 leading-relaxed font-medium"
        >
          Nikmati internet fiber MyRepublic Kebumen hingga <span className="text-primary font-bold">1 Gbps</span>, tanpa FUP dan tanpa lemot untuk warga Kebumen.
          <br />
          <span className="text-foreground">Harga khusus area Kebumen.</span>
        </motion.p>

        {/* Trust Message */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-10 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-primary/5 border border-primary/20">
            <span className="text-lg">🔍</span>
            <span className="text-sm md:text-base font-semibold text-foreground">
              Tanya langsung dengan tim kami untuk cek area & penawaran terbaik
            </span>
          </div>
        </motion.div>

        {/* CTA Button - Main Focus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-sm mx-auto mb-6"
        >
          <Button 
            size="lg" 
            onClick={handleWhatsApp}
            className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white font-bold text-base md:text-lg h-14 md:h-16 px-8 md:px-10 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
            <span>Cek Area via WhatsApp</span>
          </Button>
        </motion.div>

        {/* Subtext CTA */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-sm text-muted-foreground font-medium"
        >
          <span className="inline-flex items-center gap-2">
            <Zap className="h-4 w-4 text-green-600" />
            Respon cepat • Dicek langsung oleh AE
          </span>
        </motion.p>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 md:mt-16 grid grid-cols-3 gap-3 md:gap-6 max-w-2xl mx-auto"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <span className="text-xs md:text-sm font-semibold">100% Fiber Optic</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <span className="text-xs md:text-sm font-semibold">Unlimited Internet</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <span className="text-xs md:text-sm font-semibold">Gratis Instalasi</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
