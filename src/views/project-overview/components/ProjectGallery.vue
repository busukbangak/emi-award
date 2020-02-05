<template>
    <div id="gallery" class="w-full h-full overflow-y-hidden bg-gray-100">
        <div class="container w-11/12 md:w-10/12 m-auto">
        <pFilter id="filter" v-show="this.getFilter == true"></pFilter>
        <div class="flex flex-wrap items-center p-4">
            <p class="text-4xl mr-10">Projekt-Galerie</p>
        </div>
        <seperator/>
        <div class="container mx-auto">
            <div class="flex flex-col md:flex-row items-center">
                <div class="inline-flex items-center w-full"> 
                <input class="w-full md:w-2/3 lg:w-2/3 border border-gray-400 m-4 mr-0 p-2 text-xl " type="search" id="suche" placeholder="Suche...">
                <button @click="test" class="bg-gray-700 p-2 mr-10 lg:mr-48 xl:mr-64 hover:bg-gray-900 mt-0 md:mt-0 text-white font-bold text-xl">
                <svg class="fill-current h-8 w-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M12.9 14.32a8 8 0 1 1 1.41-1.41l5.35 5.33-1.42 1.42-5.33-5.34zM8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12z"/></svg>
                </button>
                </div>
                <button v-scroll-to="'#filter'" @click="toggleFilter" class="w-4/5 md:w-auto flex justify-between items-center bg-gray-700 p-2 mr-5 md:mr-5 hover:bg-gray-900 ml-0 md:ml-10 xl:ml-24 md:mt-0 text-white font-bold text-xl rounded">
                    Filter<svg class="fill-current h-5 w-5 ml-8 justify-end" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M12 12l8-8V0H0v4l8 8v8l4-4v-4z"/></svg>
                </button>
            </div>
            <br>
            <p class="p-2 text-lg">{{this.getProjects.length}} Projekte</p>
        </div>
        <seperator/>
        <div id="projects" class="flex flex-wrap justify-center md:justify-between container mx-auto">
            <card v-for="item in this.getProjects" :key="item.id"
            :projectID="item.id"
            :teaserImage="item.media.images[0]"
            :placement="item.placement"
            :year="item.year"
            :headline="item.title"
            :tags="item.categories"
            :description="item.description"
            />
        </div>
        <!-- <go-top bg-color="#63b3ed" :boundary="500" :radius="5" :size="65"></go-top> -->
        <br>
        <div class="container mx-auto flex justify-center">
            <div class="bg-gray-700 mt-10 ml-10 mr-10 pt-5 pl-20 pr-20 md:pl-48 md:pr-48 pb-5 text-center text-white hover:bg-gray-900 cursor-pointer">
                <p class="text-lg font-bold">Mehr Laden</p>
            </div>
        </div>
        </div>
    </div> 
</template>

<script>
import card from './Card.vue'
import filter from './Filter.vue'
import store from '../../../core/store/store.js'
import GoTop from '@inotom/vue-go-top';
import seperator from "../../../shared/components/Seperator.vue";
import { mapState } from 'vuex'

export default {
    components: {
        card: card,
        pFilter: filter,
        GoTop,
        seperator
    },
    data() {
        return {
            cards: []
        }
    },
    store,
    methods: {
        toggleFilter() {
            this.$store.commit('toggleFilter');
        },
        test() {
            console.log(this.cards)
        }
    },
    computed: {
        getFilter() {
            return this.$store.getters.getFilter 
        },
        getProjects() {
            return this.$store.getters.projects
        }
  },
}
</script>