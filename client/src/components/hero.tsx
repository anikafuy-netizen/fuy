import { motion } from "framer-motion";

export function Hero() {
  return (
    <div className="relative py-24 md:py-40 bg-white overflow-hidden">
      {/* Premium decorative background */}
      <div className="absolute inset-0">
        {/* Very soft gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-50/50 via-white to-primary/5 opacity-60"></div>
        
        {/* Soft abstract shapes */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-slate-100 rounded-full blur-[80px]"></div>
        
        {/* Subtle Wave Pattern */}
        <svg className="absolute bottom-0 left-0 w-full h-auto opacity-[0.03]" viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,112C672,107,768,149,864,165.3C960,181,1056,171,1152,149.3C1248,128,1344,96,1392,80L1440,64V320H1392C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320H0Z" fill="currentColor"></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Badge Promo - More Minimal */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 inline-block"
        >
          <div className="px-5 py-2 rounded-full bg-white border border-slate-100 shadow-sm backdrop-blur-sm">
            <span className="text-xs md:text-sm font-semibold tracking-wide text-slate-500 uppercase">
              Promo 2025 • <span className="text-primary">Gratis Instalasi</span>
            </span>
          </div>
        </motion.div>

        {/* Headline Utama - More Elegant & Clean */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1] text-slate-900"
          data-testid="text-hero-title"
        >
          MyRepublic <span className="text-primary/90">Kebumen</span>
          <span className="block text-2xl md:text-3xl lg:text-4xl font-medium text-slate-400 mt-4 tracking-normal">
            Koneksi Fiber Optic Premium untuk Anda
          </span>
        </motion.h1>

        {/* Subheadline - Cleaner spacing */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          Pengalaman internet ultra-cepat hingga 1 Gbps tanpa batasan kuota. 
          Dirancang untuk menunjang produktivitas dan hiburan keluarga di area Kebumen.
        </motion.p>

        {/* Trust Indicators - More Minimal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-x-8 gap-y-4 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-2 text-slate-400">
            <div className="h-1.5 w-1.5 rounded-full bg-primary/40"></div>
            <span className="text-sm font-medium">100% Fiber Optic</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <div className="h-1.5 w-1.5 rounded-full bg-primary/40"></div>
            <span className="text-sm font-medium">Unlimited Data</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <div className="h-1.5 w-1.5 rounded-full bg-primary/40"></div>
            <span className="text-sm font-medium">Layanan AE Resmi</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
