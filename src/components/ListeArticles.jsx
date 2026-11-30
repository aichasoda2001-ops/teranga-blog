// TODO(P301) : Étape 3 (chapitre 3).
// Affiche une liste de cartes d'articles.
// Props attendues : articles (tableau), favoris (tableau d'identifiants), onBasculerFavori (fonction).
import ArticleCard from "./ArticleCard";

export default function ListeArticles({
  articles = [],
  favoris = [],
  onBasculerFavori
}) {
  if (articles.length === 0) {
    return (
      <p className="discret">
        Aucun article disponible pour le moment.
      </p>
    );
  }

  return (
    <section className="grille-articles">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          estFavori={favoris.includes(article.id)}
          onBasculerFavori={onBasculerFavori}
        />
      ))}
    </section>
  );
}