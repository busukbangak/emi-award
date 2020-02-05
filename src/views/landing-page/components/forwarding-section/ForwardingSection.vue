<template>
  <app-text-section
    :titleFirstLine="$t('pages.landingPage.forwardingSection.titleFirstLine')"
    :titleSecondLine="$t('pages.landingPage.forwardingSection.titleSecondLine')"
    :titleThirdLine="$t('pages.landingPage.forwardingSection.titleThirdLine')"
  >
    <div>{{$t('pages.landingPage.forwardingSection.text')}}</div>

    <button
      class="bg-gray-800 hover:bg-gray-700"
      style="padding: 5px 15px 5px 15px; margin-top: 15px; "
    >
      <router-link
        @click.native="$scrollToTop"
        class="text-white"
        :to="{ name: 'projectOverview'}"
      >{{$t('pages.landingPage.forwardingSection.buttonText') | uppercase}}</router-link>
    </button>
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
