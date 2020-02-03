<template>
  <div id="app">
    <app-navigation v-if="ifEmiRoom"></app-navigation>
    <app-content></app-content>
    <app-footer v-if="ifEmiRoom"></app-footer>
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
  },
  computed: {
    // Zeige die Navigation und den Footer beim 3-D Raum nicht
    ifEmiRoom() {
      return !(this.$route.name === "emiRoom");
    }
  }
};
</script>
