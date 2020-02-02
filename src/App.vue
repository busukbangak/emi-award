<template>
  <div id="app">
    <app-navigation></app-navigation>
    <app-content></app-content>
    <app-footer></app-footer>
  </div>
</template>

<script>
import navigation from "./layout/navigation/Navigation.vue";
import content from "./layout/content/Content.vue";
import footer from "./layout/footer/Footer.vue";

export default {
  components: {
    appNavigation: navigation,
    appContent: content,
    appFooter: footer
  }
};
</script>

<style lang="scss">
html {
  scroll-behavior: smooth;
}
</style>