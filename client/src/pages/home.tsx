import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { PricingCard } from "@/components/pricing-card";
import { Phone, MapPin, Mail, Instagram, Facebook } from "lucide-react";

const plans = [
  {
    name: "NEO",
    speed: "200 Mbps",
    originalSpeed: "100 Mbps",
    price: "233.100",
    isHot: true,
    features: ["Ideal untuk 3-5 perangkat", "Streaming HD Lancar", "Browsing Cepat", "Free Upgrade 6 Bulan"],
  },
  {
    name: "VELO",
    speed: "250 Mbps",
    originalSpeed: "150 Mbps",
    price: "277.500",
    isPopular: true,
    isHot: true,
    features: ["Ideal untuk 5-8 perangkat", "Streaming 4K Tanpa Buffering", "Gaming Stabil", "Free Upgrade 6 Bulan"],
  },
  {
    name: "NEXUS",
    speed: "400 Mbps",
    originalSpeed: "300 Mbps",
    price: "333.000",
    isHot: true,
    features: ["Ideal untuk 8-12 perangkat", "Streaming 4K Multi-Device", "Gaming Kompetitif", "Free Upgrade 6 Bulan"],
  },
  {
    name: "PRIME",
    speed: "500 Mbps",
    price: "555.000",
    features: ["Ideal untuk Smart Home", "Streaming 8K Lancar", "Upload File Besar Cepat", "Prioritas Jaringan"],
  },
  {
    name: "WONDER",
    speed: "750 Mbps",
    price: "721.000",
    features: ["Ultra High Speed", "Ideal untuk Content Creator", "Live Streaming 4K", "Jaminan Kualitas"],
  },
  {
    name: "ULTRA",
    speed: "1 Gbps",
    price: "943.500",
    features: ["Kecepatan Maksimal", "Tanpa Kompromi", "Bisnis & Pro", "VIP Support"],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Hero />
      
      <section id="pricing" className="py-24 container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Pilihan Paket</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Internet Only
          </h2>
          <p className="text-muted-foreground text-lg">
            Harga sudah termasuk PPN & Flat selama 24 bulan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <PricingCard key={index} plan={plan} index={index} />
          ))}
        </div>
      </section>

      <Features />

      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Siap Berlangganan?</h2>
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 max-w-4xl mx-auto border border-white/20">
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
              <div className="flex flex-col items-center md:items-start">
                <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center text-primary mb-4">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">Hubungi Sales</h3>
                <p className="text-white/80 text-sm">Konsultasi gratis paket yang cocok untuk Anda.</p>
                <a href="#" className="mt-4 font-bold underline decoration-yellow-400 decoration-2 underline-offset-4 hover:text-yellow-300">
                  +62 812-3456-7890
                </a>
              </div>
              
              <div className="flex flex-col items-center md:items-start">
                 <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center text-primary mb-4">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">Area Cover</h3>
                <p className="text-white/80 text-sm">Cek ketersediaan jaringan di lokasi Anda.</p>
                 <a href="#" className="mt-4 font-bold underline decoration-yellow-400 decoration-2 underline-offset-4 hover:text-yellow-300">
                  Cek Area Kebumen
                </a>
              </div>

               <div className="flex flex-col items-center md:items-start">
                 <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center text-primary mb-4">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">Email Kami</h3>
                <p className="text-white/80 text-sm">Pertanyaan seputar layanan dan teknis.</p>
                 <a href="#" className="mt-4 font-bold underline decoration-yellow-400 decoration-2 underline-offset-4 hover:text-yellow-300">
                  sales@myrepublic.co.id
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h4 className="text-2xl font-bold text-white mb-2 font-display italic">MyRepublic</h4>
              <p className="text-sm">Authorized Partner Kebumen</p>
            </div>
            <div className="flex gap-4">
               <a href="#" className="hover:text-white transition-colors"><Instagram className="h-6 w-6" /></a>
               <a href="#" className="hover:text-white transition-colors"><Facebook className="h-6 w-6" /></a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-900 text-center text-sm">
            &copy; 2025 MyRepublic Kebumen Partner. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
