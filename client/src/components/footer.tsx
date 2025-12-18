export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h4 className="font-bold mb-4">MyRepublic Kebumen</h4>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Partner resmi penyedia internet fiber optic terbaik di Kebumen dengan teknologi 100% fiber optic dan unlimited internet.
          </p>
        </div>
        
        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs md:text-sm text-muted-foreground text-center md:text-left">
              &copy; 2025 MyRepublic Kebumen. All rights reserved.
            </p>
            <div className="flex gap-4 text-xs md:text-sm text-muted-foreground">
              <a href="https://www.myrepublic.co.id" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <span>•</span>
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
