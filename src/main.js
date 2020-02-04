import Vue from 'vue'
import App from './App.vue'
import router from './core/router/router.js'
import store from './core/store/store.js'
import './assets/tailwind.css'
import i18n from './core/i18n/i18n.js'
import './shared/filters/filters'
import './shared/directives/directives';
import VBodyScrollLock from 'v-body-scroll-lock'
var VueScrollTo = require('vue-scrollto');

Vue.config.productionTip = false
Vue.use(VBodyScrollLock)
Vue.use(VueScrollTo)
Vue.prototype.$scrollToTop = () => window.scrollTo(0,0)

Vue.config.ignoredElements = [
  'a-scene',
  'a-entity',
  'a-camera',
  'a-box',
  'a-plane',
  'a-sphere',
  'a-cylinder',
  'a-assets',
  'a-asset-item',
  'a-image',
  'a-gltf-model',
  'a-text',
  'a-cursor',
  'a-sky'
]

new Vue({
  router,
  store,
  i18n,
  render: h => h(App)
}).$mount('#app')
