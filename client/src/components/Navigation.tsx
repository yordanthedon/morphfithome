import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/product", label: "Product" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  const isHome = location === "/";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || !isHome
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" data-testid="link-home">
              <span
                className={`text-2xl font-bold transition-colors ${
                  isScrolled || !isHome ? "text-foreground" : "text-white"
                }`}
              >
                MorphFit
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.path} href={link.path} data-testid={`link-${link.label.toLowerCase()}`}>
                  <span
                    className={`text-sm font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                      location === link.path
                        ? "text-primary"
                        : isScrolled || !isHome
                        ? "text-foreground"
                        : "text-white"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>

            <div className="hidden md:block">
              <Link href="/purchase">
                <Button
                  variant={isScrolled || !isHome ? "default" : "outline"}
                  className={
                    !isScrolled && isHome
                      ? "bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
                      : ""
                  }
                  data-testid="button-purchase-cta"
                >
                  Pre-Order Now
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className={isScrolled || !isHome ? "text-foreground" : "text-white"} />
              ) : (
                <Menu className={isScrolled || !isHome ? "text-foreground" : "text-white"} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background md:hidden pt-20">
          <div className="flex flex-col items-center gap-6 p-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid={`mobile-link-${link.label.toLowerCase()}`}
              >
                <span
                  className={`text-lg font-medium ${
                    location === link.path ? "text-primary" : "text-foreground"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <Link href="/purchase" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full" data-testid="mobile-button-purchase">
                Pre-Order Now
              </Button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
