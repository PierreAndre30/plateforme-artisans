import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [categories, setCategories] = useState([]);

  const icons = {
    "Bâtiment": "bi-house-door",
    "Alimentation": "bi-basket",
    "Services": "bi-tools",
    "Fabrication": "bi-hammer"
  };

  useEffect(() => {
    fetch("http://localhost:3002/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-3">
        Plateforme des artisans de la région
      </h1>

      <p className="text-center mb-5">
        Trouvez facilement un artisan local par catégorie et contactez-le
        directement.
      </p>

      <div className="row">
        {categories.map((cat) => (
          <div className="col-md-3 mb-4" key={cat.id}>
            <div className="card h-100 shadow-sm text-center">
              <div className="card-body d-flex flex-column">

                {/* Icône */}
                <i
                  className={`bi ${icons[cat.nom]} mb-3`}
                  style={{ fontSize: "2.5rem", color: "#0d6efd" }}
                ></i>

                <h5 className="card-title">{cat.nom}</h5>

                <p className="card-text">
                  Découvrez les artisans spécialisés en {cat.nom.toLowerCase()}.
                </p>

                <Link
                  to={`/category/${cat.id}`}
                  className="btn btn-primary mt-auto"
                >
                  Voir les artisans
                </Link>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
