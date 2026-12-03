class Concert {
  constructor(id, artiste, style, scene, jour, debut, fin) {
    this.id = id;
    this.artiste = artiste;
    this.style = style;
    this.scene = scene;
    this.jour = jour;
    this.debut = debut;
    this.fin = fin;
  }

  getHoraire() {
    return `${this.debut} - ${this.fin}`;
  }
}

export default Concert; 