import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";

export default function Connexion() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");

  const { connecter, estConnecte } = useOutletContext();
  const navigate = useNavigate();

  function gererConnexion(e) {
    e.preventDefault();
    setErreur("");

    if (!email.trim() || !motDePasse.trim()) {
      setErreur("Veuillez remplir tous les champs.");
      return;
    }

    connecter(email);
    navigate("/mon-espace");
  }

  if (estConnecte) {
    return (
      <main className="page-connexion">
        <section className="carte-connexion">
          <h1>Vous êtes déjà connecté(e).</h1>
          <button onClick={() => navigate("/mon-espace")}>
            Accéder à mon espace
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="page-connexion">
      <section className="carte-connexion">
        <h1>Bienvenue sur Teranga Blog</h1>
        <p>Connectez-vous pour accéder à votre espace.</p>

        <form onSubmit={gererConnexion}>
          <label htmlFor="email">Adresse e-mail</label>
          <input
            id="email"
            type="email"
            placeholder="exemple@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="motDePasse">Mot de passe</label>
          <input
            id="motDePasse"
            type="password"
            placeholder="Votre mot de passe"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
          />

          {erreur && <p className="erreur">{erreur}</p>}

          <button type="submit">Se connecter</button>
        </form>
      </section>
    </main>
  );
}