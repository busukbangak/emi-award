<template>
  <div class="flex flex-wrap overflow-hidden">
    <!-- herobanner section -->
    <div id="lp-herobanner-section" class="w-full overflow-hidden">
      <app-hero-banner
        :image="pages.landingPage.herobannerSection.image"
        :titleFirstLine="pages.landingPage.herobannerSection.titleFirstLine"
        :titleSecondLine="pages.landingPage.herobannerSection.titleSecondLine"
        :subtitleFirstLine="pages.landingPage.herobannerSection.subtitleFirstLine"
        :subtitleSecondLine="pages.landingPage.herobannerSection.subtitleSecondLine"
      ></app-hero-banner>
    </div>

    <!-- introduction section -->
    <div id="lp-introduction-section" class="w-full overflow-hidden">
      <app-text-section
        :titleFirstLine="pages.landingPage.introductionSection.titleFirstLine"
        :titleSecondLine="pages.landingPage.introductionSection.titleSecondLine"
        :titleThirdLine="pages.landingPage.introductionSection.titleThirdLine"
        :htmlText="pages.landingPage.introductionSection.text"
      ></app-text-section>
    </div>

    <!-- separator -->
    <div
      id="lp-landing-page-separator"
      class="w-full overflow-hidden"
      style="width: 80%; margin: auto;"
    >
      <app-seperator></app-seperator>
    </div>

    <!-- procedure section -->
    <div id="lp-procedure-section" class="w-full overflow-hidden">
      <app-procedure-section></app-procedure-section>
    </div>

    <!-- gallery section -->
    <div id="lp-gallery-section" class="w-full overflow-hidden" style="background: #343434;">
      <app-gallery
        :title="pages.landingPage.gallerySection.title"
        :media="pages.landingPage.gallerySection.media"
      ></app-gallery>
    </div>

    <!-- forwarding section -->
    <div id="lp-forwarding-section" class="w-full overflow-hidden">
      <app-text-section
        :titleFirstLine="pages.landingPage.forwardingSection.titleFirstLine"
        :titleSecondLine="pages.landingPage.forwardingSection.titleSecondLine"
        :titleThirdLine="pages.landingPage.forwardingSection.titleThirdLine"
        :htmlText="pages.landingPage.forwardingSection.text"
      ></app-text-section>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import heroBanner from "../../shared/components/Herobanner.vue";
import textSection from "../../shared/components/TextSection.vue";
import seperator from "../../shared/components/Seperator.vue";
import procedureSection from "./components/ProcedureSection/ProcedureSection.vue";
import gallery from "../../shared/components/Gallery.vue";

export default {
  components: {
    appHeroBanner: heroBanner,
    appTextSection: textSection,
    appSeperator: seperator,
    appProcedureSection: procedureSection,
    appGallery: gallery
  },
  methods: {},
  computed: {
    ...mapGetters(["projects", "pages"])
  }
};
</script>