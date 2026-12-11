import { useState, useEffect } from "react";

const projects = [
  {
    id: 1,
    title: "Website Profil Pribadi",
    description: "Membuat website sederhana untuk memperkenalkan diri menggunakan HTML, CSS, dan React.",
    status: "Selesai",
    detail: "Website profil ini dibuat dengan React dan terdiri dari komponen Header, About, dan Projects. Tampilannya responsif dan bertema hitam-merah.",
    tools: ["HTML", "CSS", "React"],
    link: "https://github.com/finnyvelia/profil-finny",
  },
  {
    id: 2,
    title: "Database Mahasiswa",
    description: "Membuat database untuk menyimpan dan mengelola data mahasiswa menggunakan MySQL.",
    status: "Dalam Proses",
    detail: "Perancangan database untuk menyimpan data mahasiswa, mulai dari tabel, relasi antar tabel, sampai query untuk mengelola datanya.",
    tools: ["MySQL"],
    link: "",
  },
  {
    id: 3,
    title: "Desain UI/UX",
    description: "Membuat rancangan tampilan antarmuka aplikasi yang sederhana dan mudah digunakan.",
    status: "Dalam Proses",
    detail: "Merancang tampilan aplikasi yang sederhana dan nyaman dipakai, mulai dari sketsa layout sampai prototipe.",
    tools: ["Wireframe", "Prototype"],
    link: "",
  },
];

function Projects() {
  const [selected, setSelected] = useState(null);

  // Tutup jendela detail dengan tombol Esc
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const statusLabel = (status) =>
    status === "Selesai" ? "✓ Selesai" : "⏳ Dalam Proses";

  return (
    <section className="projects" id="projects">
      <p className="section-label">MY WORK</p>

      <h2>My Projects</h2>

      <p>Beberapa proyek yang pernah dan sedang saya pelajari.</p>

      <div className="project-list">
        {projects.map((project) => (
          <button
            type="button"
            className="project-card"
            key={project.id}
            onClick={() => setSelected(project)}
          >
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-footer">
              <span className="project-status">{statusLabel(project.status)}</span>
              <span className="project-hint">Lihat detail →</span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup"
              onClick={() => setSelected(null)}
            >
              ×
            </button>

            <p className="section-label">PROJECT</p>
            <h3 className="modal-title">{selected.title}</h3>
            <span className="project-status">{statusLabel(selected.status)}</span>

            <p className="modal-detail">{selected.detail}</p>

            <ul className="modal-tools">
              {selected.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>

            {selected.link && (
              <a
                className="modal-link"
                href={selected.link}
                target="_blank"
                rel="noreferrer"
              >
                Buka Proyek →
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;