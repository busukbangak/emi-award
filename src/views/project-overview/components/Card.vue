<template>
  <router-link
    tag="div"
    @click.native="$scrollToTop"
    :to="`projects/${projectID}`"
    class="max-w-xs transition duration-200 ease-in-out transition-shadow rounded-sm overflow-hidden m-5 shadow-lg hover:shadow-2xl cursor-pointer relative lg:ml-8 mr-8"
  >
    <div class="block relative">
      <img :id="`teaserImage${projectID}`" class="w-full h-56" :src="`${teaserImage}`" alt="teaser image" />
      <!-- <span class="absolute bottom-0 right-0 pl-2 pr-2 text-white opacity-75 bg-gray-900">{{ year }}</span> -->
      <span v-if="placement >= 1" class="absolute top-0 right-0 pl-2 pr-2 bg-yellow-600 rounded-bl-full">
        <p class="font-semibold ml-2">Platz {{ placement }}</p>
      </span>
    </div>
    <div class="px-6 py-4">
      <div class="flex justify-between items-center mb-2">
        <div :id="`headline${projectID}`" class="font-bold text-xl">{{ headline }}</div>
        <!-- <p class="font-semibold text-gray-700 bg-gray-300 rounded-full px-3 py-1 text-sm">{{ year }}</p> -->
      </div>
      <div :id="`tags${projectID}`" class="p-1">
        <p class="inline-block font-semibold text-gray-700 bg-gray-300 rounded-full px-3 py-1 text-sm m-1 mr-1">{{ year }}</p>
        <span
          class="inline-block bg-gray-300 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 m-1 mr-1"
          v-for="(item, index) in tags.length"
          :key="index"
        >{{ tags[index] }}</span>
      </div>
      <p :id="`description${projectID}`" class="text-gray-700 text-base mb-12">{{ description }}</p>
    </div>
    <button
      class="bg-gray-800 hover:bg-gray-700 rounded text-lg text-white p-2 absolute right-0 bottom-0 m-3"
    >Weiter</button>
  </router-link>
</template>

<script>
import store from "../../../core/store/store.js";
import { mapState } from "vuex";

export default {
  store,
  props: {
    projectID: Number,
    teaserImage: String,
    placement: Number,
    year: Number,
    headline: String,
    tags: Array,
    description: String
  }
};
</script>