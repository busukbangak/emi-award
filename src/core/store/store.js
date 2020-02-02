import Vue from 'vue'
import Vuex from 'vuex'
import axios from 'axios'
import VueAxios from 'vue-axios'
import database from '../../assets/db-de';

Vue.use(Vuex)
Vue.use(VueAxios, axios)

export default new Vuex.Store({
  state: {
    projects: database.projects,
    pages: database.pages,
    navigation: true,
    footer: true
    
  },
  actions: {
    initDatabase() {
      // TODO: here should be the axios code loaded 
    }
  },
  getters: {
    projects (state) {
      return state.projects;
    },
    pages (state) {
      return state.pages;
    }
  }
})
