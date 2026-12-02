import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";

const app = {
  data() {
    return {
      tailleText: 16
    };
  },
  computed: {
    zoneText() {
        return{
        fontSize:this.tailleText+ 'px'
        }
    }
  },
  methods: {
    tailleSup() {
      if(this.tailleText< 48){this.tailleText++}else{this.tailleText=16}
    },
    tailleInf(){
        if(this.tailleText>8){this.tailleText--}else{this.tailleText=16}
    }
  },
};

createApp(app).mount("#app");
