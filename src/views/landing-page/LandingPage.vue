<template>
  <div class="flex flex-wrap overflow-hidden">
    <!-- herobanner section -->
    <app-herobanner
      <app-herobanner
        id="lp-herobanner-section"
        class="w-full overflow-hidden mb-10"
        :image="'/assets/landingPage/herobanner.png'"
        :titleFirstLine="$t('pages.landingPage.herobannerSection.titleFirstLine')"
        :titleSecondLine="$t('pages.landingPage.herobannerSection.titleSecondLine')"
        :subtitleFirstLine="$t('pages.landingPage.herobannerSection.subtitleFirstLine')"
        :isTextCentered="false"
        :textPageMargin="'10/12'"
        :backgroundOverlayOpacity="50"
        :height="'600'"
        :titleTextSize="'text-5xl sm:text-6xl'"
        :subtitleTextSize="'text-3xl'"
        :isScrollSymbol="true"
        :isParallax="true"
      ></app-herobanner>

    <!-- introduction section -->
    <app-introduction-section
      id="lp-introduction-section"
      class="overflow-hidden w-10/12 m-auto mb-10"
    ></app-introduction-section>

    <!-- separator -->
    <app-seperator id="lp-landing-page-separator" class="overflow-hidden w-10/12 m-auto mb-10"></app-seperator>

    <!-- procedure section -->
    <app-procedure-section id="lp-procedure-section" class="overflow-hidden w-10/12 m-auto mb-10"></app-procedure-section>

    <!-- gallery section -->
    <app-gallery
      id="lp-gallery-section"
      class="w-full overflow-hidden mb-10"
      :title="$t('pages.landingPage.gallerySection.title')"
      :media="$t('pages.landingPage.gallerySection.media')"
      :galleryPageMargin="'10/12'"
    ></app-gallery>

    <!-- forwarding section -->
    <app-forwarding-section id="lp-forwarding-section" class="overflow-hidden w-10/12 m-auto mb-10"></app-forwarding-section>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import herobanner from "../../shared/components/Herobanner.vue";
import introductionSection from "./components/introduction-section/IntroductionSection";
import seperator from "../../shared/components/Seperator.vue";
import procedureSection from "./components/procedure-section/ProcedureSection.vue";
import gallery from "../../shared/components/Gallery.vue";
import forwardingSection from "./components/forwarding-section/ForwardingSection";

/* TODO: Save page margin value (w-10/12) globally (vuex or app level) for easy refactoring */

export default {
  components: {
    appHerobanner: herobanner,
    appIntroductionSection: introductionSection,
    appSeperator: seperator,
    appProcedureSection: procedureSection,
    appGallery: gallery,
    appForwardingSection: forwardingSection
  },
  computed: {
    ...mapGetters(["pages"])
  }
};
</script>