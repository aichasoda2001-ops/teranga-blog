// TODO(P303) : Étape 3 (chapitre 3).
// Formulaire contrôlé : nom et message, avec validation avant ajout.
// Props attendues : onAjouter (fonction appelée avec le nouveau commentaire).

import { useState } from "react";
export default function CommentaireForm({ onAjouter }) {
  const [nom, setNom] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  function gererSoumission(e) {
    e.preventDefault();

    if (nom.trim() === "" || message.trim() === "") {
      setErreur("Veuillez remplir votre nom et votre commentaire.");
      return;
    }

    const nouveauCommentaire = {
      id: Date.now(),
      name: nom.trim(),
      body: message.trim()
    };

    onAjouter(nouveauCommentaire);

    setNom("");
    setMessage("");
    setErreur("");
  }

  return (
    <form onSubmit={gererSoumission}>
      <h3>Ajouter un commentaire</h3>

      <label htmlFor="nom">Votre nom :</label>
      <input
        id="nom"
        type="text"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Entrez votre nom"
      />

      <label htmlFor="message">Votre commentaire :</label>
      <textarea
        id="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Écrivez votre commentaire..."
      />

      {erreur && <p className="erreur">{erreur}</p>}

      <button type="submit">Publier le commentaire</button>
    </form>
  );
} 
