import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function renderStars(note) {
  const stars = Math.round(note / 2);
  return "★".repeat(stars) + "☆".repeat(5 - stars);
}

function Artisan() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [form, setForm] = useState({
    nom: "",
    email: "",
    message: ""
  });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:3002/artisan/${id}`)
      .then(res => res.json())
      .then(data => setArtisan(data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:3002/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        artisan_id: id
      })
    })
      .then(res => res.json())
      .then(() => {
        setSuccess(true);
        setForm({ nom: "", email: "", message: "" });
      })
      .catch(err => console.error(err));
  };

  if (!artisan) return <p className="text-center mt-5">Chargement…</p>;

  return (
    <div className="container mt-5">
      <h2>{artisan.nom}</h2>
      <p><strong>Métier :</strong> {artisan.specialite}</p>
      <p><strong>Ville :</strong> {artisan.ville}</p>
      <p><strong>Notes :</strong> {renderStars(artisan.notes)}</p>
            <p className="text-warning fs-4 mb-1">
      {renderStars(artisan.note)}
      </p>

      <hr />

      <h4>Contacter cet artisan</h4>

      {success && (
        <div className="alert alert-success">
          Message envoyé avec succès ✅
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-4">
        <div className="mb-3">
          <label className="form-label">Nom</label>
          <input
            type="text"
            name="nom"
            className="form-control"
            value={form.nom}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea
            name="message"
            className="form-control"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-primary">
          Envoyer
        </button>
      </form>
    </div>
  );
}

export default Artisan;
