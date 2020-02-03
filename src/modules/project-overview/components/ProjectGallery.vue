<template>
    <div id="gallery" class="w-full h-auto overflow-y-hidden bg-gray-100">
        <pFilter v-show="this.getFilter == true"></pFilter>
        <div class="flex flex-wrap items-center p-4">
            <p class="text-4xl mr-10">Projekt-Galerie</p>
        </div>
        <hr>
        <div class="container mx-auto">
            <input class="w-1/2 border border-gray-400 m-4 mr-0 p-2 text-xl " type="search" id="suche" placeholder="Suche...">
            <button class="bg-gray-400 p-2 mr-10 lg:mr-48 xl:mr-64 hover:bg-gray-600 mt-2 md:mt-0 text-black font-bold text-xl border border-gray-400">Suchen</button>
            <button @click="toggleFilter" class="bg-gray-400 p-2 mr-10 hover:bg-gray-600 ml-4 md:ml-10 xl:ml-24 mt-2 md:mt-0 text-black font-bold text-xl rounded">Filter öffnen</button>
            <br>
            <p class="p-2 text-lg">57 Projekte</p>
        </div>
        <hr>
        <div id="projects" class="flex flex-wrap container mx-auto">
            <card/>
        </div>
        <br>
        <div class="container mx-auto flex justify-center">
            <div class="bg-gray-400 mt-10 ml-10 mr-10 pt-5 pl-20 pr-20 md:pl-48 md:pr-48 pb-5 text-center hover:bg-gray-600 cursor-pointer">
                <p class="text-lg font-bold">Mehr Laden</p>
            </div>
        </div>
    </div> 
</template>

<script>
import card from './Card.vue'
import filter from './Filter.vue'
import store from '../../../core/store/store.js'
import { mapState } from 'vuex'

export default {
    components: {
        card: card,
        pFilter: filter,
    },
    store,
    methods: {
        toggleFilter() {
            this.$store.commit('toggleFilter');
        }
    },
    computed: {
        getFilter() {
         return this.$store.getters.getFilter 
        }
  },
}
</script>