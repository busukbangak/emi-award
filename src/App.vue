<template>
  <div id="app">
    <app-navigation v-if="true"></app-navigation>
    <app-content></app-content>
    <app-footer v-if="true"></app-footer>
  </div>
</template>

<script>
import navigation from "./layout/navigation/Navigation.vue";
import content from "./layout/content/Content.vue";
import footer from "./layout/footer/Footer.vue";

export default {
  data: {

  },
  components: {
    appNavigation: navigation,
    appContent: content,
    appFooter: footer
  }
};
</script>
