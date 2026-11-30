import { useEffect, useState } from "react";
import { useOutletContext, Link } from "react-router";

import { API_URL } from "../constants";
import ArticleCard from "../components/ArticleCard";
import EtatRequete from "../components/EtatRequete";

export default function Accueil() {
  const { favoris, basculerFavori } = useOutletContext();

  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controleur = new AbortController();

    async function chargerArticles() {
      try {
        setChargement(true);
        setErreur(null);

        const reponse = await fetch(
          `${API_URL}/posts?_limit=6`,
          { signal: controleur.signal }
        );

        if (!reponse.ok) {
          throw new Error("Impossible de charger les articles.");
        }

        const donnees = await reponse.json();
        setArticles(donnees);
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

    chargerArticles();

    return () => controleur.abort();
  }, []);

  return (
    <main className="accueil">

      <section className="hero">
        <div className="hero-contenu">
          <span className="hero-etiquette">
            BIENVENUE SUR TERANGA BLOG
          </span>

          <h1>
            Le Sénégal a tant
            <br />
            d'histoires à raconter.
          </h1>

          <p>
            Découvrez, partagez et explorez des articles
            autour de la culture, de l'éducation,
            de l'entrepreneuriat et du numérique.
          </p>

          <div className="hero-actions">
            <Link to="/articles" className="bouton-hero">
              Découvrir les articles
            </Link>

            <Link to="/auteurs" className="lien-hero">
              Découvrir nos auteurs →
            </Link>
          </div>
        </div>

        <div className="hero-decoration">
          <span>TERANGA</span>
          <span>PARTAGE</span>
          <span>INSPIRATION</span>
        </div>
      </section>

      <section className="presentation">
        <span className="petit-titre">NOTRE UNIVERS</span>
        <h2>Un espace pour apprendre et partager</h2>
        <p>
          Teranga Blog est votre espace de découverte,
          d'information et de partage d'idées.
          Ensemble, valorisons les connaissances et les
          initiatives qui font avancer notre société.
        </p>
      </section>

      <section className="articles-accueil">
        <div className="titre-section">
          <div>
            <span className="petit-titre">À DÉCOUVRIR</span>
            <h2>Nos derniers articles</h2>
          </div>

          <Link to="/articles">Voir tous les articles →</Link>
        </div>

        <EtatRequete chargement={chargement} erreur={erreur}>
          <section>
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                estFavori={favoris.some(
                  (f) => f.id === article.id
                )}
                onBasculerFavori={basculerFavori}
              />
            ))}
          </section>
        </EtatRequete>
      </section>

    </main>
  );
}