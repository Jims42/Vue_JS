import {
  createApp,
  ref,
  computed,
  onMounted,
} from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";
import { ApiService } from "./ApiService.js";
import { ConcoursStats } from "./ConcoursStats.js";

createApp({
  setup() {
    const api = new ApiService();

    const erreur = ref(null);
    const tabFiltre = ref([]);
    const tabMoy = ref([]);
    const moyenneGlobale = ref("0,0");
    const meilleureNote = ref({ note: 0, detail: "" });
    const statsGout = ref({ moyenne: "0,0", min: 0, max: 0 });
    const nbEvaluations = ref({ total: 0, nbCandidats: 0, nbJurys: 0 });

    const annee = ref("édition 2026");
    const typeConcour = ref("concours annuel");

    const legende = computed(() => {
      return (
        ConcoursStats.formaterCasse(typeConcour.value) +
        " - " +
        ConcoursStats.formaterCasse(annee.value)
      );
    });

    onMounted(async () => {
      try {
        // 1. On récupère les données avec la classe ApiService
        const data = await api.fetchJson("./data/concours.json");

        // 2. On crée une instance de la classe ConcoursStats
        const stats = new ConcoursStats(data);

        // 3. On remplit les variables réactives pour le HTML
        tabFiltre.value = stats.getCandidatsUniques();
        tabMoy.value = stats.getClassement();
        moyenneGlobale.value = stats.getMoyenneGlobale();
        meilleureNote.value = stats.getMeilleureNote();
        statsGout.value = stats.getStatsGout();
        nbEvaluations.value = stats.getNbEvaluations();
      } catch (err) {
        erreur.value = err.message;
      }
    });

    return {
      erreur,
      tabFiltre,
      tabMoy,
      legende,
      moyenneGlobale,
      meilleureNote,
      statsGout,
      nbEvaluations,
    };
  },
}).mount("#app");
