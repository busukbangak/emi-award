<template>
  <div>
    <transition name="back-to-top-fade">
      <div
        id="backToTop"
        class="fixed cursor-pointer bg-orange-13337 hover:bg-orange-400 w-12 h-12 text-white rounded-sm text-center text-4xl"
        style="bottom: 30px; right: 30px; box-shadow: 2px 2px 2px 1px rgba(0, 0, 0, 0.2);"
        v-show="visible"
        @click="backToTop"
      >
        <p style="position: relative;bottom: 6px; font-weight: 900;">&and;</p>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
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
    },

    backToTop() {
      window.scrollTo(0, 0);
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