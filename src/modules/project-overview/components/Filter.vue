<template>
    <div v-body-scroll-lock="getFilter == true" class="absolute z-50 overflow-y-scroll text-white bg-gray-800 right-0 w-full md:w-1/2 lg:w-1/3 min-h-full h-full">
        <div class="flex flex-row mt-2 ml-3 mb-2">
            <p class="text-3xl mr-20 md:mr-32 lg:mr-24 xl:mr-40">Projekte Filtern</p>
            <button @click="toggleFilter" class="flex items-center p-2 border rounded text-white border-white hover:text-black hover:bg-gray-300">
            <svg class="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M10 8.586L2.929 1.515 1.515 2.929 8.586 10l-7.071 7.071 1.414 1.414L10 11.414l7.071 7.071 1.414-1.414L11.414 10l7.071-7.071-1.414-1.414L10 8.586z"/></svg>
            </button>
        </div>
        <hr>
        <div class="flex flex-col md:flex-row mt-5 ml-8 mb-5">
            <button class="text-xl font-bold border border-white hover:bg-gray-400 hover:text-black p-2 pl-6 pr-6 mr-6 mb-5 md:mb-0">Alles löschen</button>
            <button @click="toggleFilter" class="text-xl font-bold bg-blue-500 text-gray-800 border-white hover:text-white p-2 pl-6 pr-6 mr-6">Anwenden</button>
        </div>
        <hr>
        <div id="Jahre" class="flex flex-wrap">
            <h1 class="text-2xl font-bold mt-3 ml-8 mb-3 mr-32 md:mr-32 lg:mr-32 xl:mr-48">Jahr/Thema</h1>
            <button @click="toggleYears" class="flex items-center p-2 rounded text-white">
            <svg class="fill-current h-10 w-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </button>
            <div v-show="this.getYearToggle == true" class="flex flex-col justify-center w-full mb-2 ml-40">
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">2015</span>
                    </label>
                </div>
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">2016</span>
                    </label>
                </div>
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">2017</span>
                    </label>
                </div>
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">2018</span>
                    </label>
                </div>
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">2019</span>
                    </label>
                </div>
            </div>
        </div>
        <hr>
        <div id="Keywords" class="flex flex-wrap">
            <h1 class="text-2xl font-bold mt-3 ml-8 mb-3 mr-32 md:mr-32 lg:mr-32 xl:mr-48">Keywords</h1>
            <button @click="toggleKeywords" class="flex items-center p-2 ml-6 rounded text-white">
            <svg class="fill-current h-10 w-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </button>
            <div v-show="this.getKeywordToggle == true" class="flex flex-col justify-center w-full mb-2 ml-40">
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">Virtual Reality</span>
                    </label>
                </div>
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">Augmented Reality</span>
                    </label>
                </div>
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">Gamification</span>
                    </label>
                </div>
            </div>
        </div>
        <hr>
        <div id="Platzierungen" class="flex flex-wrap">
            <h1 class="text-2xl font-bold mt-3 ml-8 mb-3 mr-32 md:mr-32 lg:mr-32 xl:mr-48">Platzierung</h1>
            <button @click="togglePlacements" class="flex items-center p-2 ml-1 rounded text-white">
            <svg class="fill-current h-10 w-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </button>
            <div v-show="this.getPlacementToggle == true" class="flex flex-col justify-center w-full mb-2 ml-40">
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">Erstplatziert</span>
                    </label>
                </div>
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">Zweitplatziert</span>
                    </label>
                </div>
                <div class="mb-2">
                    <label class="custom-label flex">
                        <div class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2">
                            <input type="checkbox" class="hidden" checked>
                            <svg class="hidden w-4 h-4 text-green-600 pointer-events-none" viewBox="0 0 172 172"><g fill="none" stroke-width="none" stroke-miterlimit="10" font-family="none" font-weight="none" font-size="none" text-anchor="none" style="mix-blend-mode:normal"><path d="M0 172V0h172v172z"/><path d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z" fill="currentColor" stroke-width="1"/></g></svg>
                        </div>
                        <span class="select-none">Drittplatziert</span>
                    </label>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import store from '../../../core/store/store.js'
import { mapState } from 'vuex'

export default {
    store,
    methods: {
        toggleFilter() {
            this.$store.commit('toggleFilter');
        },
        toggleYears() {
            this.$store.commit('toggleYears');
        },
        toggleKeywords() {
            this.$store.commit('toggleKeywords');
        },
        togglePlacements() {
            this.$store.commit('togglePlacements');
        },
    },
    computed: {
        getFilter() {
            return this.$store.getters.getFilter;
        },
        getYearToggle() {
            return this.$store.getters.getYearToggle; 
        },
        getKeywordToggle() {
            return this.$store.getters.getKeywordToggle; 
        },
        getPlacementToggle() {
            return this.$store.getters.getPlacementToggle; 
        },
  },
}
</script>

<style scoped>
    .custom-label input:checked + svg {
        display: block !important;
    }
</style>