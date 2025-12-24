import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function StickyWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 1.5;
      if (window.scrollY > heroHeight) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/6283128613838?text=Halo%20MyRepublic%20Kebumen%2C%20saya%20ingin%20cek%20area%20tercover%20dan%20mendaftar%20paket%20internet%20di%20Kebumen",
      "_blank"
    );
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 right-6 z-40"
        >
          <button
            onClick={handleWhatsApp}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="hidden sm:inline text-sm md:text-base">Cek Area & Daftar via WhatsApp</span>
            <span className="sm:hidden">Daftar</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
