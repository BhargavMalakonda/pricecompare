import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center gap-2">
            <Search className="h-6 w-6" />
            <span>PriceCompare</span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Home
            </a>
            <a href="/categories" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Categories
            </a>
            <a href="/about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              About
            </a>
            <a href="/contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Contact
            </a>
            <a href="/search" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Search
            </a>
            <a href="/ai-suggest" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              PricePilot
            </a>
          </nav>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <a href="/auth">
            <Button variant="ghost" className="hidden md:inline-flex">
              Login
            </Button>
          </a>
          <a href="/auth">
            <Button className="hidden md:inline-flex">
              Sign Up
            </Button>
          </a>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
