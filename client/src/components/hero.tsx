import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export function Hero() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/6283128613838?text=Halo%2C%20saya%20tertarik%20dengan%20paket%20internet%20MyRepublic", "_blank");
  };

  return (
    <div className="relative py-24 bg-gradient-to-br from-primary/5 via-background to-background overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-4">
            Internet Terbaik di <span className="text-primary">Kebumen</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Kecepatan super cepat dengan harga terjangkau. Gratis instalasi untuk pelanggan baru.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-4 justify-center"
        >
          <Button 
            size="lg" 
            onClick={handleWhatsApp}
            className="bg-primary hover:bg-primary/90 font-bold"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Chat WhatsApp
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="font-bold"
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Lihat Paket
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
