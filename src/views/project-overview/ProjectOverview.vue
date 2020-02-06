<template>
  <div id="overview" class="static overflow-hidden">
    <div class>
      <!-- <overviewNav></overviewNav> -->
      <div>
        <img class="object-cover w-screen h-56 lg:h-64" src="/assets/projectOverviewPage/teaserimage01_01.png" alt="">
      </div>
      <!-- <app-herobanner
        id="pd-herobanner-section"
        class="w-full overflow-hidden mb-10"
        :image="'/assets/projectOverviewPage/teaserimage01_01.png'"
        :titleFirstLine="''"
        :subtitleFirstLine="''"
        :isTextCentered="false"
        :textPageMargin="'10/12'"
        :backgroundOverlayOpacity="0"
        :height="'300'"
        :titleTextSize="'text-4.5xl sm:text-6xl'"
        :subtitleTextSize="'text-lg sm:text-2xl'"
        :isScrollSymbol="false"
        :isParallax="true"
      ></app-herobanner> -->
      <gallery />
    </div>
  </div>
</template>

<script>
import OverviewNav from "./components/OverviewNav.vue";
import ProjectGallery from "./components/ProjectGallery.vue";
import ProjectFilter from "./components/Filter.vue";
import store from "../../core/store/store.js";
import { mapState } from "vuex";
import herobanner from "../../shared/components/Herobanner.vue"

export default {
  components: {
    overviewNav: OverviewNav,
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