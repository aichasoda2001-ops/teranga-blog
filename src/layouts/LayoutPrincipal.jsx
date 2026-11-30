import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

export default function LayoutPrincipal() {
  const [favoris, setFavoris] = useState([]);
  const [estConnecte, setEstConnecte] = useState(false);
  const [utilisateur, setUtilisateur] = useState("");

  function basculerFavori(article) {
    setFavoris((anciensFavoris) => {
      const existe = anciensFavoris.some(
        (favori) => favori.id === article.id
      );

      if (existe) {
        return anciensFavoris.filter(
          (favori) => favori.id !== article.id
        );
      }

      return [...anciensFavoris, article];
    });
  }

  function connecter(email) {
    setUtilisateur(email);
    setEstConnecte(true);
  }

  function deconnecter() {
    setUtilisateur("");
    setEstConnecte(false);
  }

  return (
    <div className="site">
      <header>
        <nav>
          <Link to="/">
            <img
              src="/logo-teranga-blog.png"
              alt="Logo Teranga Blog"
              width="60"
            />
          </Link>

          <NavLink to="/">Accueil</NavLink>
          <NavLink to="/articles">Articles</NavLink>
          <NavLink to="/auteurs">Auteurs</NavLink>
          <NavLink to="/favoris">
            Favoris ({favoris.length})
          </NavLink>
          <NavLink to="/connexion">Connexion</NavLink>
          <NavLink to="/mon-espace">Mon espace</NavLink>
        </nav>
      </header>

      <div className="contenu-principal">
        <Outlet
          context={{
            favoris,
            basculerFavori,
            estConnecte,
            utilisateur,
            connecter,
            deconnecter
          }}
        />
      </div>

      <footer className="pied-page">
        <div className="footer-contenu">
          <div className="footer-identite">
            <Link to="/">
              <img
                src="/logo-teranga-blog.png"
                alt="Logo Teranga Blog"
              />
            </Link>
            <h2>Teranga Blog</h2>
            <p>Le Sénégal a tant d'histoires à raconter.</p>
          </div>

          <div className="footer-liens">
            <h3>Navigation</h3>
            <Link to="/">Accueil</Link>
            <Link to="/articles">Articles</Link>
            <Link to="/auteurs">Auteurs</Link>
            <Link to="/favoris">Favoris</Link>
            <Link to="/connexion">Connexion</Link>
          </div>

          <div className="footer-contact">
            <h3>À propos</h3>
            <p>
              Un espace de découverte, de partage
              et d'inspiration autour du Sénégal.
            </p>
          </div>
        </div>

        <div className="footer-bas">
          <p>
            © {new Date().getFullYear()} Teranga Blog.
            Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}