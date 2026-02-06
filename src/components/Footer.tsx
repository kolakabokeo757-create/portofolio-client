import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer id="kontak" className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
              {/* 1. KOTAK PUTIH (Sama seperti di Header) */}
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-1">
                <img
                  src="/logo-baru.png"
                  alt="Logo Perusahaan"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* 2. TEKS NAMA PERUSAHAAN (Biarkan tetap ada) */}
              <div>
                <p className="font-bold text-lg">PT. Sultra Mineral Jaya</p>
                <p className="text-primary-foreground/60 text-sm">Kontraktor & Konstruksi Sipil</p>
              </div>
            </div>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                Kontraktor umum dan konstruksi sipil terpercaya di Sulawesi Tenggara dengan 
                pengalaman lebih dari 15 tahun melayani sektor pertambangan dan pemerintah.
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-lg mb-6">Hubungi Kami</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-primary-foreground/80 text-sm">
                    Jl. Laode Hadi No.88,<br />
                    Bonggoeya, Kec. Wua-Wua,<br />
                    Kota Kendari, Sulawesi Tenggara 93561
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                  <a href="tel:+6282245546666" className="text-primary-foreground/80 text-sm hover:text-accent transition-colors">
                    (+62) 822-4554-6666
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                  <a href="mailto:corporate@smj.co.id" className="text-primary-foreground/80 text-sm hover:text-accent transition-colors">
                    corporate@smj.co.id
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-primary-foreground/80 text-sm">
                    Senin - Sabtu: 08:00 - 17:00
                  </span>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-6">Tautan Cepat</h4>
              <ul className="space-y-3">
                {[
                  { label: "Tentang Kami", href: "#tentang" },
                  { label: "Layanan", href: "#layanan" },
                  { label: "Galeri Proyek", href: "#proyek" },
                  { label: "Komitmen K3", href: "#k3" },
                  { label: "Hubungi Kami", href: "#kontak" },
                ].map((link) => (
                  <li key={link.href}>
                    <a 
                      href={link.href} 
                      className="text-primary-foreground/70 hover:text-accent text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Map */}
            <div>
              <h4 className="font-bold text-lg mb-6">Lokasi Kantor</h4>
              <div className="rounded-xl overflow-hidden border border-primary-foreground/10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d4305.772729925925!2d122.5070776336566!3d-4.005741945378682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1770312751447!5m2!1sid!2sid"
                  height="180"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi PT. Sultra Mineral Jaya"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © 2025 PT. Sultra Mineral Jaya. Hak Cipta Dilindungi.
            </p>
            <p className="text-primary-foreground/40 text-sm">
              Kendari, Sulawesi Tenggara - Indonesia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
