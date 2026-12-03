import useFestival from "./useFestival.js";
import "./App.css";

function App() {
  const {
    jour,
    setJour,
    programme,
    mesConcerts,
    estSelectionne,
    modifierSelection
  } = useFestival();

  return (
    <main>
      <header>
        <div>2 jours - 3 scènes</div>
        <h1>HORIZON</h1>
        <div>Festival de musique</div>
      </header>

      <nav className="jours">
        <button
          className={jour === "Samedi" ? "actif" : ""}
          onClick={() => setJour("Samedi")}
        >
          Samedi
        </button>

        <button
          className={jour === "Dimanche" ? "actif" : ""}
          onClick={() => setJour("Dimanche")}
        >
          Dimanche
        </button>
      </nav>

      <h2>Programme - {jour}</h2>

      {programme.map(concert => (
        <article className="concert" key={concert.id}>
          <div className="infos">
            <strong>{concert.getHoraire()}</strong>
            <span>Scène {concert.scene}</span>
          </div>

          <div className="artiste">
            <div>
              <h3>{concert.artiste}</h3>
             <div>{concert.style}</div>
          </div>

          <button onClick={() => modifierSelection(concert.id)}>
             {estSelectionne(concert.id) ? "Retirer" : "Ajouter"}
          </button>
        </div>
  </article>
))}

      <h2>Ma sélection ({mesConcerts.length})</h2>

      {mesConcerts.map(concert => (
        <article className="concert" key={concert.id}>
          <div className="infos">
            <strong>{concert.getHoraire()}</strong>
            <span>Scène {concert.scene}</span>
          </div>

          <div className="artiste">
            <div>
              <h3>{concert.artiste}</h3>
              <div>{concert.style}</div>
              <div>{concert.jour}</div>
            </div>

            <button onClick={() => modifierSelection(concert.id)}>
               Retirer
            </button>
          </div>
        </article>
      ))}
    </main>
  );
}

export default App;