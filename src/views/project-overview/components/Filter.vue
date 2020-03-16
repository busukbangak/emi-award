<template>
  <div name="filterView">
    <div
      @click="toggleFilter"
      class="w-full h-full bg-gray-900 fixed top-0 right-0 bottom-0 left-0 m-auto z-50 opacity-50"
      :class="[getFilter ? '' : 'hideFilter']"
    ></div>
    <div
      class="bg-gray-800 overflow-y-scroll transition h-screen fixed top-0 right-0 z-50 text-white w-full md:w-1/2 lg:w-1/3"
      :class="[getFilter ? '' : 'hideFilter']"
    >
      <div class="flex flex-row mt-2 mb-2 w-11/12 justify-between mx-auto">
        <p class="text-3xl">Projekte Filtern</p>
        <button
          @click="toggleFilter"
          class="flex items-center p-2 border rounded-sm text-white border-white hover:text-black hover:bg-gray-400"
          aria-label="close filter"
        >
          <svg class="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path
              d="M10 8.586L2.929 1.515 1.515 2.929 8.586 10l-7.071 7.071 1.414 1.414L10 11.414l7.071 7.071 1.414-1.414L11.414 10l7.071-7.071-1.414-1.414L10 8.586z"
            />
          </svg>
        </button>
      </div>
      <hr />
      <div class="flex flex-col md:flex-row mt-5 mb-5 justify-between mx-auto w-11/12">
        <button
          @click="resetFilter"
          class="text-xl font-bold border border-white hover:bg-red-500 hover:border-red-500 hover:text-black p-2 pl-6 pr-6 mb-3 md:mb-0"
        >Zurücksetzen</button>
        <button
          @click="useFilter()"
          class="text-xl font-bold bg-orange-600 text-gray-800 border-white hover:text-white hover:bg-orange-500 p-2 pl-6 pr-6"
        >Anwenden</button>
      </div>
      <hr />
      <div
        id="Jahre"
        @click="toggleYears"
        class="flex flex-wrap justify-between cursor-pointer hover:bg-gray-700"
      >
        <h1 class="text-2xl font-bold mt-3 mb-3 ml-5">Jahr</h1>
        <button 
          class="flex items-center rounded text-white mr-5"
          aria-label="toggle years">
          <svg
            class="fill-current h-10 w-10"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
          >
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </button>
        <div
          v-show="this.getYearToggle == true"
          class="flex flex-col justify-center w-full mb-2 ml-40"
        >
          <div 
            class="mb-2" 
            v-for="item in this.filter.years"
            :key="item.id">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer cursor-pointer"
              >
                <input name="filterView" type="checkbox" class="hidden" :value="item" v-model="years" />
                <svg
                  class="hidden w-4 h-4 text-green-600 pointer-events-none"
                  viewBox="0 0 172 172"
                >
                  <g
                    fill="none"
                    stroke-width="none"
                    stroke-miterlimit="10"
                    font-family="none"
                    font-weight="none"
                    font-size="none"
                    text-anchor="none"
                    style="mix-blend-mode:normal"
                  >
                    <path d="M0 172V0h172v172z" />
                    <path
                      d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z"
                      fill="currentColor"
                      stroke-width="1"
                    />
                  </g>
                </svg>
              </div>
              <span class="select-none">{{ item }}</span>
            </label>
          </div>
        </div>
      </div>
      <hr />
      <div
        id="Keywords"
        @click="toggleKeywords"
        class="flex flex-wrap justify-between cursor-pointer hover:bg-gray-700"
      >
        <h1 class="text-2xl font-bold mt-3 mb-3 ml-5">Keywords</h1>
        <button 
          class="flex items-center rounded text-white mr-5"
          aria-label="toggle keywords">
          <svg
            class="fill-current h-10 w-10"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
          >
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </button>
        <div
          v-show="this.getKeywordToggle == true"
          class="flex flex-col justify-center w-full mb-2 ml-40"
        >
          <div 
            class="mb-2" 
            v-for="item in this.filter.categories"
            :key="item.id">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input name="filterView" type="checkbox" class="hidden" :value="item" v-model="keywords"/>
                <svg
                  class="hidden w-4 h-4 text-green-600 pointer-events-none"
                  viewBox="0 0 172 172"
                >
                  <g
                    fill="none"
                    stroke-width="none"
                    stroke-miterlimit="10"
                    font-family="none"
                    font-weight="none"
                    font-size="none"
                    text-anchor="none"
                    style="mix-blend-mode:normal"
                  >
                    <path d="M0 172V0h172v172z" />
                    <path
                      d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z"
                      fill="currentColor"
                      stroke-width="1"
                    />
                  </g>
                </svg>
              </div>
              <span class="select-none">{{ item }}</span>
            </label>
          </div>
        </div>
      </div>
      <hr />
      <div
        id="Platzierungen"
        @click="togglePlacements"
        class="flex flex-wrap justify-between cursor-pointer hover:bg-gray-700"
      >
        <h1 class="text-2xl font-bold mt-3 mb-3 ml-5">Platzierung</h1>
        <button 
          class="flex items-center rounded text-white mr-5"
          aria-label="toggle placements">
          <svg
            class="fill-current h-10 w-10"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
          >
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </button>
        <div
          v-show="this.getPlacementToggle == true"
          class="flex flex-col justify-center w-full mb-2 ml-40"
        >
          <div
            class="mb-2" 
            v-for="item in this.filter.placements"
            :key="item.id">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input name="filterView" type="checkbox" class="hidden" :value="item" v-model="placements" />
                <svg
                  class="hidden w-4 h-4 text-green-600 pointer-events-none"
                  viewBox="0 0 172 172"
                >
                  <g
                    fill="none"
                    stroke-width="none"
                    stroke-miterlimit="10"
                    font-family="none"
                    font-weight="none"
                    font-size="none"
                    text-anchor="none"
                    style="mix-blend-mode:normal"
                  >
                    <path d="M0 172V0h172v172z" />
                    <path
                      d="M145.433 37.933L64.5 118.8658 33.7337 88.0996l-10.134 10.1341L64.5 139.1341l91.067-91.067z"
                      fill="currentColor"
                      stroke-width="1"
                    />
                  </g>
                </svg>
              </div>
              <span class="select-none">Platz {{ item }}</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import store from "../../../core/store/store.js";
