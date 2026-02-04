import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-white border-bottom py-4">
      <div className="container text-center">

        {/* LOGO TEXTE */}
        <h1 className="fw-bold mb-1">
          Trouve ton artisan !
        </h1>

        <p className="mb-0 text-primary fw-semibold">
          Avec la région
        </p>

        <p className="fs-4 text-primary fw-bold mb-4">
          Auvergne-Rhône-Alpes
        </p>

        {/* NAVIGATION */}
        <nav className="d-flex justify-content-center gap-4">
          <Link to="/" className="text-decoration-none">
            Accueil
          </Link>
          <Link to="/category/1" className="text-decoration-none">
            Bâtiment
          </Link>
          <Link to="/category/2" className="text-decoration-none">
            Alimentation
          </Link>
          <Link to="/category/3" className="text-decoration-none">
            Services
          </Link>
          <Link to="/category/4" className="text-decoration-none">
            Fabrication
          </Link>
        </nav>

      </div>
    </header>
  );
}

export default Header;
