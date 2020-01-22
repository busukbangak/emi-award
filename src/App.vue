<template>
  <div id="app">
    <app-navigation class="fixed"></app-navigation>
    <!-- TODO: Allign correctly on nav edge -->
    <app-content style="padding-top: 5rem;"></app-content>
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
