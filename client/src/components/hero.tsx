import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export function Hero() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/6283128613838?text=Halo%2C%20saya%20ingin%20cek%20area%20tercover%20dan%20paket%20MyRepublic%20di%20Kebumen", "_blank");
  };

  return (
    <div className="relative py-32 bg-gradient-to-br from-primary/10 via-background to-primary/5 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-10 h-40 w-40 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 h-40 w-40 bg-primary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm">
            🎉 Promo Akhir Tahun 2025 - Gratis Instalasi & Upgrade Speed!
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 leading-tight"
        >
          Internet Fiber Optic <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-purple-600">Super Cepat</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-4 font-light"
        >
          Kecepatan hingga <strong className="text-primary">1 Gbps</strong>, unlimited kuota, dan harga yang bersahabat untuk Kebumen.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-base md:text-lg text-primary font-semibold mb-10"
        >
          Konfirmasi Langsung oleh Account Executive Resmi MyRepublic Kebumen
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col gap-3 justify-center max-w-sm mx-auto"
        >
          <Button 
            size="lg" 
            onClick={handleWhatsApp}
            className="bg-primary hover:bg-primary/90 font-bold text-base h-14 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all text-lg w-full"
          >
            <MessageCircle className="mr-2 h-6 w-6" />
            Cek Area Tercover via WhatsApp
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row justify-center gap-6 text-sm"
        >
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <span>100% Fiber Optic</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <span>Unlimited Internet</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <span>Gratis Instalasi</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
