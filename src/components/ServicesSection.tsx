import { Building, Truck, Mountain, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Building,
    title: "Konstruksi Sipil",
    description: "Pembangunan infrastruktur jalan, jembatan, gedung, dan fasilitas industri dengan standar kualitas tinggi.",
    features: ["Jalan & Jembatan", "Bangunan Industri", "Infrastruktur Publik", "Fondasi & Struktur"],
  },
  {
    icon: Truck,
    title: "Penyewaan Alat Berat",
    description: "Layanan sewa alat berat lengkap dengan operator berpengalaman dan perawatan berkala terjamin.",
    features: ["Excavator", "Dump Truck", "Bulldozer", "Wheel Loader"],
  },
  {
    icon: Mountain,
    title: "Jasa Cut & Fill",
    description: "Land clearing dan persiapan lahan tambang dengan efisiensi tinggi untuk proyek skala besar.",
    features: ["Land Clearing", "Penggalian Tanah", "Penimbunan", "Perataan Lahan"],
  },
];

const ServicesSection = () => {
  return (
    <section id="layanan" className="section-padding bg-primary">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-accent font-bold uppercase tracking-wider text-sm mb-3">Layanan Kami</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-primary-foreground mb-4">
            Solusi Konstruksi Lengkap
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Dari perencanaan hingga pelaksanaan, kami menyediakan layanan konstruksi 
            terintegrasi untuk memenuhi kebutuhan proyek Anda.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl p-8 hover:bg-primary-foreground/10 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-accent-foreground" />
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">{service.title}</h3>
              <p className="text-primary-foreground/70 mb-6">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <a 
                href="#kontak" 
                className="inline-flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all"
              >
                Minta Penawaran
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-accent hover:bg-safety-dark text-accent-foreground font-bold text-lg px-8">
            <a href="#kontak">Konsultasi Gratis</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
