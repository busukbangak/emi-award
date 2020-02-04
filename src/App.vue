<template>
  <div id="app">
    <app-navigation></app-navigation>
    <app-content></app-content>
    <app-footer></app-footer>
    <app-back-to-top></app-back-to-top>
  </div>
</template>

<script>
import navigation from "./layout/navigation/Navigation.vue";
import content from "./layout/content/Content.vue";
import footer from "./layout/footer/Footer.vue";
import backToTop from "./shared/components/BackToTop.vue"

export default {
  components: {
    appNavigation: navigation,
    appContent: content,
    appFooter: footer,
    appBackToTop: backToTop
  }
};
</script>

<style lang="scss">
html {
  scroll-behavior: smooth;
}
</style>