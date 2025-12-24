import { motion } from "framer-motion";
import { CheckCircle2, Zap, Clock } from "lucide-react";

export function CheckArea() {
  return (
    <section className="py-32 bg-[#fafafc] border-y border-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-20">
            <p className="text-primary font-black tracking-[0.3em] text-xs mb-5 uppercase">Network Coverage</p>
            <h2 className="text-5xl md:text-6xl font-black text-[#1a1a1a] mb-8 tracking-tighter">
              Area MyRepublic Kebumen
            </h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Verifikasi ketersediaan <span className="text-primary font-bold">WiFi Terbaik Kebumen</span> di lokasi Anda secara real-time melalui tim resmi kami.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center gap-6 p-10 bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-50 hover:border-primary/20 transition-all group"
            >
              <div className="h-14 w-14 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <CheckCircle2 className="h-7 w-7 text-primary group-hover:text-white" />
              </div>
              <div>
                <p className="text-[#1a1a1a] font-black text-xl mb-2">Cek Area</p>
                <p className="text-gray-500 text-base leading-relaxed">Respon kilat dalam hitungan menit</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center gap-6 p-10 bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-50 hover:border-primary/20 transition-all group"
            >
              <div className="h-14 w-14 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <Zap className="h-7 w-7 text-primary group-hover:text-white" />
              </div>
              <div>
                <p className="text-[#1a1a1a] font-black text-xl mb-2">Real-time</p>
                <p className="text-gray-500 text-base leading-relaxed">Dicek langsung dari database pusat</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center gap-6 p-10 bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-50 hover:border-primary/20 transition-all group"
            >
              <div className="h-14 w-14 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <Clock className="h-7 w-7 text-primary group-hover:text-white" />
              </div>
              <div>
                <p className="text-[#1a1a1a] font-black text-xl mb-2">Bebas Biaya</p>
                <p className="text-gray-500 text-base leading-relaxed">Gratis pengecekan seluruh area</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
