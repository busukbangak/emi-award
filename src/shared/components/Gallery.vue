<template>
  <div style="background: #163645; width:100%; position:absolute; left: 0;" class="mt-6 mb-6">
    <h2 class="title text-center text-4xl font-bold text-white p-6">{{title}}</h2>
    <div class="imageSection" style="width:74%; margin: auto; position:relative;">
      <img
        :src="images[currentImage]"
        style="margin: auto; height: 600px; object-fit: cover;"
        class="previewImage mb-6 mt-6"
      />
      <div @click="previousPhoto" class="arrow-left"></div>
      <div @click="nextPhoto" class="arrow-right"></div>
    </div>

    <div class="thumbnailBar flex overflow-hidden" style="width: 74%; margin: 50px auto;">
      <div v-for="(image, index) in images" :key="index" class="w-full overflow-hidden">
        <img
          @click="swapImage($event)"
          :src="image"
          style="width: 80%; height: 150px; object-fit: cover; cursor: pointer; margin: auto; border: 1px solid white;"
          :class="[isCurrentImage(image) ? 'selectedImage' : '']"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: String
  },
  data() {
    return {
      currentImage: 0,
      images: [
        "https://www.uni-luebeck.de/fileadmin/_processed_/e/c/csm_EMI-Award_e6fe329ffc.jpg",
        "https://www.uni-luebeck.de/fileadmin/_processed_/2/6/csm_EMI2018_ATI_d1d913b43a.jpg",
        "https://www.uni-luebeck.de/fileadmin/_processed_/9/5/csm_EMI19_BP002_66601e9cbb.jpg",
        "https://www.uni-luebeck.de/fileadmin/_processed_/2/3/csm_3-01_34c85001cd.jpg",
        "https://www.uni-luebeck.de/fileadmin/_processed_/c/3/csm_EMI19_BP001_b7ffa3920a.jpg"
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
      const clickedImageIndex = this.images.findIndex(imagePath => {
        return imagePath == path;
      });
      this.currentImage = clickedImageIndex;
    }
  }
};
</script>

<style lang="scss" scoped>
.arrow-right {
  cursor: pointer;
  position: absolute;
  top: 225px;
  right: 0;
  width: 0;
  height: 0;
  border-top: 25px solid transparent;
  border-bottom: 25px solid transparent;
  border-left: 25px solid white;
}

.arrow-left {
  cursor: pointer;
  position: absolute;
  top: 225px;
  width: 0;
  height: 0;
  border-top: 25px solid transparent;
  border-bottom: 25px solid transparent;
  border-right: 25px solid white;
}
</style>

<style lang="scss" scoped>
.selectedImage {
  border: 2px solid orange !important;
}

@media (max-width: 1024px) {
  .arrow-left {
    padding-left: 15px;
  }
  .arrow-right {
    padding-right: 15px;
  }
  .title {
    display: none;
  }
  .thumbnailBar {
    display: none;
  }
  .previewImage {
      width: 100%;
  }
  .imageSection {
    width: 100% !important;
  }
}
</style>