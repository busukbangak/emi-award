<template>
  <div class="flex flex-wrap overflow-hidden">
    <div class="w-full overflow-hidden" style="height: 500px; background-color:teal;">
      <!-- Column Content -->
    </div>
    <div class="flex flex-wrap overflow-hidden" style="width: 74%; margin: auto;">
      <div class="w-full overflow-hidden">
        <app-text-section
          titleFirstLine="WAS IST DER"
          titleSecondLine="EMI-AWARD?"
          text="Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet."
        ></app-text-section>
      </div>

      <div class="w-full overflow-hidden">
        <app-seperator></app-seperator>
      </div>

      <div class="w-full overflow-hidden">
         <app-text-section
          titleFirstLine="WAS IST DER"
          titleSecondLine="EMI-AWARD?"
          text="Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet."
        ></app-text-section>
      </div>

      <div class="w-full overflow-hidden">
        <!-- Column Content -->
      </div>

      <div class="w-full overflow-hidden">
        <!-- Column Content -->
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import appTextSection from "../../shared/components/TextSection.vue";
import appSeperator from "../../shared/components/Seperator.vue"

export default {
  components: {
    appTextSection: appTextSection,
    appSeperator: appSeperator
  },
  methods: {
    getMedia() {
      return this.projects[0].media;
    }
  },
  computed: {
    ...mapGetters(["projects"])
  }
};
</script>