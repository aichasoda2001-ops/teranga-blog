import { useEffect, useState } from "react";
import { useParams } from "react-router";

import { API_URL } from "../constants";
import { donneesVisuelles } from "../donnees-visuelles";

import EtatRequete from "../components/EtatRequete";
import ListeCommentaires from "../components/ListeCommentaires";
import CommentaireForm from "../components/CommentaireForm";

import { articlesFrancais } from "../donnees-francaises";

export default function Article() {
  const { id } = useParams();

  const [article, setArticle] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  const visuel = donneesVisuelles[id] || {
    categorie: "Découverte",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
  };

  useEffect(() => {
    const controleur = new AbortController();

    async function chargerArticle() {
      try {
        setChargement(true);
        setErreur(null);

        const reponseArticle = await fetch(
          `${API_URL}/posts/${id}`,
          { signal: controleur.signal }
        );

        if (!reponseArticle.ok) {
          throw new Error("Impossible de récupérer cet article.");
        }

        const donneesArticle = await reponseArticle.json();
        setArticle(donneesArticle);

        const reponseCommentaires = await fetch(
          `${API_URL}/posts/${id}/comments`,
          { signal: controleur.signal }
        );

        if (!reponseCommentaires.ok) {
          throw new Error("Impossible de récupérer les commentaires.");
        }

        const donneesCommentaires = await reponseCommentaires.json();
        setCommentaires(donneesCommentaires);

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

    chargerArticle();

    return () => controleur.abort();
  }, [id]);

  function ajouterCommentaire(nouveauCommentaire) {
    setCommentaires((anciens) => [...anciens, nouveauCommentaire]);
  }

  const titre = articlesFrancais[id]?.title || article?.title;
  const contenu = articlesFrancais[id]?.body || article?.body;

  return (
    <main className="page-detail">

      <EtatRequete chargement={chargement} erreur={erreur}>
        {article && (
          <>
            <div className="detail-image">
              <img src={visuel.image} alt={visuel.categorie} />
              <span className="categorie-detail">
                {visuel.categorie}
              </span>
            </div>

            <article className="detail-contenu">
              <span className="numero-article">
                ARTICLE N° {article.id}
              </span>

              <h1>{titre}</h1>

              <p className="texte-article">
                {contenu}
              </p>
            </article>

            <section className="zone-commentaires">
              <h2>Partagez votre avis</h2>

              <ListeCommentaires commentaires={commentaires} />

              <CommentaireForm onAjouter={ajouterCommentaire} />
            </section>
          </>
        )}
      </EtatRequete>

    </main>
  );
}