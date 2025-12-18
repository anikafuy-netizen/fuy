export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        <div>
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