import { mapState } from "vuex";
import {_} from 'vue-underscore';

export default {
  store,
  data() {
    return {
      projects: [],
      filter: {},
      years: [],
      keywords: [],
      placements: [],
      concat1: [],
      concat2: [],
      concat3: [],
      result: []
    }
  },
  methods: {
    load() {
      this.projects = this.getProjects;
      this.filter = this.getFilterData;
    },
    toggleFilter() {
      this.$store.commit("toggleFilter");
    },
    toggleYears() {
      this.$store.commit("toggleYears");
    },
    toggleKeywords() {
      this.$store.commit("toggleKeywords");
    },
    togglePlacements() {
      this.$store.commit("togglePlacements");
    },

    // method resets the filter section
    resetFilter() {
      // empty the compare array
      this.concat1.forEach(element => {
        this.concat1.splice(0, this.concat1.length)
      });
      // empty the compare array
      this.concat2.forEach(element => {
        this.concat2.splice(0, this.concat2.length)
      });
      // empty the compare array
      this.concat3.forEach(element => {
        this.concat3.splice(0, this.concat3.length)
      });
      // empty the compare array
      this.result.forEach(element => {
        this.result.splice(0, this.result.length)
      });
      // empty the years array
      this.years.forEach(element => {
        this.years.splice(0, this.years.length)
      });
      //empty the keywords array
      this.keywords.forEach(element => {
        this.keywords.splice(0, this.keywords.length)
      });
      // empty the placements array
      this.placements.forEach(element => {
        this.placements.splice(0, this.placements.length)
      });
      // reset the checkboxes
      var items = document.getElementsByName('filterView')
      for (let i = 0; i < items.length; i++) {
        if (items[i].type == 'checkbox') {
          items[i].checked = false;
        }
      }
      this.result = []
      // reset filterarray in store
      store.commit('setFilter', this.getProjects)
      // close filter overlay
      store.commit("toggleFilter");
    },
    
    // method initiates the filter with the given options
    useFilter() {
      // go through every project
      for (let i = 0; i < this.projects.length; i++) {
        const check = this.projects[i];
        // checking for keywords
        for (let l = 0; l < this.keywords.length; l++) {
          const elementKeywords = this.keywords[l];
          for (let m = 0; m < check.categories.length; m++) {
            const a = check.categories[m];
            if (elementKeywords === a  && this.concat1.includes(check) == false) {
              this.concat1.push(check)
            }
          }
        }
        // checking for years
        for (let k = 0; k < this.years.length; k++) {
          const elementYears = this.years[k];
          if (elementYears === check.year && this.concat2.includes(check) == false) {
            this.concat2.push(check)
          }
        }
        // checking for placement
        for (let j = 0; j < this.placements.length; j++) {
          const elementPlacement = this.placements[j];
          if (elementPlacement === check.placement  && this.concat3.includes(check) == false) {
            this.concat3.push(check)
          }
        }
      }

      // set result array with final filter content based on which options were selected
      if (this.concat1.length > 0 && this.concat2.length > 0 && this.concat3.length > 0) {
        this.result = this.$_.intersection(this.concat1, this.concat2, this.concat3);
      } else if (this.concat1.length == 0 && this.concat2.length > 0 && this.concat3.length > 0) {
        this.result = this.$_.intersection(this.concat2, this.concat3);
      } else if (this.concat1.length > 0 && this.concat2.length == 0 && this.concat3.length > 0) {
        this.result = this.$_.intersection(this.concat1, this.concat3);
      } else if (this.concat1.length > 0 && this.concat2.length > 0 && this.concat3.length == 0) {
        this.result = this.$_.intersection(this.concat1, this.concat2);
      } else if (this.concat1.length == 0 && this.concat2.length == 0 && this.concat3.length > 0) {
        this.result = this.concat3
      } else if (this.concat1.length == 0 && this.concat2.length > 0 && this.concat3.length == 0) {
        this.result = this.concat2
      } else if (this.concat1.length > 0 && this.concat2.length == 0 && this.concat3.length == 0) {
        this.result = this.concat1
      } else {
        this.result = this.projects
      }
      
      // set filter array in store to result of the function
      store.commit('setFilter', this.result)
      // empty all arrays
      this.result = []
      this.concat1 = []
      this.concat2 = []
      this.concat3 = []
      // close filter overlay
      store.commit("toggleFilter");
    }
  },
  beforeMount() {
    this.load();
  },
  computed: {
    getFilter() {
      return this.$store.getters.getFilter;
    },
    getFilterData() {
      return this.$store.getters.filter;
    },
    getFilterArray() {
      return this.$store.getters.getFilterArray;
    },
    getProjects() {
      return this.$store.getters.projects;
    },
    getYearToggle() {
      return this.$store.getters.getYearToggle;
    },
    getKeywordToggle() {
      return this.$store.getters.getKeywordToggle;
    },
    getPlacementToggle() {
      return this.$store.getters.getPlacementToggle;
    }
  }
};
</script>

<style scoped>
.custom-label input:checked + svg {
  display: block !important;
}
.transition {
  transition: 0.5s;
}

.hideFilter {
  width: 0 !important;
}
</style>