<template>
  <div class="shadow-2xl">
    <transition name="back-to-top-fade">
      <div
        id="backToTop"
        class="fixed cursor-pointer bg-orange-600 hover:bg-orange-500 w-12 h-12 text-white rounded-sm text-center text-4xl bottom-0 right-0 mr-6 mb-6 text-center align-middle flex flex-col-reverse"
        v-show="visible"
        @click="$scrollToTop"
      >
        <top-svg class="mx-auto text-white fill-current"></top-svg>
      </div>
    </transition>
  </div>
</template>

<script>
import topSvg from "../../assets/top.svg?inline";

export default {
  components: {
    topSvg
  },
  props: {
    visibleoffset: {
      type: [String, Number],
      default: 600
    }
  },
  data() {
    return {
      visible: false
    };
  },
  mounted() {
    window.addEventListener("scroll", this.catchScroll);
  },
  destroyed() {
    window.removeEventListener("scroll", this.catchScroll);
  },
  methods: {
    catchScroll() {
      this.visible = window.pageYOffset > parseInt(this.visibleoffset);
    }
  }
};
</script>

<style lang="scss" scoped>
.back-to-top-fade-enter-active,
.back-to-top-fade-leave-active {
  transition: opacity 0.7s;
}
.back-to-top-fade-enter,
.back-to-top-fade-leave-to {
  opacity: 0;
}
</style>