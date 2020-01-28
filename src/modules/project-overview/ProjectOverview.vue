<template>
  <div id="overview">
    <overviewNav></overviewNav>
    <div>
      <img class="object-cover w-screen h-56" src="../../../public/assets/teaserimage01_01.png" alt="">
    </div>
    <gallery/>
  </div>
</template>

<script>
import OverviewNav from './components/OverviewNav.vue'
import ProjectGallery from './components/ProjectGallery.vue'

export default {
  components: {
    overviewNav: OverviewNav,
    gallery: ProjectGallery
  },
}
</script>