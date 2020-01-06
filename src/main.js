import Vue from 'vue'
import App from './App.vue'
import router from './core/router/router.js'
import store from './core/store/store.js'
import './assets/tailwind.css'

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
