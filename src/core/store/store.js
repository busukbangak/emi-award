import Vue from 'vue'
import Vuex from 'vuex'
import axios from 'axios'
import VueAxios from 'vue-axios'
import database from '../../assets/de';

Vue.use(Vuex)
Vue.use(VueAxios, axios)

export default new Vuex.Store({
    state: {
        projects: database.projects,
        pages: database.pages,
        filter: database.filter,
        filterClicked: false,
        yearsClicked: false,
        keywordsClicked: false,
        placementClicked: false,

    },
    mutations: {
        toggleFilter(state) {
            state.filterClicked = !state.filterClicked;
        },
        toggleYears(state) {
            state.yearsClicked = !state.yearsClicked;
        },
        toggleKeywords(state) {
            state.keywordsClicked = !state.keywordsClicked;
        },
        togglePlacements(state) {
            state.placementClicked = !state.placementClicked;
        }
    },
    actions: {
        initDatabase() {
            // TODO: here should be the axios code loaded 
        }
    },
    getters: {
        projects(state) {
            return state.projects;
        },
        pages(state) {
            return state.pages;
        },
        filter(state) {
            return state.filter;
        },
        getFilter(state) {
            return state.filterClicked;
        },
        getYearToggle(state) {
            return state.yearsClicked;
        },
        getKeywordToggle(state) {
            return state.keywordsClicked;
        },
        getPlacementToggle(state) {
            return state.placementClicked;
        }
    }
})