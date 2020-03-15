<template>
  <div id="overview" class="static overflow-hidden">
    <div class>
      <div>
        <img class="object-cover w-screen h-56 lg:h-80" src="/assets/projectOverviewPage/teaserimage01_01.webp" alt="">
      </div>
      <gallery />
    </div>
  </div>
</template>

<script>
import ProjectGallery from "./components/ProjectGallery.vue";
import ProjectFilter from "./components/Filter.vue";
import store from "../../core/store/store.js";
import { mapState } from "vuex";
import herobanner from "../../shared/components/Herobanner.vue"

export default {
  components: {
    gallery: ProjectGallery,
    pFilter: ProjectFilter,
    appHerobanner: herobanner
  },
  store,
  methods: {},
  computed: {
    getFilter() {
      return this.$store.getters.getFilter;
    }
  },
  data() {
    return {
      filterClicked: false
    };
  }
};
</script>

<style scoped>
.noscroll {
  height: 100%;
  overflow-y: hidden;
}
</style>