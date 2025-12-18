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
      whileHover={{ y: -4 }}
    >
      <Card className={cn(
        "relative h-full overflow-hidden border transition-all hover:shadow-lg",
        plan.isPopular ? "border-primary shadow-md lg:scale-105 z-10" : "border-border/50",
      )}>
        {plan.isPopular && (
          <div className="absolute top-0 right-0">
            <Badge className="rounded-bl-lg rounded-tr-none bg-primary">
              REKOMENDASI
            </Badge>
          </div>
        )}

        <CardHeader>
          <CardTitle className="text-2xl font-bold text-primary">
            {plan.name}
          </CardTitle>
          <div className="mt-4 space-y-2">
            <div className="text-4xl font-black text-foreground">
              {plan.speed}
            </div>
            {plan.originalSpeed && (
              <div className="text-sm text-muted-foreground line-through">
                {plan.originalSpeed}
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">Harga Promo</div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-foreground">Rp {plan.price}</span>
              <span className="text-sm text-muted-foreground">/bulan</span>
            </div>
          </div>

          <ul className="space-y-3">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <div className="h-5 w-5 rounded-full bg-green-500/10 flex-shrink-0 flex items-center justify-center">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>

          <Button 
            onClick={handleOrder}
            className="w-full bg-primary hover:bg-primary/90 font-bold" 
            size="lg"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Pesan via WhatsApp
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
