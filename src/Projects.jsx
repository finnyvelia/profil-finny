
function Projects() {
  const projects = [
    {
      id: 1,
      title: "Website Profil Pribadi",
      description: "Membuat website sederhana untuk memperkenalkan diri menggunakan HTML, CSS, dan React.",
      status: "Selesai"
    },
    {
      id: 2,
      title: "Database Mahasiswa",
      description: "Membuat database untuk menyimpan dan mengelola data mahasiswa menggunakan MySQL.",
      status: "Dalam Proses"
    },
    {
      id: 3,
      title: "Desain UI/UX",
      description: "Membuat rancangan tampilan antarmuka aplikasi yang sederhana dan mudah digunakan.",
      status: "Dalam Proses"
    }
  ];

  return (
    <section className="projects" id="projects">
      <p className="section-label">MY WORK</p>

      <h2>My Projects</h2>

      <p>Beberapa proyek yang pernah dan sedang saya pelajari.</p>

      <div className="project-list">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span className="project-status">
              {project.status === "Selesai"
                ? "✓ Selesai"
                : "⏳ Dalam Proses"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
