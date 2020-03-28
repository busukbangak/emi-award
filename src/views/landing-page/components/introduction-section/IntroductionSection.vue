<template>
  <app-text-section
    :titleFirstLine="$t('pages.landingPage.introductionSection.titleFirstLine')"
    :titleSecondLine="$t('pages.landingPage.introductionSection.titleSecondLine')"
    :titleThirdLine="$t('pages.landingPage.introductionSection.titleThirdLine')"
  >
  <span v-html="$t('pages.landingPage.introductionSection.text')"></span>
  </app-text-section>
</template>


<script>
import textSection from "../../../../shared/components/TextSection";

export default {
  components: {
    appTextSection: textSection
  }
};
</script>
