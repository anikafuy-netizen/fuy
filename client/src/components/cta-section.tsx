import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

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
            Siap untuk Upgrade Internet?
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Hubungi Account Executive kami untuk konfirmasi area tercover, paket yang tepat, dan penawaran spesial Anda.
          </p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => window.open('https://wa.me/6283128613838?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20MyRepublic%20di%20Kebumen', '_blank')}
              className="bg-white text-primary hover:bg-white/90 font-bold text-base h-12 px-8"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Tanya AE Resmi Kebumen
            </Button>
          </motion.div>

          <div className="mt-12 grid sm:grid-cols-3 gap-6 text-sm">
            <div>
              <div className="font-bold text-xl mb-1">Gratis Instalasi</div>
              <div className="text-white/80">Tanpa biaya tambahan</div>
            </div>
            <div>
              <div className="font-bold text-xl mb-1">Support 24/7</div>
              <div className="text-white/80">Tim siap membantu</div>
            </div>
            <div>
              <div className="font-bold text-xl mb-1">Harga Flat</div>
              <div className="text-white/80">24 bulan tetap sama</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
