import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, CheckCircle2, Zap, Clock } from "lucide-react";

export function CheckArea() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/6283128613838?text=Halo%2C%20saya%20ingin%20cek%20area%20tercover%20MyRepublic%20di%20Kebumen", "_blank");
  };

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

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <div className="flex items-start gap-3 p-4 bg-white/50 rounded-lg border border-primary/10">
              <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold">Respon Cepat</p>
                <p className="text-muted-foreground text-xs">Dijawab dalam hitungan menit</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white/50 rounded-lg border border-primary/10">
              <Zap className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold">Dicek Langsung</p>
                <p className="text-muted-foreground text-xs">Verifikasi real-time oleh AE</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white/50 rounded-lg border border-primary/10">
              <Clock className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold">Tanpa Biaya</p>
                <p className="text-muted-foreground text-xs">Gratis pengecekan lokasi Anda</p>
              </div>
            </div>
          </div>

          <Button 
            size="lg" 
            onClick={handleWhatsApp}
            className="w-full bg-primary hover:bg-primary/90 font-bold text-base h-12 rounded-lg shadow-lg hover:shadow-xl transition-all"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Chat WhatsApp Sekarang
          </Button>

          <p className="text-xs text-muted-foreground text-center mt-4">
            Account Executive: +62 831-2861-3838 (Siap membantu jam 08:00 - 21:00)
          </p>
        </motion.div>
      </div>
    </section>
  );
}
