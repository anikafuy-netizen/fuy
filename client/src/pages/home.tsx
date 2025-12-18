import { Hero } from "@/components/hero";
import { CheckArea } from "@/components/check-area";
import { LatestOffers } from "@/components/latest-offers";
import { Stats } from "@/components/stats";
import { Features } from "@/components/features";
import { Awards } from "@/components/awards";
import { PricingCard } from "@/components/pricing-card";
import { FAQ } from "@/components/faq";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { ScrollToTop } from "@/components/scroll-to-top";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import { ThemeToggle } from "@/components/theme-toggle";
import { Phone, Mail, ExternalLink, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import logo from "@assets/MyRepublic_NEW_LOGO_(September_2023)_Logo_MyRepublic_Horizonta_1766024513372.png";
import { useState } from "react";

const plans = [
  {
    name: "VELO",
    speed: "250 Mbps",
    originalSpeed: "150 Mbps",
    price: "277.500",
    isPopular: true,
    features: ["Streaming 4K", "Gaming stabil", "Free upgrade 6 bulan", "Ideal 9-12 perangkat"],
  },
  {
    name: "NEXUS",
    speed: "400 Mbps",
    originalSpeed: "300 Mbps",
    price: "333.000",
    features: ["Multi-streaming 4K", "Gaming kompetitif", "Free upgrade 6 bulan", "Ideal 12-18 perangkat"],
  },
];

const allPlans = [
  {
    name: "NEO",
    speed: "200 Mbps",
    originalSpeed: "100 Mbps",
    price: "233.100",
    features: ["Streaming HD", "Browsing cepat", "Free upgrade 6 bulan", "Ideal 6-9 perangkat"],
  },
  {
    name: "VELO",
    speed: "250 Mbps",
    originalSpeed: "150 Mbps",
    price: "277.500",
    isPopular: true,
    features: ["Streaming 4K", "Gaming stabil", "Free upgrade 6 bulan", "Ideal 9-12 perangkat"],
  },
  {
    name: "NEXUS",
    speed: "400 Mbps",
    originalSpeed: "300 Mbps",
    price: "333.000",
    features: ["Multi-streaming 4K", "Gaming kompetitif", "Free upgrade 6 bulan", "Ideal 12-18 perangkat"],
  },
  {
    name: "PRIME",
    speed: "500 Mbps",
    price: "555.000",
    features: ["Smart home ready", "Streaming 8K", "Upload file besar", "Ideal 15-25 perangkat"],
  },
  {
    name: "WONDER",
    speed: "750 Mbps",
    price: "721.000",
    features: ["Ultra high speed", "Content creator", "Live streaming 4K", "Ideal 20-30 perangkat"],
  },
  {
    name: "ULTRA",
    speed: "1 Gbps",
    price: "943.500",
    features: ["Kecepatan maksimal", "Tanpa kompromi", "Bisnis & profesional", "Ideal 30+ perangkat"],
  },
];

export default function Home() {
  const [showAllPlans, setShowAllPlans] = useState(false);
  const displayedPlans = showAllPlans ? allPlans : plans;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src={logo} alt="MyRepublic Logo" className="h-12" />
            <div className="hidden sm:block">
              <p className="text-xs text-muted-foreground font-medium">Cabang Kebumen</p>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-8 text-sm">
              <a href="#pricing" className="hover:text-primary transition-colors font-medium">Paket</a>
              <a href="#faq" className="hover:text-primary transition-colors font-medium">FAQ</a>
              <a href="#about" className="hover:text-primary transition-colors font-medium">Tentang</a>
            </div>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <Hero />
      <CheckArea />
      <LatestOffers />

      {/* Pricing Section */}
      <section id="pricing" className="py-16 container mx-auto px-4">
        <div className="text-center mb-8">
          <p className="text-primary font-bold text-sm mb-2">PILIHAN PAKET</p>
          <h2 className="text-4xl font-bold mb-3">
            Paket Internet MyRepublic
          </h2>
          <p className="text-muted-foreground mb-2">
            Harga sudah termasuk PPN & Flat selama 24 bulan
          </p>
          <p className="text-sm text-orange-600 font-semibold bg-orange-50 px-4 py-2 rounded-lg inline-block">
            ⚠️ Ketersediaan jaringan berbeda di setiap lokasi. Cek area wajib dikonfirmasi langsung oleh Account Executive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {displayedPlans.map((plan, index) => (
            <PricingCard key={index} plan={plan} index={index} />
          ))}
        </div>

        {!showAllPlans && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Button 
              onClick={() => setShowAllPlans(true)}
              variant="outline"
              size="lg"
              className="border-2"
            >
              Lihat Semua Paket (6 Paket)
            </Button>
          </motion.div>
        )}
      </section>

      {/* Features Section */}
      <section>
        <Features />
      </section>

      {/* Awards Section */}
      <Awards />

      {/* FAQ Section */}
      <section id="faq">
        <FAQ />
      </section>

      {/* CTA Section */}
      <CTASection />

      {/* About Section */}
      <section id="about" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Tentang Kami</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">MyRepublic Kebumen</strong> adalah mitra resmi penyedia internet fiber optic terpercaya di Kebumen.
                </p>
                <p>
                  Kami menyediakan solusi internet berkualitas tinggi dengan teknologi terdepan dan harga yang kompetitif untuk rumah dan bisnis Anda. Komitmen kami adalah memberikan layanan terbaik dengan 100% fiber optic dan unlimited internet.
                </p>
                <div className="pt-4 space-y-3 text-sm">
                  <div>
                    <p className="font-bold text-foreground">Dikelola oleh:</p>
                    <p>Account Executive Cabang Kebumen</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  Hubungi Kami
                </h3>
                <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-sm">
                  <p className="font-semibold text-foreground mb-1">WhatsApp</p>
                  <p className="text-muted-foreground">+62 831-2861-3838</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  Website Resmi
                </h3>
                <div className="space-y-2 text-sm">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => window.open('https://www.myrepublic.co.id', '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    www.myrepublic.co.id
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => window.open('https://wifiterbaikkebumen.online', '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    wifiterbaikkebumen.online
                  </Button>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Layanan
                </h3>
                <p className="text-sm text-muted-foreground">
                  Tersedia di seluruh wilayah Kebumen dan sekitarnya*
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  *Ketersediaan berbeda per lokasi. Hubungi AE untuk pengecekan spesifik.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Scroll to Top */}
      <ScrollToTop />

      {/* Sticky WhatsApp Button */}
      <StickyWhatsApp />
    </div>
  );
}
