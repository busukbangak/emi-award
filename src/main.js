import Vue from 'vue'
import App from './App.vue'
import router from './core/router/router.js'
import store from './core/store/store.js'
import './assets/tailwind.css'

Vue.config.productionTip = false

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
  render: h => h(App)
}).$mount('#app')
