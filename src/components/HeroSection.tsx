import { ArrowRight, Building2, Truck, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-mining.png";

const HeroSection = () => {
  return (
    <section id="beranda" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Proyek tambang PT. Sultra Mineral Jaya"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom px-4 md:px-8">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 rounded-full px-4 py-2 mb-6 animate-fade-up">
            <Shield className="w-4 h-4 text-accent" />
            <span className="text-accent text-sm font-semibold">Bersertifikat ISO 9001 & SMK3</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-primary-foreground leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Membangun Infrastruktur{" "}
            <span className="text-accent">Sulawesi Tenggara</span>{" "}
            yang Kokoh dan Berkelanjutan
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Kontraktor umum terpercaya dengan pengalaman lebih dari 15 tahun dalam konstruksi sipil, 
            persiapan lahan tambang, dan penyewaan alat berat di Kendari dan sekitarnya.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Button asChild size="lg" className="bg-accent hover:bg-safety-dark text-accent-foreground font-bold text-lg px-8 shadow-accent">
              <a href="#proyek">
                Lihat Proyek Kami
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-bold text-lg px-8">
              <a href="#tentang">Tentang Perusahaan</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 md:gap-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <Building2 className="w-5 h-5 text-accent" />
                <span className="text-3xl md:text-4xl font-black text-primary-foreground">150+</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">Proyek Selesai</p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <Truck className="w-5 h-5 text-accent" />
                <span className="text-3xl md:text-4xl font-black text-primary-foreground">50+</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">Unit Alat Berat</p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-3xl md:text-4xl font-black text-primary-foreground">15+</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">Tahun Pengalaman</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
