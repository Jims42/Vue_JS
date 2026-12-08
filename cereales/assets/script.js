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
      selectedNutri: [],
      searchQuery: "",
      selectedCategory: "Tous",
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
    resultNutri(rating) {
      const pourcentage = Number(rating);
      if (isNaN(pourcentage)) {
        return "";
      }
      if (pourcentage >= 80) {
        return this.nutri[0];
      }
      if (pourcentage >= 70) {
        return this.nutri[1];
      }
      if (pourcentage >= 55) {
        return this.nutri[2];
      }
      if (pourcentage >= 35) {
        return this.nutri[3];
      }
      return this.nutri[4];
    },
    nutriColor(status) {
      if (status === "A") {
        return "nutri-A";
      }
      if (status === "B") {
        return "nutri-B";
      }
      if (status === "C") {
        return "nutri-C";
      }
      if (status === "D") {
        return "nutri-D";
      }
      if (status === "E") {
        return "nutri-E";
      }
    },
    tabId(id) {
      if (id) {
        return "idTab";
      }
    },
    supprimerLigne(id) {
      this.myData = this.myData.filter((article) => article.id !== id);
    },
  },
  computed: {
    filteredData() {
      return this.myData.filter((article) => {
        // if (this.selectedNutri.length === 0) {
        //   return this.myData;
        // }
        // return this.myData.filter((article) => {
        const score = this.resultNutri(article.rating);
        const matchNutri =
          this.selectedNutri.length === 0 || this.selectedNutri.includes(score);
        // return this.selectedNutri.includes(score);

        const nomCereale = (article.name || article.nom || "").toLowerCase();
        const recherche = this.searchQuery.toLowerCase().trim();
        const matchSearch = nomCereale.includes(recherche);

        let matchCategory = true;

        const sucre = Number(article.sugars ?? article.sucre);
        const sel = Number(article.sodium ?? article.sel);
        const vitamines = Number(article.vitamins ?? article.vitamines);
        const fibres = Number(article.fiber ?? article.fibres);

        if (this.selectedCategory === "sans-sucre") {
          matchCategory = sucre < 1;
          console.log("sucre" + matchCategory);
        } else if (this.selectedCategory === "pauvre-sel") {
          matchCategory = sel < 50;
          console.log("sel" + matchCategory);
        } else if (this.selectedCategory === "boost") {
          matchCategory = vitamines >= 25 && fibres >= 10;
          console.log("fibre" + matchCategory);
        }

        return matchNutri && matchSearch && matchCategory;
      });
    },
  },
};
createApp(app).mount("#app");
