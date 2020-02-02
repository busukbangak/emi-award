<template>
  <div class="flex flex-wrap overflow-hidden">
    <!-- herobanner section -->
    <app-hero-banner
      id="pd-herobanner-section"
      class="w-full overflow-hidden mb-10"
      :image="$t(`projects[2].media.images[0]`)"
      :titleFirstLine="$t('projects[2].title')"
      :subtitleFirstLine="$t('projects[2].subtitle')"
      :isTextCentered="true"
      :textPageMargin="'10/12'"
      :backgroundOverlayOpacity="75"
      :scrollToID="'pd-description-section'"
    ></app-hero-banner>

    <!-- description section -->
    <app-text-section
      id="pd-description-section"
      class="overflow-hidden w-10/12 m-auto mb-16"
      :titleFirstLine="$t('pages.projectDetailPage.description')"
      :titleSecondLine="`${projects[2].title}?`"
    >{{$t('projects[2].description')}}</app-text-section>

    <!-- gallery section -->
    <app-gallery
      id="pd-gallery-section"
      class="w-full overflow-hidden mb-10"
      :media="$t('projects[2].media.images')"
      :galleryPageMargin="'10/12'"
    ></app-gallery>

    <!-- topic section -->
    <app-text-section
      id="pd-topic-section"
      class="overflow-hidden w-10/12 m-auto mb-10"
      :titleFirstLine="$t('pages.projectDetailPage.topic')"
    >{{$t('projects[2].topic')}}</app-text-section>

    <!-- separator -->
    <app-seperator id="lp-landing-page-separator" class="overflow-hidden w-10/12 m-auto mb-10"></app-seperator>

    <!-- approach section -->
    <app-text-section
      id="pd-approach-section"
      class="overflow-hidden w-10/12 m-auto mb-10"
      :titleFirstLine="$t('pages.projectDetailPage.approach')"
    >{{$t('projects[2].approach')}}</app-text-section>

    <!-- separator -->
    <app-seperator id="lp-landing-page-separator" class="overflow-hidden w-10/12 m-auto mb-10"></app-seperator>

    <!-- conclusion section -->
    <app-text-section
      id="pd-conclusion-section"
      class="overflow-hidden w-10/12 m-auto mb-10"
      :titleFirstLine="$t('pages.projectDetailPage.conclusion')"
    >{{$t('projects[2].conclusion')}}</app-text-section>

    <!-- separator -->
    <app-seperator id="lp-landing-page-separator" class="overflow-hidden w-10/12 m-auto mb-10"></app-seperator>

    <!-- participants section -->
    <app-participants-section
      :participants="projects[2].participants"
      id="pd-share-and-like-section"
      class="overflow-hidden w-10/12 m-auto mb-10"
    ></app-participants-section>

    <!-- separator -->
    <app-seperator id="lp-landing-page-separator" class="overflow-hidden w-10/12 m-auto mb-10"></app-seperator>

    <!-- share-and-like section -->
    <app-share-and-like-section
      :likes="projects[2].likes"
      id="pd-share-and-like-section"
      class="overflow-hidden w-10/12 m-auto mb-10"
    ></app-share-and-like-section>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import likeSvg from "../../assets/social/like.svg?inline?";
import shareSvg from "../../assets/social/share.svg?inline?";

import heroBanner from "../../shared/components/Herobanner.vue";
import textSection from "../../shared/components/TextSection.vue";
import seperator from "../../shared/components/Seperator.vue";
import gallery from "../../shared/components/Gallery.vue";
import participantsSection from "./components/participants-section/ParticipantsSection";
import shareAndLikeSection from "./components/share-and-like-section/ShareAndLikeSection";
/* TODO: Load project dynamically */

export default {
  props: {
    projectID: Number
  },
  components: {
    appHeroBanner: heroBanner,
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
