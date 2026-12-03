import Vue from 'vue';
import App from './App.vue';
import router from './router';
import store from './store';
import vuetify from '@/plugins/vuetify';
import AOS from 'aos';
import 'aos/dist/aos.css';

Vue.config.productionTip = false;

new Vue({
  vuetify,
  router,
  store,
  mounted() {
    AOS.init();
  },
  render: (h) => h(App),
}).$mount('#app');
