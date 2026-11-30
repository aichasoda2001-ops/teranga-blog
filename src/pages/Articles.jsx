import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";

import { API_URL } from "../constants";
import ArticleCard from "../components/ArticleCard";
import BarreRecherche from "../components/BarreRecherche";
import EtatRequete from "../components/EtatRequete";
import { donneesVisuelles } from "../donnees-visuelles";

export default function Articles() {
  const [recherche, setRecherche] = useState("");
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [categorie, setCategorie] = useState("Toutes");

  const { favoris, basculerFavori } = useOutletContext();

  useEffect(() => {
    const controleur = new AbortController();

    async function chargerArticles() {
      try {
        setChargement(true);
        setErreur(null);

        const reponse = await fetch(
          `${API_URL}/posts?_limit=12`,
          { signal: controleur.signal }
        );

        if (!reponse.ok) {
          throw new Error("Impossible de récupérer les articles.");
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

  // Recherche et filtrage des articles
  const articlesFiltres = articles.filter((article) => {
    const correspondRecherche = article.title
      .toLowerCase()
      .includes(recherche.toLowerCase());

    const categorieArticle =
      donneesVisuelles[article.id]?.categorie || "Découverte";

    const correspondCategorie =
      categorie === "Toutes" ||
      categorieArticle === categorie;

    return correspondRecherche && correspondCategorie;
  });

  return (
    <main>
      <h1>Tous nos articles</h1>

      <BarreRecherche
        recherche={recherche}
        onChangerRecherche={setRecherche}
      />

      <div className="filtre-categories">
        <label htmlFor="categorie">
          Filtrer par catégorie :
        </label>

        <select
          id="categorie"
          value={categorie}
          onChange={(e) => setCategorie(e.target.value)}
        >
          <option value="Toutes">Toutes les catégories</option>
          <option value="Culture">Culture</option>
          <option value="Éducation">Éducation</option>
          <option value="Technologie">Technologie</option>
          <option value="Entrepreneuriat">Entrepreneuriat</option>
          <option value="Innovation">Innovation</option>
          <option value="Société">Société</option>
          <option value="Voyage">Voyage</option>
          <option value="Développement">Développement</option>
          <option value="Numérique">Numérique</option>
          <option value="Actualité">Actualité</option>
          <option value="Inspiration">Inspiration</option>
          <option value="Lifestyle">Lifestyle</option>
        </select>
      </div>

      <EtatRequete chargement={chargement} erreur={erreur}>
        <section>
          {articlesFiltres.length > 0 ? (
            articlesFiltres.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                estFavori={favoris.some(
                  (f) => f.id === article.id
                )}
                onBasculerFavori={basculerFavori}
              />
            ))
          ) : (
            <p>Aucun article trouvé.</p>
          )}
        </section>
      </EtatRequete>
    </main>
  );
}