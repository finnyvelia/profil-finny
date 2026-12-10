const skills = [
  "HTML & CSS",
  "React",
  "JavaScript",
  "Database MySQL",
  "Desain UI/UX",
  "Pemrograman",
  "Analisis Sistem",
  "Problem Solving",
];

const education = [
  {
    title: "S1 Sistem Informasi",
    year: "Sedang berjalan",
    desc: "Universitas Ahmad Dahlan",
  },
];

const facts = [
  { label: "Kampus", value: "Universitas Ahmad Dahlan" },
  { label: "Jurusan", value: "Sistem Informasi" },
  { label: "Fokus", value: "Web, Database, UI/UX" },
  { label: "Status", value: "Mahasiswa aktif" },
];

function About() {
  return (
    <section className="about" id="about">
      <div className="about-top">
        <div className="about-text">
          <h2>About <span>Me</span></h2>
          <p>
            Saya Finny Velia Ramadani, mahasiswa Sistem Informasi di
            Universitas Ahmad Dahlan. Saya tertarik dengan teknologi,
            pemrograman, dan pengembangan sistem informasi.
          </p>
          <p>
            Saya terus belajar membuat website, mengelola database, dan
            merancang tampilan aplikasi yang mudah digunakan.
          </p>
        </div>

        <div className="about-facts">
          <p className="label-red">Quick Facts</p>
          <dl>
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="about-bottom">
        <div className="about-skills">
          <p className="label-red">Personal</p>
          <h2>Skills</h2>
          <ul className="skill-list">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>

        <div className="about-edu">
          <p className="label-red">Education</p>
          <ul className="timeline">
            {education.map((item) => (
              <li key={item.title}>
                <div className="timeline-head">
                  <strong>{item.title}</strong>
                  <span>{item.year}</span>
                </div>
                <p>{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;