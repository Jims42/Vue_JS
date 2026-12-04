import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";

const app = {
  data() {
    return {
      tailleText: 16,
      saisieInput:16,
      minTaille : 8,
      maxTaille : 48,


    };
  },
  computed: {
    zoneText() {
      return {
        fontSize: this.tailleText + "px",
        
      };
    },
  },
  watch:{
     saisieInput(nouvelleValeur) {
      if (nouvelleValeur === "" || nouvelleValeur === null) return;
      if (nouvelleValeur > this.maxTaille) {
        this.saisieInput = this.maxTaille;
        this.tailleText = this.maxTaille;
      } 
      else if (nouvelleValeur >= this.minTaille) {
        this.tailleText = nouvelleValeur;
      }
    },
    tailleText(nouvelleTaille){
      this.saisieInput=nouvelleTaille;
    },

  },
  methods: {
    tailleSup() {
      if (this.tailleText < 48) {
        this.tailleText++;
      } else {
        this.tailleText = 16;
      }
    },
    tailleInf() {
      if (this.tailleText > 8) {
        this.tailleText--;
      } else {
        this.tailleText = 16;
      }
    },
    limite(event) {
      if (this.tailleText > 48) {
        this.tailleText = 16;
      } else if (this.tailleText < 8) {
        this.tailleText = 16;
      }
      if (!this.tailleText && this.tailleText !== 0) {
        this.tailleText = 16;
        return;
      }
      this.tailleText = Math.max(8, Math.min(48, this.tailleText));
    },
    pasPlus(event) {
      let brut = event.target.value;
      let valeur=Number(brut);
       if (brut === "") {
        this.tailleText = "";
        return;
      }
      if(valeur > 48){
        valeur = 48;
        this.tailleText = valeur;
      }
      
      // if (valeur < 48 && valeur >8 && this.tailleText) {
      //   valeur = this.tailleText;
      // } else if( valeur > 48){
      //   valeur = 48
        
      //   event.target.value = valeur;
      //   this.tailleText= valeur
      //   return
      // }else if(valeur<8){
      //   valeur=8
      //   event.target.value = valeur;
      //   this.tailleText = 8
      // }
    },
    niMoins(event) {
    if (!this.saisieInput || this.saisieInput < this.minTaille) {
        this.saisieInput = this.minTaille;
        this.tailleText = this.minTaille;
      }
    }
    
  },
};

createApp(app).mount("#app");
