<template>
  <div id="overview" class="static overflow-hidden">
    <div class="">
      <overviewNav></overviewNav>
      <div>
        <img class="object-cover w-screen h-56 lg:h-64" src="../../../public/assets/teaserimage01_01.png" alt="">
      </div>
      <gallery/>
    </div>
  </div>
</template>

<script>
import OverviewNav from './components/OverviewNav.vue'
import ProjectGallery from './components/ProjectGallery.vue'
import ProjectFilter from './components/Filter.vue'
import Parallax from "vue-parallaxy";
import store from '../../core/store/store.js'
import { mapState } from 'vuex'

export default {
  components: {
    overviewNav: OverviewNav,
    gallery: ProjectGallery,
    pFilter: ProjectFilter,
    Parallax
  },
  store,
  methods: {
    
  },
  computed: {
    getFilter() {
      return this.$store.getters.getFilter 
    }
  },
  data() {
    return {
      filterClicked: false,
    }
  },
}
</script>

<style scoped>
  .noscroll {
    height: 100%;
    overflow-y: hidden;
  }
</style>