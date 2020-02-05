<template>
  <div>
    <div
      @click="toggleFilter"
      class="w-full h-full bg-gray-900 fixed top-0 right-0 bottom-0 left-0 m-auto z-50 opacity-50"
      :class="[getFilter ? '' : 'hideFilter']"
    ></div>
    <div
      v-body-scroll-lock="getFilter"
      class="bg-gray-800 overflow-y-scroll transition h-screen fixed top-0 right-0 z-50 text-white w-full md:w-1/2 lg:w-1/3"
      :class="[getFilter ? '' : 'hideFilter']"
    >
      <div class="flex flex-row mt-2 mb-2 w-11/12 justify-between mx-auto">
        <p class="text-3xl">Projekte Filtern</p>
        <button
          @click="toggleFilter"
          class="flex items-center p-2 border rounded-sm text-white border-white hover:text-black hover:bg-gray-400"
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
          class="text-xl font-bold border border-white hover:bg-red-500 hover:border-red-500 hover:text-black p-2 pl-6 pr-6 mb-3 md:mb-0"
        >Alles löschen</button>
        <button
          @click="toggleFilter"
          class="text-xl font-bold bg-orange-600 text-gray-800 border-white hover:text-white hover:bg-orange-500 p-2 pl-6 pr-6"
        >Anwenden</button>
      </div>
      <hr />
      <div
        id="Jahre"
        @click="toggleYears"
        class="flex flex-wrap justify-between cursor-pointer hover:bg-gray-700"
      >
        <h1 class="text-2xl font-bold mt-3 mb-3 ml-5">Jahr/Thema</h1>
        <button class="flex items-center rounded text-white mr-5">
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
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">2015</span>
            </label>
          </div>
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">2016</span>
            </label>
          </div>
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">2017</span>
            </label>
          </div>
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">2018</span>
            </label>
          </div>
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">2019</span>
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
        <button class="flex items-center rounded text-white mr-5">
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
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">Virtual Reality</span>
            </label>
          </div>
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">Augmented Reality</span>
            </label>
          </div>
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">Gamification</span>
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
        <button class="flex items-center rounded text-white mr-5">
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
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">Erstplatziert</span>
            </label>
          </div>
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">Zweitplatziert</span>
            </label>
          </div>
          <div class="mb-2">
            <label class="custom-label flex">
              <div
                class="bg-white shadow w-6 h-6 p-1 flex justify-center items-center mr-2 cursor-pointer"
              >
                <input type="checkbox" class="hidden" checked />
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
              <span class="select-none">Drittplatziert</span>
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

export default {
  store,
  methods: {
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
    }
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