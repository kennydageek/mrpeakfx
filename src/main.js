import Vue from 'vue';
import MaintenanceView from './views/MaintenanceView.vue';

Vue.config.productionTip = false;

new Vue({
  render: (h) => h(MaintenanceView),
}).$mount('#app');
