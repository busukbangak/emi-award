<template>
  <app-text-section :titleFirstLine="$t('pages.projectDetailPage.shareAndLike')">
    <div class="flex lg:justify-end" style="margin-right: 5px;">
      <a href="#">
        <share-svg class="w-10 h-10 fill-current hover:text-gray-700"></share-svg>
      </a>
      <a href="#" class="relative">
        <like-svg class="w-10 h-10 fill-current hover:text-gray-700"></like-svg>
        <div
          v-if="likes != 0"
          id="likeBadge"
          style="width: 20px; height: 20px; background: orange; position: absolute;top: 0; right: 0;border-radius: 50%;margin-top: -5px; margin-right: -5px;"
        ><p class="text-xs text-center mt-px text-white font-medium">{{likes}}</p></div>
      </a>
    </div>
  </app-text-section>
</template>


<script>
import textSection from "../../../../shared/components/TextSection";
import shareSvg from "../../../../assets/social/share.svg?inline";
import likeSvg from "../../../../assets/social/like.svg?inline";

/* TODO: Make working like button */
/* TODO: Make working share dialog */
/* TODO: Parallax effect */
export default {
  props: {
    likes: Number
  },
  components: {
    appTextSection: textSection,
    shareSvg,
    likeSvg
  }
};
</script>
