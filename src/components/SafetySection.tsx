import { Shield, Award, CheckCircle, Users } from "lucide-react";
import k3Image from "@/assets/k3-officer.png";

const certifications = [
  { name: "ISO 9001:2015", desc: "Quality Management" },
  { name: "ISO 14001:2015", desc: "Environmental Management" },
  { name: "SMK3", desc: "Sistem Manajemen K3" },
  { name: "CSMS", desc: "Contractor Safety Management" },
];

const SafetySection = () => {
  return (
    <section id="k3" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-accent font-bold uppercase tracking-wider text-sm mb-3">
              Komitmen K3
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-6 leading-tight">
              Keselamatan Adalah{" "}
              <span className="text-accent">Prioritas Utama</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              PT. Sultra Mineral Jaya berkomitmen penuh terhadap Kesehatan dan Keselamatan Kerja (K3). 
              Setiap proyek kami dijalankan dengan standar keselamatan tertinggi, memastikan 
              zero accident dan perlindungan maksimal bagi seluruh pekerja.
            </p>

            {/* Key Points */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-foreground">Zero Accident</p>
                  <p className="text-sm text-muted-foreground">Target konsisten</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-foreground">Pelatihan K3</p>
                  <p className="text-sm text-muted-foreground">Rutin & berkala</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-foreground">APD Lengkap</p>
                  <p className="text-sm text-muted-foreground">Wajib semua area</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-foreground">Bersertifikat</p>
                  <p className="text-sm text-muted-foreground">ISO & SMK3</p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-card p-6 rounded-2xl shadow-sm border">
              <p className="font-bold text-foreground mb-4">Sertifikasi & Standar:</p>
              <div className="grid grid-cols-2 gap-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <div>
                      <p className="font-semibold text-foreground text-sm">{cert.name}</p>
                      <p className="text-xs text-muted-foreground">{cert.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              {/* Kode Baru dengan Efek Zoom */}
              <img
                src={k3Image}
                alt="K3 Safety Officer di lokasi proyek"
                // Tambahkan 'scale-110' (atau angka lain seperti 105, 125) di sini
                className="w-full h-auto object-cover scale-150"
              />
            </div>
            
            {/* Safety Badge */}
            <div className="absolute -top-4 -left-4 bg-accent text-accent-foreground p-4 rounded-xl shadow-accent">
              <Shield className="w-8 h-8 mb-1" />
              <p className="text-xs font-bold">SAFETY<br />FIRST</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetySection;
