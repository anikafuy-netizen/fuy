import { Hero } from "@/components/hero";
import { CheckArea } from "@/components/check-area";
import { Features } from "@/components/features";
import { PricingCard } from "@/components/pricing-card";
import { FAQ } from "@/components/faq";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { ScrollToTop } from "@/components/scroll-to-top";
import { Phone, Mail, ExternalLink } from "lucide-react";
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
    <div className="min-h-screen bg-white font-sans selection:bg-primary/10 selection:text-primary">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-2xl">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src={logo} alt="WiFi Terbaik Kebumen - MyRepublic" className="h-10 md:h-12" />
            <div className="hidden sm:block border-l border-gray-200 pl-4">
              <p className="text-[10px] text-primary font-black tracking-[0.2em] uppercase leading-none mb-1">Kebumen Region</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">Official Partner</p>
            </div>
          </div>
          <nav className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-8">
              <a href="#pricing" className="text-gray-500 hover:text-primary transition-colors font-black uppercase tracking-[0.2em] text-[10px]">Paket</a>
              <a href="#faq" className="text-gray-500 hover:text-primary transition-colors font-black uppercase tracking-[0.2em] text-[10px]">FAQ</a>
              <a href="#about" className="text-gray-500 hover:text-primary transition-colors font-black uppercase tracking-[0.2em] text-[10px]">Tentang</a>
            </div>
            <Button 
              size="sm"
              onClick={() => window.open("https://wa.me/6283128613838", "_blank")}
              className="rounded-full bg-[#1a1a1a] hover:bg-black text-white px-8 font-black text-[10px] uppercase tracking-widest h-11"
            >
              Cek Area
            </Button>
          </nav>
        </div>
      </header>

      <Hero />
      <CheckArea />

      {/* Pricing Section */}
      <section id="pricing" className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <p className="text-primary font-black tracking-[0.4em] text-[10px] mb-6 uppercase">Pilihan Paket</p>
            <h2 className="text-5xl md:text-7xl font-black text-[#1a1a1a] mb-8 tracking-tighter">
              Internet Cepat Kebumen
            </h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Harga promo MyRepublic Kebumen sudah termasuk PPN & Flat selama 24 bulan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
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
                className="rounded-full px-12 h-16 font-black text-xs uppercase tracking-[0.2em] border-2 hover:bg-gray-50 transition-all"
              >
                Lihat Semua Paket
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      <Features />

      <section id="faq">
        <FAQ />
      </section>

      <CTASection />

      {/* About Section */}
      <section id="about" className="py-32 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <p className="text-primary font-black tracking-[0.4em] text-[10px] mb-6 uppercase">Official Presence</p>
              <h2 className="text-5xl md:text-6xl font-black text-[#1a1a1a] mb-10 tracking-tighter">Tentang Kami</h2>
              <div className="space-y-8 text-xl text-gray-500 font-light leading-relaxed">
                <p>
                  <strong className="text-[#1a1a1a] font-black">MyRepublic Kebumen</strong> adalah partner resmi untuk kebutuhan koneksi internet modern di Kebumen.
                </p>
                <p>
                  Kami menghadirkan solusi fiber optic berkualitas premium dengan harga terjangkau untuk keluarga dan bisnis Anda. Komitmen kami sederhana: internet super cepat tanpa kompromi.
                </p>
              </div>
            </div>

            <div className="grid gap-8">
              <div className="p-10 rounded-[2.5rem] bg-[#fafafc] border border-gray-100">
                <h3 className="font-black text-xl text-[#1a1a1a] mb-8 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  Hubungi Kami
                </h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">WhatsApp Fast Response</p>
                    <a 
                      href="https://wa.me/6283128613838"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-3xl font-black text-[#1a1a1a] hover:text-primary transition-colors block"
                    >
                      +62 831 2861 3838
                    </a>
                  </div>
                  <div className="pt-6 border-t border-gray-200/50">
                    <p className="text-sm text-gray-500 font-medium">
                      ⏰ 08:00 - 21:00 (Setiap Hari)
                    </p>
                    <p className="text-sm text-gray-500 font-medium mt-1">
                      📍 Cabang Kebumen | Member of Sinarmas
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-10 rounded-[2.5rem] bg-[#fafafc] border border-gray-100">
                <h3 className="font-black text-xl text-[#1a1a1a] mb-8 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  Link Terkait
                </h3>
                <div className="space-y-4">
                  <a 
                    href="https://www.myrepublic.co.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold text-gray-500 hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    myrepublic.co.id
                  </a>
                  <a 
                    href="https://wifiterbaikkebumen.online"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold text-gray-500 hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    wifiterbaikkebumen.online
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
