import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import sinarmasLogo from "@assets/images_1766025869664.png";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div>
            <h4 className="font-bold mb-4">MyRepublic Kebumen</h4>
            <p className="text-sm text-muted-foreground">
              Partner resmi penyedia internet fiber optic terbaik di Kebumen dengan teknologi 100% fiber optic dan unlimited internet.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Kontak</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>WhatsApp: +62 831-2861-3838</p>
              <p>Tersedia 24/7</p>
              <Button 
                variant="link" 
                size="sm" 
                className="p-0 h-auto text-primary"
                onClick={() => window.open('https://www.myrepublic.co.id', '_blank')}
              >
                www.myrepublic.co.id
                <ExternalLink className="ml-1 h-3 w-3" />
              </Button>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Info</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Cabang Kebumen
            </p>
            <img src={sinarmasLogo} alt="MyRepublic Member of Sinarmas" className="h-16 object-contain" />
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              &copy; 2025 MyRepublic Kebumen. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <a href="https://www.myrepublic.co.id" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="https://www.myrepublic.co.id" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
