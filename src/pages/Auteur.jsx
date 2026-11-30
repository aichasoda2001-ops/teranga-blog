import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";

import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";

export default function Auteur() {
  const { id } = useParams();

  const [auteur, setAuteur] = useState(null);
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controleur = new AbortController();

    async function chargerProfil() {
      try {
        setChargement(true);
        setErreur(null);

        const reponseAuteur = await fetch(
          `${API_URL}/users/${id}`,
          { signal: controleur.signal }
        );

        if (!reponseAuteur.ok) {
          throw new Error("Impossible de récupérer cet auteur.");
        }

        const donneesAuteur = await reponseAuteur.json();
        setAuteur(donneesAuteur);

        const reponseArticles = await fetch(
          `${API_URL}/posts?userId=${id}`,
          { signal: controleur.signal }
        );

        if (!reponseArticles.ok) {
          throw new Error("Impossible de récupérer ses articles.");
        }

        const donneesArticles = await reponseArticles.json();
        setArticles(donneesArticles);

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

    chargerProfil();

    return () => controleur.abort();
  }, [id]);

  return (
    <main className="profil-auteur">

      <EtatRequete chargement={chargement} erreur={erreur}>
        {auteur && (
          <>
            <section className="banniere-auteur">

              <div className="avatar-profil">
                {auteur.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <span className="petit-titre">NOTRE AUTEUR</span>
                <h1>{auteur.name}</h1>
                <p>@{auteur.username}</p>
              </div>

            </section>

            <section className="informations-auteur">
              <h2>À propos de l'auteur</h2>

              <p>
                Bienvenue sur le profil de {auteur.name}.
                Découvrez ses informations et ses publications
                sur Teranga Blog.
              </p>

              <p><strong>Email :</strong> {auteur.email}</p>
              <p><strong>Téléphone :</strong> {auteur.phone}</p>
              <p>
                <strong>Entreprise :</strong> {auteur.company.name}
              </p>
            </section>

            <section className="publications-auteur">
              <h2>Ses publications</h2>

              <p>
                {articles.length} article(s) publié(s)
              </p>

              {articles.length === 0 ? (
                <p>Aucun article publié pour le moment.</p>
              ) : (
                <div className="grille-auteurs">
                  {articles.map((article) => (
                    <article
                      className="carte-article"
                      key={article.id}
                    >
                      <h3>{article.title}</h3>

                      <p>
                        {article.body.substring(0, 100)}...
                      </p>

                      <Link to={`/articles/${article.id}`}>
                        Lire l'article →
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </section>

          </>
        )}
      </EtatRequete>

    </main>
  );
}