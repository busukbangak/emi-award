import Vue from 'vue'
import App from './App.vue'
import router from './core/router/router.js'
import store from './core/store/store.js'
import './assets/tailwind.css'
import VBodyScrollLock from 'v-body-scroll-lock'

var VueScrollTo = require('vue-scrollto');

Vue.config.productionTip = false
Vue.use(VBodyScrollLock)
Vue.use(VueScrollTo)

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
