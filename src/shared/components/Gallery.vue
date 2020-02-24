<template >
  <div class="componentWrapper bg-gray-900">
    <div
      class="flex flex-col m-auto galleryContainer bg-gray-900 w-full"
      :class="[`lg:w-${galleryPageMargin}`]"
    >
      <h2 class="title text-center text-4.5xl font-medium text-white p-6">{{title | uppercase}}</h2>

      <div style="margin: auto; display: flex;" class="previewContainer">
        <div @click="previousMedia" class="arrow-left hover:text-orange-500">
          <leftSvg />
        </div>

        <div 
        @touchstart="startSwipe"
        @touchend="endSwipe"
        class="mediaSection w-full" style="margin:auto;">
          <img
            :src="media[currentMediaIndex]"
            style="width: 100%; height: 500px; margin: auto;"
            class="previewMedia object-cover lg:object-contain"
          />
          <div class="thumbnailBar flex overflow-hidden mt-6 mb-10 justify-center">
            <div v-for="(medium, index) in media" :key="index" class="thumbnail overflow-hidden">
              <img
                @click="swapMedia($event)"
                :src="medium"
                style="max-height: 100px;"
                :class="[isCurrentMedia(medium) ? 'selectedMedia' : '']"
              />
            </div>
          </div>
        </div>

        <div @click="nextMedia" class="arrow-right hover:text-orange-500">
          <rightSvg />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import leftSvg from "../../assets/gallery/left.svg?inline";
import rightSvg from "../../assets/gallery/right.svg?inline";

export default {
  components: {
    leftSvg: leftSvg,
    rightSvg: rightSvg
  },
  props: {
    title: String,
    media: Array,
    galleryPageMargin: String
  },
  data() {
    return {
      currentMediaIndex: 0,
      xTouchStartPos: 0,
    };
  },
  methods: {
    isCurrentMedia(photo) {
      return this.media[this.currentMediaIndex] == photo ? true : false;
    },
    nextMedia() {
      if (this.media[this.currentMediaIndex + 1]) {
        this.currentMediaIndex++;
      } else {
        this.currentMediaIndex = 0;
      }
    },
    previousMedia() {
      if (this.media[this.currentMediaIndex - 1 ]) {
        this.currentMediaIndex--;
      } else {
        this.currentMediaIndex = this.media.length - 1;
      }
    },
    swapMedia($event) {
      const path = $event.srcElement.currentSrc;
      const mediaName = path.split("/")[path.split("/").length - 1];
      const clickedMediaIndex = this.media.findIndex(mediaPath => {
        return mediaPath.includes(mediaName);
      });
      this.currentMediaIndex = clickedMediaIndex;
    },
    startSwipe($event) {
      this.xTouchStartPos = $event.changedTouches[0].pageX;
      console.log(this.xTouchStartPos)
    },
    endSwipe($event) {
      if(this.xTouchStartPos > $event.changedTouches[0].pageX) {
        this.nextMedia();
      } else {
        this.previousMedia();
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.previewContainer {
  width: 100%;
}
.selectedMedia {
  border: 2px solid #dd6b20 !important;
}
.arrow-left {
  cursor: pointer;
  color: white;
  margin-top: 225px;

}

.arrow-right {
  cursor: pointer;
  color: white;
  margin-top: 225px;

}

.thumbnail {
  margin: 1px;
  &:hover {
    border: solid white 1px;
    cursor: pointer;
  }
}

@media (max-width: 1024px) {
  .title {
    display: none;
  }
  .thumbnailBar {
    display: none;
  }
  .mediaSection {
    position: relative;
    width: 100%;
  }

  .arrow-left {
    position: absolute;
    z-index: 10;
  }

  .arrow-right {
    position: absolute;
    right: 0;
  }
}
</style>

