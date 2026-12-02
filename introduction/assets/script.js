 import { computed, createApp } from './vue-esm-browser.js';

 const app={
    data(){
        return{
            clickPlus:0
        };
    },
    methods:{
        addClick(){
            this.clickPlus++
        },
        removeClick(){
            this.clickPlus=0
        }
        
    }
 };
 createApp(app).mount('#app');