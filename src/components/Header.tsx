import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang Kami", href: "#tentang" },
    { label: "Layanan", href: "#layanan" },
    { label: "Proyek", href: "#proyek" },
    { label: "K3", href: "#k3" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-navy-light">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20 px-4">
          {/* --- UPDATE: Logo dengan Box Putih --- */}
          <a href="#beranda" className="flex items-center gap-3">

            {/* 1. Kita buat KOTAK PEMBUNGKUS (Wrapper) berwarna putih */}
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-lg flex items-center justify-center p-1">
              {/* 2. Gambar logo ditaruh di DALAM kotak putih ini */}
              <img
                src="/logo-baru.png" // Pastikan nama file ini benar
                alt="Logo Perusahaan"
                // Class gambar diubah agar "pas" di dalam kotak putih
                className="w-full h-full object-contain"
              />
            </div>

            {/* 3. Teks di sebelahnya (Tidak ada perubahan di sini) */}
            <div className="hidden sm:block">
              <p className="text-primary-foreground font-bold text-sm md:text-base leading-tight">PT. Sultra Mineral Jaya</p>
              <p className="text-primary-foreground/70 text-xs">Kontraktor & Konstruksi Sipil</p>
            </div>

          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-primary-foreground/80 hover:text-accent font-medium text-sm transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+6282245546666" className="flex items-center gap-2 text-primary-foreground/80 text-sm">
              <Phone className="w-4 h-4" />
              <span>(+62) 822-4554-6666</span>
            </a>
            <Button asChild className="bg-accent hover:bg-safety-dark text-accent-foreground font-semibold shadow-accent">
              <a href="#kontak">Hubungi Kami</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-primary-foreground p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden bg-primary border-t border-navy-light animate-fade-in">
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block py-3 text-primary-foreground/80 hover:text-accent font-medium transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button asChild className="w-full mt-4 bg-accent hover:bg-safety-dark text-accent-foreground font-semibold">
                <a href="#kontak">Hubungi Kami</a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
