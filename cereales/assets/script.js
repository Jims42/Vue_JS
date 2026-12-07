import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";

const app = {
  data() {
    return {
      erreur: null,
      myData: [],
      nutri: ["A", "B", "C", "D", "E"],
      titreTh: [
        "id",
        "nom",
        "calories",
        "proteïnes",
        "sel",
        "fibres",
        "glucides",
        "sucre",
        "potassium",
        "vitamines",
        "évaluation",
        "ns",
        "del",
      ],
    };
  },
  mounted() {
    fetch("./assets/cereales.json")
      .then((response) => {
        return response.json();
      })
      .then((response) => {
        this.myData = response.data;
      })
      .catch((err) => {
        this.erreur = err.message;
      });
  },
  methods: {
    afficher() {
      console.log(this.myData);
    },
  },
};
createApp(app).mount("#app");
