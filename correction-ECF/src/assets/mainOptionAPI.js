/* ECF Patisserie - Options API avec classes */
import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";
import { ApiService } from "./ApiService.js";
import { ConcoursStats } from "./ConcoursStats.js";

const app = {
  data() {
    return {
      erreur: null,
      tabFiltre: [],
      tabMoy: [],
      moyenneGlobale: "0,0",
      meilleureNote: { note: 0, detail: "" },
      statsGout: { moyenne: "0,0", min: 0, max: 0 },
      nbEvaluations: { total: 0, nbCandidats: 0, nbJurys: 0 },
      annee: "édition 2026",
      typeConcour: "concours annuel",
    };
  },

  computed: {
    legende() {
      return (
        ConcoursStats.formaterCasse(this.typeConcour) +
        " - " +
        ConcoursStats.formaterCasse(this.annee)
      );
    },
  },

  async mounted() {
    try {
      // 1. On récupère les données avec la classe ApiService
      const api = new ApiService();
      const data = await api.fetchJson("./data/concours.json");

      // 2. On crée une instance de la classe ConcoursStats
      const stats = new ConcoursStats(data);

      // 3. On remplit les variables de data() pour le HTML
      this.tabFiltre = stats.getCandidatsUniques();
      this.tabMoy = stats.getClassement();
      this.moyenneGlobale = stats.getMoyenneGlobale();
      this.meilleureNote = stats.getMeilleureNote();
      this.statsGout = stats.getStatsGout();
      this.nbEvaluations = stats.getNbEvaluations();
    } catch (err) {
      this.erreur = err.message;
    }
  },
};

createApp(app).mount("#app");
