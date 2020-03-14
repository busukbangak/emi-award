<template>
  <div id="app">
    <app-navigation v-if="ifEmiRoom"></app-navigation>
    <app-content></app-content>
    <app-footer v-if="ifEmiRoom"></app-footer>
    <app-back-to-top></app-back-to-top>
  </div>
</template>

<script>
import navigation from "./layout/navigation/Navigation.vue";
import content from "./layout/content/Content.vue";
import footer from "./layout/footer/Footer.vue";
import backToTop from "./shared/components/BackToTop.vue";

export default {
  components: {
    appNavigation: navigation,
    appContent: content,
    appFooter: footer,
    appBackToTop: backToTop
  },
  computed: {
    // Zeige die Navigation und den Footer beim 3-D Raum nicht
    ifEmiRoom() {
      return !(this.$route.name === "emiRoom");
    }
  }
};
</script>

<style lang="scss">
@import url("https://fonts.googleapis.com/css?family=Roboto:100,100i,300,300i,400,400i,500,500i,700,700i,900,900i&display=swap");
#app {
  font-family: "Roboto", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  /* color: #1a202c; */
}

html {
  scroll-behavior: smooth;
  font-size: 110%;
}
</style>