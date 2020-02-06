<template>
  <div>
    <div class="flex flex-wrap overflow-hidden">
      <!-- herobanner section -->
      <app-herobanner
        id="pd-herobanner-section"
        class="w-full overflow-hidden mb-10"
        :image="$t(`projects[${projectID}].media.images[0]`)"
        :titleFirstLine="$t(`projects[${projectID}].title`)"
        :subtitleFirstLine="$t(`projects[${projectID}].subtitle`)"
        :isTextCentered="false"
        :textPageMargin="'10/12'"
        :backgroundOverlayOpacity="75"
        :height="600"
        :titleTextSize="'text-4.5xl sm:text-6xl'"
        :subtitleTextSize="'text-lg sm:text-2xl'"
        :isScrollSymbol="true"
        :isParallax="true"
      ></app-herobanner>

      <!-- description section -->
      <app-text-section
        id="pd-description-section"
        class="overflow-hidden w-10/12 m-auto mb-16"
        :titleFirstLine="$t('pages.projectDetailPage.description')"
        :titleSecondLine="`${projects[projectID].title}?`"
      >{{$t(`projects[${projectID}].description`)}}</app-text-section>

      <!-- gallery section -->
      <app-gallery
        id="pd-gallery-section"
        class="w-full overflow-hidden mb-10"
        :media="$t(`projects[${projectID}].media.images`)"
        :galleryPageMargin="'10/12'"
      ></app-gallery>

      <!-- topic section -->
      <app-text-section
        id="pd-topic-section"
        class="overflow-hidden w-10/12 m-auto mb-10"
        :titleFirstLine="$t('pages.projectDetailPage.topic')"
      >{{$t(`projects[${projectID}].topic`)}}</app-text-section>

      <!-- separator -->
      <app-seperator id="lp-landing-page-separator" class="overflow-hidden w-10/12 m-auto mb-10"></app-seperator>

      <!-- approach section -->
      <app-text-section
        id="pd-approach-section"
        class="overflow-hidden w-10/12 m-auto mb-10"
        :titleFirstLine="$t('pages.projectDetailPage.approach')"
      >{{$t(`projects[${projectID}].approach`)}}</app-text-section>

      <!-- separator -->
      <app-seperator id="lp-landing-page-separator" class="overflow-hidden w-10/12 m-auto mb-10"></app-seperator>

      <!-- conclusion section -->
      <app-text-section
        id="pd-conclusion-section"
        class="overflow-hidden w-10/12 m-auto mb-10"
        :titleFirstLine="$t('pages.projectDetailPage.conclusion')"
      >{{$t(`projects[${projectID}].conclusion`)}}</app-text-section>

      <!-- separator -->
      <app-seperator id="lp-landing-page-separator" class="overflow-hidden w-10/12 m-auto mb-10"></app-seperator>

      <!-- participants section -->
      <app-participants-section
        :participants="projects[projectID].participants"
        id="pd-share-and-like-section"
        class="overflow-hidden w-10/12 m-auto mb-10"
      ></app-participants-section>

      <!-- separator -->
      <app-seperator id="lp-landing-page-separator" class="overflow-hidden w-10/12 m-auto mb-10"></app-seperator>

      <!-- share-and-like section -->
      <app-share-and-like-section
        :likes="projects[projectID].likes"
        id="pd-share-and-like-section"
        class="overflow-hidden w-10/12 m-auto mb-10"
      ></app-share-and-like-section>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import likeSvg from "../../assets/social/like.svg?inline?";
import shareSvg from "../../assets/social/share.svg?inline?";

import herobanner from "../../shared/components/Herobanner.vue";
import textSection from "../../shared/components/TextSection.vue";
import seperator from "../../shared/components/Seperator.vue";
import gallery from "../../shared/components/Gallery.vue";
import participantsSection from "./components/participants-section/ParticipantsSection";
import shareAndLikeSection from "./components/share-and-like-section/ShareAndLikeSection";

export default {
  data() {
    return {
      projectID: this.$route.params.id
    };
  },
  components: {
    appHerobanner: herobanner,
    appTextSection: textSection,
    appSeperator: seperator,
    appGallery: gallery,
    appParticipantsSection: participantsSection,
    appShareAndLikeSection: shareAndLikeSection
  },
  computed: {
    ...mapGetters(["projects"])
  }
};
</script>
