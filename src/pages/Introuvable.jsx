// TODO(P504) : Étape 5.
// Page 404, affichée pour toute URL inconnue.
import { Link } from "react-router";

export default function Introuvable() {
  return (
    <section className="page-introuvable">
      <h1>404</h1>
      <h2>Page introuvable</h2>
      <p>
        Désolé, la page que vous recherchez n'existe pas.
      </p>
      <Link to="/">
        Retour à l'accueil
      </Link>
    </section>
  );
}

