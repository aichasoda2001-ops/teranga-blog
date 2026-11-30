import { Link } from "react-router";
import { donneesVisuelles } from "../donnees-visuelles";

export default function ArticleCard({
  article,
  estFavori,
  onBasculerFavori
}) {
  const visuel = donneesVisuelles[article.id] || {
    categorie: "Découverte",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
  };

  return (
    <article className="carte-article">

      <div className="image-article">
        <img
          src={visuel.image}
          alt={visuel.categorie}
          loading="lazy"
        />

        <span className="categorie-article">
          {visuel.categorie}
        </span>
      </div>

      <div className="contenu-article">

        <h2>{article.title}</h2>

        <p>
          {article.body.length > 110
            ? article.body.substring(0, 110) + "..."
            : article.body}
        </p>

        <div className="actions-article">
          <Link to={`/articles/${article.id}`}>
            Lire l'article →
          </Link>

          <button
            type="button"
            onClick={() => onBasculerFavori(article)}
          >
            {estFavori ? "♥ Favori" : "♡ Ajouter"}
          </button>
        </div>

      </div>
    </article>
  );
}