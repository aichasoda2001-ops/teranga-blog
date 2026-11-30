// TODO(P302) : Étape 3 (chapitre 3).
// Champ de recherche contrôlé.
// Props attendues : valeur (texte), onChangement (fonction).
export default function BarreRecherche({ recherche, onChangerRecherche }) {
  return (
    <div className="barre-recherche">
      <label htmlFor="recherche">Rechercher un article :</label>

      <input
        id="recherche"
        type="text"
        placeholder="Tapez le titre d'un article..."
        value={recherche}
        onChange={(e) => onChangerRecherche(e.target.value)}
      />
    </div>
  );
}

