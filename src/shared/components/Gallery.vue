<template >
  <div class="componentWrapper bg-gray-1337">
    <div
      class="flex flex-col m-auto galleryContainer bg-gray-1337 w-full"
      :class="[`lg:w-${galleryPageMargin}`]"
    >
      <h2 class="title text-center text-4xl font-medium text-white p-6">{{title | uppercase}}</h2>

      <div style="margin: auto; display: flex;" class="previewContainer">
        <div @click="previousMedia" class="arrow-left">
          <leftSvg />
        </div>

        <div class="mediaSection w-full" style="margin:auto;">
          <img
            :src="media[currentMediaIndex]"
            style="width: 100%; height: 500px; margin: auto;"
            class="previewMedia object-cover lg:object-contain"
          />
          <div class="thumbnailBar flex overflow-hidden mt-6 mb-10">
            <div v-for="(medium, index) in media" :key="index" class="thumbnail overflow-hidden">
              <img
                @click="swapMedia($event)"
                :src="medium"
                style="max-height: 200px;"
                :class="[isCurrentMedia(medium) ? 'selectedMedia' : '']"
              />
            </div>
          </div>
        </div>

        <div @click="nextMedia" class="arrow-right">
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
      currentMediaIndex: 0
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
      if (this.media[this.currentMediaIndex - 1]) {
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
    }
  }
};
</script>

<style lang="scss" scoped>
.previewContainer {
  width: 100%;
}
.selectedMedia {
  border: 2px solid #fc7f31 !important;
}
.arrow-left {
  cursor: pointer;
  color: white;
  margin-top: 225px;

  &:hover {
    color: #fc7f31;
  }
}

.arrow-right {
  cursor: pointer;
  color: white;
  margin-top: 225px;

  &:hover {
    color: #fc7f31;
  }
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

