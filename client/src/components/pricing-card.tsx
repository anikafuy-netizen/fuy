import { motion } from "framer-motion";
import { Check, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PricingPlan {
  name: string;
  speed: string;
  originalSpeed?: string;
  price: string;
  isPopular?: boolean;
  features: string[];
}

interface PricingCardProps {
  plan: PricingPlan;
  index: number;
}

export function PricingCard({ plan, index }: PricingCardProps) {
  const handleOrder = () => {
    const message = `Halo, saya tertarik dengan paket ${plan.name} (${plan.speed})\n\nRp ${plan.price}/bulan`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/6283128613838?text=${encoded}`, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
    >
      <Card className={cn(
        "relative h-full overflow-hidden border-2 transition-all duration-300",
        plan.isPopular 
          ? "border-primary shadow-2xl shadow-primary/10 lg:scale-105 z-10" 
          : "border-gray-100 hover:border-gray-200 shadow-sm",
      )}>
        {plan.isPopular && (
          <div className="absolute top-0 right-0">
            <Badge className="rounded-none rounded-bl-2xl bg-primary px-4 py-1.5 font-black text-[10px] tracking-widest">
              REKOMENDASI
            </Badge>
          </div>
        )}

        <CardHeader className="pt-8 pb-4">
          <CardTitle className="text-sm font-black text-primary uppercase tracking-[0.2em] mb-4">
            {plan.name}
          </CardTitle>
          <div className="space-y-1">
            <div className="text-5xl font-black text-[#1a1a1a] tracking-tighter">
              {plan.speed}
            </div>
            {plan.originalSpeed && (
              <div className="text-sm text-gray-400 line-through font-medium">
                {plan.originalSpeed}
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-8 pb-8">
          <div className="pt-4 border-t border-gray-50">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Mulai Dari</div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-[#1a1a1a]">Rp {plan.price}</span>
              <span className="text-sm font-bold text-gray-400">/bln</span>
            </div>
          </div>

          <ul className="space-y-4">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-600">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex-shrink-0 flex items-center justify-center">
                  <Check className="h-3 w-3 text-primary stroke-[3]" />
                </div>
                {feature}
              </li>
            ))}
          </ul>

          <Button 
            onClick={handleOrder}
            className={cn(
              "w-full font-black text-sm h-14 rounded-2xl transition-all duration-300",
              plan.isPopular 
                ? "bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/20" 
                : "bg-gray-50 hover:bg-gray-100 text-[#1a1a1a]"
            )}
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Pesan Sekarang
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
