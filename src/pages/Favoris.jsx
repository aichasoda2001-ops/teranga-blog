import { Link, useOutletContext } from "react-router";
import ArticleCard from "../components/ArticleCard";

export default function Favoris() {
  const { favoris, basculerFavori } = useOutletContext();

  return (
    <main className="page-favoris">

      <section className="entete-favoris">
        <span className="petit-titre">VOTRE SÉLECTION</span>
        <h1>Mes articles favoris</h1>
        <p>
          Retrouvez ici tous les articles que vous avez
          souhaité conserver.
        </p>

        <div className="compteur-favoris">
          ♥ {favoris.length} article(s) enregistré(s)
        </div>
      </section>

      {favoris.length === 0 ? (
        <section className="favoris-vide">
          <div className="icone-favoris">♡</div>
          <h2>Votre liste est encore vide</h2>
          <p>
            Explorez nos articles et ajoutez ceux que
            vous aimez à vos favoris.
          </p>

          <Link to="/articles">
            Découvrir les articles →
          </Link>
        </section>
      ) : (
        <section className="grille-favoris">
          {favoris.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              estFavori={true}
              onBasculerFavori={basculerFavori}
            />
          ))}
        </section>
      )}

    </main>
  );
}