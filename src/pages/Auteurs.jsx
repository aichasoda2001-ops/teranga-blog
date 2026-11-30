import { useEffect, useState } from "react";
import { Link } from "react-router";

import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";

export default function Auteurs() {
  const [auteurs, setAuteurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controleur = new AbortController();

    async function chargerAuteurs() {
      try {
        setChargement(true);
        setErreur(null);

        const reponse = await fetch(`${API_URL}/users`, {
          signal: controleur.signal
        });

        if (!reponse.ok) {
          throw new Error("Impossible de récupérer les auteurs.");
        }

        const donnees = await reponse.json();
        setAuteurs(donnees);

      } catch (erreur) {
        if (erreur.name !== "AbortError") {
          setErreur(erreur.message);
        }
      } finally {
        if (!controleur.signal.aborted) {
          setChargement(false);
        }
      }
    }

    chargerAuteurs();

    return () => controleur.abort();
  }, []);

  return (
    <main className="page-auteurs">

      <div className="entete-auteurs">
        <span className="petit-titre">NOTRE COMMUNAUTÉ</span>
        <h1>Découvrez nos auteurs</h1>
        <p>
          Rencontrez les personnes qui partagent leurs
          connaissances, leurs idées et leurs expériences
          sur Teranga Blog.
        </p>
      </div>

      <EtatRequete chargement={chargement} erreur={erreur}>
        <section className="grille-auteurs">
          {auteurs.map((auteur) => (
            <article className="carte-auteur" key={auteur.id}>

              <div className="avatar-auteur">
                {auteur.name.charAt(0).toUpperCase()}
              </div>

              <h2>{auteur.name}</h2>

              <span className="pseudo-auteur">
                @{auteur.username}
              </span>

              <p>{auteur.email}</p>

              <Link to={`/auteurs/${auteur.id}`}>
                Voir le profil →
              </Link>

            </article>
          ))}
        </section>
      </EtatRequete>

    </main>
  );
}