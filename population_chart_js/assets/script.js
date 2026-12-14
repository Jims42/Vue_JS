import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";

const app = {
  data() {
    return {
      myData: [],
      erreur: null,
      chartInstance: null,
      startOld: 1950,
      endOld: 2000,
      startYoung: 2012,
      endYoung: 2022,
      oldPop: [],
      oldNai: [],
      youngPop: [],
      youngNai: [],
    };
  },
  mounted() {
    fetch("./assets/population.json")
      .then((response) => {
        return response.json();
      })
      .then((response) => {
        this.myData = response;
        this.choixPeriode('old');
        // this.graphOldPopulation(old);
        // this.graphOldNaissance();
        // this.graphYoungPopulation();
        // this.graphYoungNaissance();
      })
      .catch((err) => {
        this.erreur = err.message;
      });
  },
  methods: {
    filtreAnnee(debut, fin) {
      const rawData = Array.isArray(this.myData) ? this.myData : [this.myData];
      return rawData.filter((item) => item.annee >= debut && item.annee <= fin);
    },
    choixPeriode(periode){
      
      if(periode==='old'){this.oldPop = this.filtreAnnee(this.startOld, this.endOld);}
      
    if (periode==='young') {this.youngPop = this.filtreAnnee(this.startYoung, this.endYoung);}
    this.choixPeriode('old');
    this.choixPeriode('young');
  
  },
  calculDiff(donnee){
      const diff=[0];
      for (let i = 0; i < donnee.length - 1; i++) {
        let difference =
          donnee[i + 1].population - donnee[i].population;
        console.log(difference);
       diff.push(difference);
      }
      return diff;
    },
  calculDiff(donnees) {
      // Exemple : différence d'une année sur l'autre
      return donnees.map((item, index) => {
        if (index === 0) return 0;
        return item.population - donnees[index - 1].population;
      });
    },
  graphOldPopulation1(){

    if(this.chartOld){
        this.chartOld.destroy();
      }
      if(this.chartYoung){
        this.chartYoung.destroy();
      }

    const labels = this.oldPop.map((item) => item.annee);   
  const populations = this.oldPop.map((item) => item.population);

  const labelsNai = this.oldPop.map((item) => item.annee);
      const naissances = this.oldPop.map((item) => item.naissances);
      const diff =this.calculDiff(this.oldPop)
      console.log(diff);
      
      new chartOld(this.$refs.pop, {
        data: {
          labels: labels,
          datasets: [
            {
              type: "bar",
              label: "Population (Barres)",
              data: populations,
              backgroundColor: "rgba(54, 162, 235, 0.5)",
            },
            {
              type: "line",
              label: "Population (Ligne)",
              data: populations,
              borderColor: "rgb(255, 99, 132)",
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: false,
            },
          },
          maintainAspectRatio:true,
        },
        data: {
          labels: labelsNai,
          datasets: [
            {
              type: "bar",
              label: "Naissances (Barres)",
              data: naissances,
              backgroundColor: "rgba(54, 162, 235, 0.5)",
            },
            {
              type: "line",
              label: "Difference de population (Ligne)",
              data: diff,
              borderColor: "rgb(255, 99, 132)",
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: false,
            },
          },
        },
      });
  },
  partieAvantXX(){
    this.oldPop = this.filtreAnnee(this.startOld, this.endOld);
  },
    partieApresXX(){
      this.youngPop = this.filtreAnnee(this.startYoung, this.endYoung);
    },
    graphOldPopulation() {
      // const ctx = document.getElementById("myChartOldPopulation");

      this.oldPop = this.filtreAnnee(this.startOld, this.endOld);

      const labels = this.oldPop.map((item) => item.annee);
      console.log(labels);
      const populations = this.oldPop.map((item) => item.population);
      console.log(populations);

      


      new Chart(this.$refs.pop, {
        data: {
          labels: labels,type:'anciens',
          datasets: [
            {
              type: "bar",
              label: "Population (Barres)",
              data: populations,
              backgroundColor: "rgba(54, 162, 235, 0.5)",
            },
            {
              type: "line",
              label: "Population (Ligne)",
              data: populations,
              borderColor: "rgb(255, 99, 132)",
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: false,
            },
          },
          maintainAspectRatio:true,
        },
      });
    },
    graphOldNaissance() {
      const naiss = document.getElementById("myChartOldNaissance");

      this.oldNai = this.filtreAnnee(this.startOld, this.endOld);

      const labels = this.oldNai.map((item) => item.annee);

      const naissances = this.oldNai.map((item) => item.naissances);

      const diff =this.calculDiff(this.oldNai)
      console.log(diff);

      new Chart(naiss, {
        data: {
          labels: labels,type:'anciens',
          datasets: [
            {
              type: "bar",
              label: "Naissances (Barres)",
              data: naissances,
              backgroundColor: "rgba(54, 162, 235, 0.5)",
            },
            {
              type: "line",
              label: "Difference de population (Ligne)",
              data: diff,
              borderColor: "rgb(255, 99, 132)",
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: false,
            },
          },
        },
      });
    },
    graphYoungPopulation(){
        // const ctx2 = document.getElementById("myChartYoungPopulation");

      this.youngPop = this.filtreAnnee(this.startYoung, this.endYoung);

      const labels = this.youngPop.map((item) => item.annee);
      const populations = this.youngPop.map((item) => item.population);

      new Chart(this.$refs.yougPop, {
        data: {
          labels: labels,type:'jeunes',
          datasets: [
            {
              type: "bar",
              label: "Population (Barres)",
              data: populations,
              backgroundColor: "rgba(54, 162, 235, 0.5)",
            },
            {
              type: "line",
              label: "Population (Ligne)",
              data: populations,
              borderColor: "rgb(255, 99, 132)",
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: false,
            },
          },
        },
      });

    },
    graphYoungNaissance(){
       
        // const ctx2 = document.getElementById("myChartYoungNaissance");

      this.youngNai = this.filtreAnnee(this.startYoung, this.endYoung);
      

      const labels = this.youngNai.map((item) => item.annee);
      const naissances = this.youngNai.map((item) => item.naissances);
      

      const diff=this.calculDiff(this.youngNai)

      new Chart(this.$refs.youngNai, {
        type:'jeunes',
        data: {
          labels: labels,
          datasets: [
            {
              type: "bar",
              label: "Naissances (Barres)",
              data: naissances,
              backgroundColor: "rgba(54, 162, 235, 0.5)",
            },
            {
              type: "line",
              label: "Population (Ligne)",
              data: diff,
              borderColor: "rgb(255, 99, 132)",
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: false,
            },
          },
        },
        
      });

    },
    calculDiff(donnee){
      const diff=[0];
      for (let i = 0; i < donnee.length - 1; i++) {
        let difference =
          donnee[i + 1].population - donnee[i].population;
        console.log(difference);
       diff.push(difference);
      }
      return diff;
    },
    anciens(type){
       Chart(this.$refs.youngNai)

        },
        jeunes(type){

        }
  },
  computed: {
   periodOld() {
    return this.startOld + '-' + this.endOld;
   },
   periodYoung(){
    return this.startYoung +'-'+this.endYoung
   }
  },
};
createApp(app).mount("#app");
