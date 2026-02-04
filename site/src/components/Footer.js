function Footer() {
  return (
    <footer className="bg-light p-4 mt-5 border-top">
      <div className="container">
        <ul className="nav mb-3">
          <li className="nav-item">
            <button className="nav-link btn btn-link">Mentions légales</button>
          </li>
          <li className="nav-item">
            <button className="nav-link btn btn-link">Données personnelles</button>
          </li>
          <li className="nav-item">
            <button className="nav-link btn btn-link">Accessibilité</button>
          </li>
          <li className="nav-item">
            <button className="nav-link btn btn-link">Cookies</button>
          </li>
        </ul>

        <p className="mb-0">
          101 cours Charlemagne – CS 20033 – 69269 LYON CEDEX 02<br />
          France – +33 (0)4 26 73 40 00
        </p>
      </div>
    </footer>
  );
}

export default Footer;
