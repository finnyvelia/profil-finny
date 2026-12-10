function Header() {
  const nama = "Finny Velia Ramadani";
  const jabatan = "Information Systems Student";
  const email = "25000016057@webgmail.uad.ac.id";
  const tagline = "Turning Ideas Into Impactful Digital Experiences.";
  const foto = "/finny.jpg.jpeg";

  return (
    <header className="header" id="home">
      <div className="header__top">
        <div>
          <p className="header__name">{nama}</p>
          <p className="header__role">{jabatan}</p>
        </div>
        <a className="header__mail" href={`mailto:${email}`}>
          ✉ {email}
        </a>
      </div>

      <h1 className="header__title">Portfolio</h1>

      <div className="header__intro">
        <h2 className="header__job">{jabatan}</h2>
        <p className="header__tagline">{tagline}</p>
        <span className="header__line" />
      </div>

      <div className="header__photo">
        {foto ? (
          <img src={foto} alt={nama} />
        ) : (
          <div className="photo-placeholder">Foto {nama}</div>
        )}
      </div>
    </header>
  );
}

export default Header;