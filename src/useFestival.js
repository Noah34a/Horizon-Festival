import { useState } from "react";
import concerts from "./concerts.js";

function useFestival() {
  const [jour, setJour] = useState("Samedi");
  const [selection, setSelection] = useState([]);

  const programme = concerts.filter(concert => concert.jour === jour);

  function ajouterConcert(id) {
    setSelection(current =>
      current.includes(id) ? current : [...current, id]
    );
  }

  function retirerConcert(id) {
    setSelection(current => current.filter(item => item !== id));
  }

  function estSelectionne(id) {
    return selection.includes(id);
  }

  function modifierSelection(id) {
    setSelection(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  }

  const mesConcerts = concerts.filter(concert =>
    selection.includes(concert.id)
  );

  return {
    jour,
    setJour,
    programme,
    mesConcerts,
    ajouterConcert,
    retirerConcert,
    estSelectionne,
    modifierSelection
  };
}

export default useFestival;