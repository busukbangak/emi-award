<template>
  <div class="max-w-xs rounded overflow-hidden m-5 shadow-lg hover:shadow-2xl cursor-pointer">
    <div class="block relative">
      <img id="teaserImage" class="w-full" :src="`${teaserImage}`" alt="teaser image" />
      <span class="absolute bottom-0 right-0 pl-2 pr-2 text-white opacity-75 bg-gray-900">{{ year }}</span>
      <span
        class="absolute top-0 right-0 pl-2 pr-2 text-white opacity-75 bg-gray-900"
      >{{ placement }}</span>
    </div>
    <div class="px-6 py-4">
      <div id="headline" class="font-bold text-xl mb-2">{{ headline }}</div>
      <div id="tags" class="p-1">
        <span
          class="inline-block bg-gray-300 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 m-1 mr-2"
          v-for="(item, index) in tags.length"
          :key="index"
        >{{ tags[index] }}</span>
      </div>
      <p id="description" class="text-gray-700 text-base">{{ description }}</p>
      <br />
      <div class="flex flex-row-reverse">
        <router-link
          @click.native="$scrollToTop"
          tag="button"
          class="bg-blue-400 hover:bg-blue-700 rounded text-lg text-white p-2"
          :to="`projects/${projectID}`"
        >Weiter</router-link>
      </div>
    </div>
  </div>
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
    year: String,
    headline: String,
    tags: Array,
    description: String
  }
};
</script>