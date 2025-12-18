import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparison = [
  { feature: "Teknologi Fiber Optic 100%", myrepublic: true, others: false },
  { feature: "Unlimited Internet (Tanpa FUP)", myrepublic: true, others: false },
  { feature: "Simetris 1:1 Upload/Download", myrepublic: true, others: false },
  { feature: "Gratis Instalasi", myrepublic: true, others: false },
  { feature: "Support 24/7", myrepublic: true, others: true },
  { feature: "Harga Kompetitif", myrepublic: true, others: false },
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
          Bandingkan fitur MyRepublic dengan provider lainnya dan lihat perbedaannya.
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
                    {item.myrepublic ? (
                      <div className="flex justify-center">
                        <div className="h-6 w-6 rounded-full bg-green-500/10 flex items-center justify-center">
                          <Check className="h-4 w-4 text-green-600" />
                        </div>
                      </div>
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground mx-auto" />
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {item.others ? (
                      <div className="flex justify-center">
                        <div className="h-6 w-6 rounded-full bg-green-500/10 flex items-center justify-center">
                          <Check className="h-4 w-4 text-green-600" />
                        </div>
                      </div>
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground mx-auto" />
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
