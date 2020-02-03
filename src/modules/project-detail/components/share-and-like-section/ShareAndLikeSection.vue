<template>
  <div>
    <app-text-section :titleFirstLine="$t('pages.projectDetailPage.shareAndLike')">
      <div class="flex lg:justify-end" style="margin-right: 5px;">
        <share-svg @click="openShareDialog" class="w-10 h-10 fill-current hover:text-gray-700 cursor-pointer"></share-svg>
        <div class="relative">
          <like-svg @click="likes++" class="w-10 h-10 fill-current hover:text-gray-700 cursor-pointer"></like-svg>
          <div
            v-if="likes != 0"
            id="likeBadge"
            style="width: 20px; height: 20px; background: orange; position: absolute;top: 0; right: 0;border-radius: 50%;margin-top: -5px; margin-right: -5px;"
          >
            <p class="text-xs text-center mt-px text-white font-medium">{{likes}}</p>
          </div>
        </div>
      </div>
    </app-text-section>
    <app-modal-box ref="modal" :title="$t('pages.misc.dialogs.share')">
      <app-share-options></app-share-options>
    </app-modal-box>
  </div>
</template>


<script>
import textSection from "../../../../shared/components/TextSection";
import shareSvg from "../../../../assets/social/share.svg?inline";
import likeSvg from "../../../../assets/social/like.svg?inline";
import shareOptions from "../share-options/ShareOptions";
import modalBox from "../../../../shared/components/ModalBox";

/* TODO(HIGH): Make working like button */
/* TODO(EMI): Make working share dialog */
/* TODO(EMI): Parallax effect */
export default {
  props: {
    likes: Number
  },
  components: {
    appTextSection: textSection,
    shareSvg,
    likeSvg,
    appShareOptions: shareOptions,
    appModalBox: modalBox
  },
  methods: {
    openShareDialog () {
      this.$refs.modal.showModal();
    }
  }
};
</script>
