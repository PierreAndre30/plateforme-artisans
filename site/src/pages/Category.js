import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function renderStars(note) {
  const stars = Math.round(note / 2); // conversion /10 -> /5
  return "★".repeat(stars) + "☆".repeat(5 - stars);
}

function Category() {
  const { id } = useParams();
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3002/artisans/categorie/${id}`)
      .then((res) => res.json())
      .then((data) => setArtisans(data))
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Artisans</h2>

      <div className="row">
        {artisans.map((artisan) => (
          <div key={artisan.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{artisan.nom}</h5>
                <p className="card-text">
                  <strong>Ville :</strong> {artisan.ville}
                  <br />
                  <strong>Métier :</strong> {artisan.specialite}
                </p>

                <Link
                  to={`/artisan/${artisan.id}`}
                  className="btn btn-primary"
                >
                  Voir la fiche
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;
