<template>
  <div id="gallery" class="w-full h-full overflow-y-hidden">
    <div class="container w-11/12 md:w-10/12 mx-auto">
      <pFilter id="filter"></pFilter>
      <div class="flex flex-wrap items-center p-4">
        <p class="text-4xl mr-10">Projekt-Galerie</p>
      </div>
      <seperator />
      <div class="container mx-auto">
        <div class="flex flex-col md:flex-row items-center justify-between">
          <div class="inline-flex items-center w-full mt-3 mb-3 md:w-1/2">
            <label 
              aria-label="search input field"
              class="w-full">
              <input
                v-model="input"
                @keyup.enter="search(input)"
                class="w-full border border-gray-400 p-2 text-xl rounded-sm"
                type="search"
                id="suche"
                placeholder="Suche..."
              />
            </label>
            <button
              @click="search(input)"
              class="bg-gray-800 p-2 hover:bg-gray-700 mt-0 md:mt-0 text-white font-bold text-xl"
              aria-label="search for project"
            >
              <svg
                class="fill-current h-8 w-8"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path
                  d="M12.9 14.32a8 8 0 1 1 1.41-1.41l5.35 5.33-1.42 1.42-5.33-5.34zM8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12z"
                />
              </svg>
            </button>
          </div>
          <button
            @click="toggleFilter"
            class="bg-gray-800 text-white flex font-bold text-xl w-full justify-between p-2 rounded-sm items-center hover:bg-gray-700 md:w-40"
          >
            <p>Filter</p>
            <svg
              class="fill-current h-5 w-5 ml-8 justify-end"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
            >
              <path d="M12 12l8-8V0H0v4l8 8v8l4-4v-4z" />
            </svg>
          </button>
        </div>
        <br />
        <p class="p-2 text-lg">{{this.getFilterArray.length}} {{ projectCount }}</p>
      </div>
      <seperator />
      <div id="projects" class="flex flex-wrap justify-center container mx-auto">
        <card
          v-for="item in this.getFilterArray"
          :key="item.id"
          :projectID="item.id"
          :teaserImage="item.media.teaser"
          :placement="item.placement"
          :year="item.year"
          :headline="item.title"
          :tags="item.categories"
          :description="item.description"
        />
      </div>
      <br />
      <div class="container mx-auto flex justify-center">
        <div
          class="bg-gray-800 mt-10 ml-10 mr-10 pt-5 pl-20 pr-20 md:pl-48 md:pr-48 pb-5 text-center text-white hover:bg-gray-700 cursor-pointer"
        >
          <p class="text-lg font-bold">Mehr Laden</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import card from "./Card.vue";
import filter from "./Filter.vue";
import store from "../../../core/store/store.js";
import seperator from "../../../shared/components/Seperator.vue";
import { mapState } from "vuex";
import FuzzySearch from 'fuzzy-search';

export default {
  components: {
    card: card,
    pFilter: filter,
    seperator
  },
  data() {
    return {
      cards: [],
      projects: [],
      input: "",
      projectCount: "Projekt(e)"
    };
  },
  store,
  beforeMount() {
    this.load();
  },
  methods: {
    load() {
      this.projects = this.getProjects;
    },
    toggleFilter() {
      this.$store.commit("toggleFilter");
    },

    // Method takes the input a from the user and looks for matching projects in the database
    search(a) {
      const searcher = new FuzzySearch(this.getProjects, ['title', 'subtitle', 'participants', 'categories', 'year'], {
        caseSensitive: false,
      });
      const result = searcher.search(a);
      if (a != "") {
        store.commit('setFilter', result);
      } else {
        store.commit('setFilter', this.getProjects)
      }
      return result;
    }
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
    }
  }
};
</script>