import React from "react";

// Pastikan file-file gambar ini sudah ada di folder 'public'
const clients = [
  { name: "Vale Indonesia", logo: "/client-vale.png" },
  { name: "PT Antam Tbk", logo: "/client-antam.png" },
  { name: "Kementerian PUPR", logo: "/client-pupr.jpg" },
  { name: "PT IPIP", logo: "/client-ipip.png" },
  { name: "Pemprov Sultra", logo: "/client-sultra.png" },
  { name: "PT OSS", logo: "/client-oss.png" },
];

const ClientsSection = () => {
  return (
    <section className="section-padding bg-background border-y border-border">
      <div className="container-custom">
        {/* Header Section */}
        <div className="text-center mb-12">
          <p className="text-accent font-bold uppercase tracking-wider text-sm mb-3">
            Klien & Partner
          </p>
          <h2 className="text-2xl md:text-3xl font-black text-foreground">
            Dipercaya oleh Perusahaan Terkemuka
          </h2>
        </div>

        {/* Grid Logo Klien */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 flex flex-col items-center justify-center hover:shadow-lg transition-all duration-300 group"
            >
              {/* Wadah Gambar Logo */}
              <div className="w-20 h-20 flex items-center justify-center mb-4 p-2">
                <img
                  src={client.logo}
                  alt={`Logo ${client.name}`}
                  // --- PERUBAHAN ADA DI BARIS INI ---
                  // Saya menghapus 'grayscale' dan 'opacity'.
                  // Sekarang logo tampil dengan warna asli sepenuhnya.
                  className="w-full h-full object-contain"
                />
              </div>
              
              {/* Nama Perusahaan */}
              <p className="text-sm text-muted-foreground text-center font-medium group-hover:text-primary transition-colors">
                {client.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;