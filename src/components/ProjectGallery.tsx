import aerialImage from "@/assets/aerial-mining.png";
import safetyImage from "@/assets/safety-site.png";
import k3Image from "@/assets/k3-officer.png";
import teamImage from "@/assets/team-planning.png";

const projects = [
  {
    title: "Land Clearing Tambang Nikel",
    location: "Kolaka, Sultra",
    category: "Cut & Fill",
    image: aerialImage,
  },
  {
    title: "Konstruksi Jalan Hauling",
    location: "Konawe Utara",
    category: "Konstruksi Sipil",
    image: safetyImage,
  },
  {
    title: "Persiapan Lahan Smelter",
    location: "Morowali, Sulteng",
    category: "Land Clearing",
    image: k3Image,
  },
  {
    title: "Pembangunan Infrastruktur Pit",
    location: "Bombana, Sultra",
    category: "Konstruksi",
    image: teamImage,
  },
];

const ProjectGallery = () => {
  return (
    <section id="proyek" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-accent font-bold uppercase tracking-wider text-sm mb-3">Portofolio</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-4">
            Galeri Proyek Kami
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hasil karya yang membuktikan komitmen kami dalam menghadirkan 
            kualitas konstruksi terbaik di Sulawesi Tenggara.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl aspect-[16/10] cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full mb-3">
                  {project.category}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-primary-foreground mb-1">
                  {project.title}
                </h3>
                <p className="text-primary-foreground/70 text-sm">{project.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-10">
          <a 
            href="#kontak" 
            className="inline-flex items-center gap-2 text-accent font-bold hover:underline"
          >
            Lihat Semua Proyek →
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;
