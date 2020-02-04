import Vue from 'vue'
import App from './App.vue'
import router from './core/router/router.js'
import store from './core/store/store.js'
import './assets/tailwind.css'
import i18n from './core/i18n/i18n.js'
import './shared/filters/filters'
import './shared/directives/directives';
require('typeface-roboto');

Vue.config.productionTip = false

new Vue({
  router,
  store,
  i18n,
  render: h => h(App)
}).$mount('#app')
