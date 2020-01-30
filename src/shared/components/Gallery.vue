<template >
  <div
    style="background: #343434; margin: 0 auto 0; display: flex; flex-direction: column;"
    class="galleryContainer"
  >
    <h2 class="title text-center text-4xl font-bold text-white p-6">{{title}}</h2>

    <div style="margin: auto; display: flex;" class="previewContainer">
      <div @click="previousPhoto" class="arrow-left">
        <leftSvg />
      </div>

      <div class="imageSection" style="margin:auto;">
        <img
          :src="images[currentImage]"
          style="object-fit: cover; width: 100%; height: 500px; margin: auto;"
          class="previewImage"
        />
        <div class="thumbnailBar flex overflow-hidden mt-6 mb-10">
          <div v-for="(image, index) in images" :key="index" class="thumbnail overflow-hidden">
            <img
              @click="swapImage($event)"
              :src="image"
              :class="[isCurrentImage(image) ? 'selectedImage' : '']"
            />
          </div>
        </div>
      </div>

      <div @click="nextPhoto" class="arrow-right">
        <rightSvg />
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
    title: String
  },
  data() {
    return {
      currentImage: 0,
      images: [
        "./assets/g1.jpg",
        "./assets/g2.jpg",
        "./assets/g3.jpg",
        "./assets/g4.jpg",
        "./assets/g5.jpg"
      ]
    };
  },
  methods: {
    isCurrentImage(photo) {
      return this.images[this.currentImage] == photo ? true : false;
    },
    nextPhoto() {
      if (this.images[this.currentImage + 1]) {
        this.currentImage++;
      } else {
        this.currentImage = 0;
      }
    },
    previousPhoto() {
      if (this.images[this.currentImage - 1]) {
        this.currentImage--;
      } else {
        this.currentImage = this.images.length - 1;
      }
    },
    swapImage($event) {
      const path = $event.srcElement.currentSrc;
      const imgName = path.split("/")[path.split("/").length - 1];
      const clickedImageIndex = this.images.findIndex(imagePath => {
        return imagePath.includes(imgName);
      });
      this.currentImage = clickedImageIndex;
    }
  }
};
</script>

<style lang="scss" scoped>
.galleryContainer {
  width: 80%;
}

.previewContainer {
  width: 100%;
}
.selectedImage {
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

  .galleryContainer {
    width: 100%;
  }
  .thumbnailBar {
    display: none;
  }
  .imageSection {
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

