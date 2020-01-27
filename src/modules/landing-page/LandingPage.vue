<template>
  <div class="flex flex-wrap overflow-hidden">
    <div class="w-full overflow-hidden" style="height: 500px; background-color:#343434;">
      <img src="../../assets/herobanner.png" style="object-fit: cover; width: 100%; height:100%;" />
    </div>
    <div class="flex flex-wrap overflow-hidden" style="width: 74%; margin: auto;">
      <div class="w-full overflow-hidden">
        <app-text-section
          titleFirstLine="WAS IST DER"
          titleSecondLine="EMI-AWARD?"
          text="<strong>Lorem</strong> ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet."
        ></app-text-section>
      </div>

      <div class="w-full overflow-hidden">
        <app-seperator></app-seperator>
      </div>

      <div class="w-full overflow-hidden">
        <app-procedure-section></app-procedure-section>
      </div>

      <div class="w-full overflow-hidden">
        <app-gallery :title="'EINBLICKE'"></app-gallery>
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
import appSeperator from "../../shared/components/Seperator.vue";
import appProcedureSection from "./components/ProcedureSection/ProcedureSection.vue";
import appGallery from "../../shared/components/Gallery.vue";

export default {
  components: {
    appTextSection: appTextSection,
    appSeperator: appSeperator,
    appProcedureSection: appProcedureSection,
    appGallery: appGallery
  },
  methods: {},
  computed: {
    ...mapGetters(["projects"])
  }
};
</script>