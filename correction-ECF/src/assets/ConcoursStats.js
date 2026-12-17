export class ConcoursStats {
  constructor(donneesBrutes) {
    this.donnees = donneesBrutes;
  }

  // Petite méthode utilitaire interne pour formater la casse
  static formaterCasse(texte) {
    if (!texte) return "";
    return texte.charAt(0).toUpperCase() + texte.slice(1).toLowerCase();
  }

  // Retourne les 6 candidats uniques pour les cartes
  getCandidatsUniques(juryReference = "Hélène Mercier") {
    return this.donnees
      .filter((item) => item.jury === juryReference)
      .map((item) => ({
        candidate: item.candidate,
        pastry: item.pastry,
        image: "./data/" + item.image,
      }));
  }

  // Retourne le classement trié avec les moyennes par critère
  getClassement() {
    const candidats = this.getCandidatsUniques();

    const resultat = candidats.map((candidatUnique) => {
      const les4Notes = this.donnees.filter(
        (ligne) => ligne.candidate === candidatUnique.candidate
      );

      const notesTaste = les4Notes.map((l) => l.taste);
      const notesPresentation = les4Notes.map((l) => l.presentation);
      const notesOriginality = les4Notes.map((l) => l.originality);

      const moyTasteBrut =
        notesTaste.reduce((acc, n) => acc + n, 0) / notesTaste.length;
      const moyPresBrut =
        notesPresentation.reduce((acc, n) => acc + n, 0) /
        notesPresentation.length;
      const moyOrigBrut =
        notesOriginality.reduce((acc, n) => acc + n, 0) /
        notesOriginality.length;

      const moyGenerale = Number(
        ((moyTasteBrut + moyPresBrut + moyOrigBrut) / 3).toFixed(1)
      );

      return {
        candidate: candidatUnique.candidate,
        pastry: candidatUnique.pastry,
        grades: [
          Number(moyTasteBrut.toFixed(1)),
          Number(moyPresBrut.toFixed(1)),
          Number(moyOrigBrut.toFixed(1)),
        ],
        moyenneGenerale: moyGenerale,
        image: candidatUnique.image,
      };
    });

    // Tri décroissant sur la moyenne générale
    return resultat.sort((a, b) => b.moyenneGenerale - a.moyenneGenerale);
  }

  // Stat 1 : Moyenne générale sur les 24 évaluations
  getMoyenneGlobale() {
    if (this.donnees.length === 0) return "0,0";
    const somme = this.donnees.reduce(
      (acc, item) => acc + item.taste + item.presentation + item.originality,
      0
    );
    const nbNotes = this.donnees.length * 3;
    return (somme / nbNotes).toFixed(1).replace(".", ",");
  }

  // Stat 2 : Meilleure note
  getMeilleureNote() {
    if (this.donnees.length === 0) return { note: 0, detail: "" };
    let max = 0;
    let candidat = "";
    this.donnees.forEach((item) => {
      if (item.taste > max) {
        max = item.taste;
        candidat = item.candidate;
      }
      if (item.presentation > max) {
        max = item.presentation;
        candidat = item.candidate;
      }
      if (item.originality > max) {
        max = item.originality;
        candidat = item.candidate;
      }
    });
    return {
      note: max,
      detail: "Goût & Originalité — " + candidat,
    };
  }

  // Stat 3 : Moyenne Goût et écart min/max
  getStatsGout() {
    if (this.donnees.length === 0) return { moyenne: "0,0", min: 0, max: 0 };
    const notesGout = this.donnees.map((item) => item.taste);
    const somme = notesGout.reduce((acc, n) => acc + n, 0);
    return {
      moyenne: (somme / notesGout.length).toFixed(1).replace(".", ","),
      min: Math.min(...notesGout),
      max: Math.max(...notesGout),
    };
  }

  // Stat 4 : Nombre d'évaluations, candidats et jurys
  getNbEvaluations() {
    const jurysUniques = new Set(this.donnees.map((item) => item.jury));
    return {
      total: this.donnees.length,
      nbCandidats: this.getCandidatsUniques().length,
      nbJurys: jurysUniques.size,
    };
  }
}
