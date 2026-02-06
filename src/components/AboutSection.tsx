import { CheckCircle2, Users, Wrench, Award } from "lucide-react";
import teamImage from "@/assets/team-planning.png";

const AboutSection = () => {
  const highlights = [
    "Kepemilikan armada alat berat sendiri (50+ unit)",
    "Tim ahli bersertifikat K3 dan teknik sipil",
    "Pengalaman 15+ tahun di sektor pertambangan",
    "Rekam jejak zero accident yang konsisten",
  ];

  return (
    <section id="tentang" className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src={teamImage}
                alt="Tim PT. Sultra Mineral Jaya sedang merencanakan proyek"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-2xl shadow-accent">
              <p className="text-4xl font-black">15+</p>
              <p className="text-sm font-semibold">Tahun<br />Pengalaman</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-accent font-bold uppercase tracking-wider text-sm mb-3">Tentang Kami</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-6 leading-tight">
              Mitra Terpercaya untuk{" "}
              <span className="text-accent">Proyek Konstruksi</span> Anda
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              PT. Sultra Mineral Jaya adalah perusahaan kontraktor umum dan konstruksi sipil 
              yang berbasis di Kendari, Sulawesi Tenggara. Kami mengkhususkan diri dalam 
              pembangunan infrastruktur jalan, jembatan, dan persiapan lahan tambang (land clearing) 
              untuk klien korporat dan proyek pemerintah.
            </p>

            {/* Highlights */}
            <ul className="space-y-4 mb-8">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-secondary/50 p-4 rounded-xl text-center">
                <Users className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-2xl font-black text-foreground">200+</p>
                <p className="text-xs text-muted-foreground">Tenaga Ahli</p>
              </div>
              <div className="bg-secondary/50 p-4 rounded-xl text-center">
                <Wrench className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-2xl font-black text-foreground">50+</p>
                <p className="text-xs text-muted-foreground">Alat Berat</p>
              </div>
              <div className="bg-secondary/50 p-4 rounded-xl text-center">
                <Award className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-2xl font-black text-foreground">5</p>
                <p className="text-xs text-muted-foreground">Sertifikasi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
