import { motion } from "framer-motion";
import { Check, Flame, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PricingPlan {
  name: string;
  speed: string;
  originalSpeed?: string; // For the "upgrade" visual
  price: string;
  isPopular?: boolean;
  isHot?: boolean;
  features: string[];
}

interface PricingCardProps {
  plan: PricingPlan;
  index: number;
}

export function PricingCard({ plan, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <Card className={cn(
        "relative h-full overflow-hidden border-2 transition-all hover:shadow-xl",
        plan.isPopular ? "border-secondary bg-background/50 shadow-lg scale-105 z-10" : "border-border bg-card/50",
        "backdrop-blur-sm"
      )}>
        {plan.isPopular && (
          <div className="absolute top-0 right-0">
            <Badge variant="secondary" className="rounded-bl-xl rounded-tr-none px-4 py-1 font-bold text-secondary-foreground">
              RECOMMENDED
            </Badge>
          </div>
        )}

        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold uppercase tracking-wider text-primary">
              {plan.name}
            </CardTitle>
            {plan.isHot && <Flame className="h-6 w-6 text-accent animate-pulse" />}
          </div>
          
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-black tracking-tight text-foreground">
              {plan.speed}
            </span>
          </div>
          {plan.originalSpeed && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground line-through decoration-destructive decoration-2">
              <span className="font-semibold">{plan.originalSpeed}</span>
            </div>
          )}
          {plan.originalSpeed && (
            <Badge variant="outline" className="mt-2 w-fit border-primary/20 text-xs font-semibold text-primary">
              Free Upgrade 6 Bulan
            </Badge>
          )}
        </CardHeader>

        <CardContent className="pt-4">
          <div className="mb-6 rounded-lg bg-primary/5 p-4">
            <div className="text-sm font-medium text-muted-foreground">Harga Promo</div>
            <div className="flex items-baseline gap-1">
              <span className="text-sm font-bold text-primary">Rp</span>
              <span className="text-3xl font-extrabold text-foreground">{plan.price}</span>
              <span className="text-sm font-medium text-muted-foreground">/bln</span>
            </div>
          </div>

          <ul className="space-y-3">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <div className="rounded-full bg-green-500/10 p-1">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>

          <Button 
            className={cn(
              "mt-8 w-full font-bold transition-all",
              plan.isPopular 
                ? "bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90" 
                : "bg-primary/10 text-primary hover:bg-primary/20"
            )}
            size="lg"
          >
            Pesan Sekarang <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
