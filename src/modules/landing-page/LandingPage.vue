<template>
  <div class="flex flex-wrap overflow-hidden">
    <!-- herobanner section -->
    <div id="lp-herobanner-section" class="w-full overflow-hidden">
      <app-hero-banner
        :image="$t('pages.landingPage.herobannerSection.image')"
        :titleFirstLine="$t('pages.landingPage.herobannerSection.titleFirstLine')"
        :titleSecondLine="$t('pages.landingPage.herobannerSection.titleSecondLine')"
        :subtitleFirstLine="$t('pages.landingPage.herobannerSection.subtitleFirstLine')"
        :subtitleSecondLine="$t('pages.landingPage.herobannerSection.subtitleSecondLine')"
      ></app-hero-banner>
    </div>

    <!-- introduction section -->
    <div id="lp-introduction-section" class="w-full overflow-hidden">
      <app-text-section
        :titleFirstLine="$t('pages.landingPage.introductionSection.titleFirstLine')"
        :titleSecondLine="$t('pages.landingPage.introductionSection.titleSecondLine')"
        :titleThirdLine="$t('pages.landingPage.introductionSection.titleThirdLine')"
        :htmlText="$t('pages.landingPage.introductionSection.text')"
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
        :title="$t('pages.landingPage.gallerySection.title')"
        :media="$t('pages.landingPage.gallerySection.media')"
      ></app-gallery>
    </div>

    <!-- forwarding section -->
    <div id="lp-forwarding-section" class="w-full overflow-hidden">
      <app-text-section
        :titleFirstLine="$t('pages.landingPage.forwardingSection.titleFirstLine')"
        :titleSecondLine="$t('pages.landingPage.forwardingSection.titleSecondLine')"
        :titleThirdLine="$t('pages.landingPage.forwardingSection.titleThirdLine')"
        :htmlText="$t('pages.landingPage.forwardingSection.text')"
      ></app-text-section>
    </div>
  </div>
</template>

<script>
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
  methods: {}
};
</script>