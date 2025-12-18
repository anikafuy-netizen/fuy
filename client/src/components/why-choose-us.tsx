import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparison = [
  { feature: "Teknologi Fiber Optic", myrepublic: "100%", others: "Sebagian" },
  { feature: "Unlimited Data (Tanpa FUP)", myrepublic: "Ya", others: "Terbatas" },
  { feature: "Simetris 1:1 Upload/Download", myrepublic: "Ya", others: "Tidak" },
  { feature: "Gratis Instalasi", myrepublic: "Ya", others: "Berbayar" },
  { feature: "Support 24/7", myrepublic: "Ya", others: "Ya" },
  { feature: "Harga Kompetitif", myrepublic: "Terjangkau", others: "Lebih Mahal" },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 container mx-auto px-4">
      <div className="text-center mb-12">
        <p className="text-primary font-bold text-sm mb-2">PERBANDINGAN</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Mengapa Memilih MyRepublic?
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Bandingkan fitur MyRepublic dengan provider ISP lainnya di Kebumen.
        </p>
      </div>

      <div className="max-w-4xl mx-auto overflow-x-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="min-w-full"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-4 px-4 font-bold">Fitur</th>
                <th className="text-center py-4 px-4 font-bold text-primary">MyRepublic</th>
                <th className="text-center py-4 px-4 font-bold text-muted-foreground">Provider Lain</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((item, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-4 px-4 font-medium">{item.feature}</td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center justify-center gap-2">
                      <div className="h-5 w-5 rounded-full bg-green-500/10 flex items-center justify-center">
                        <Check className="h-3.5 w-3.5 text-green-600" />
                      </div>
                      <span className="text-sm font-semibold text-foreground">{typeof item.myrepublic === 'string' && item.myrepublic}</span>
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    {typeof item.others === 'string' ? (
                      <span className="text-sm text-muted-foreground">{item.others}</span>
                    ) : item.others ? (
                      <div className="flex justify-center">
                        <div className="h-5 w-5 rounded-full bg-green-500/10 flex items-center justify-center">
                          <Check className="h-3.5 w-3.5 text-green-600" />
                        </div>
                      </div>
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 p-6 rounded-lg bg-primary/5 border border-primary/20"
      >
        <p className="text-sm text-muted-foreground text-center">
          <span className="font-semibold text-foreground">Catatan:</span> Data berdasarkan riset pasar provider ISP di Kebumen per Desember 2025. Harga dan fitur dapat berubah sewaktu-waktu.
        </p>
      </motion.div>
    </section>
  );
}
