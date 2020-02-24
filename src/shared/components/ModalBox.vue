<template>
  <div :class="[isVisible ? 'visible' : 'invisible']">
    <div
      @click="hideModal()"
      class="w-full h-full bg-gray-900 fixed top-0 right-0 bottom-0 left-0 m-auto z-50 opacity-50"
    ></div>
    <div
      id="modal"
      class="pl-6 pr-6 pt-3 bg-gray-800 fixed top-0 right-0 bottom-0 left-0 m-auto z-50"
    >
      <div id="modal-header" class="flex justify-between">
        <div id="modal-title" class="text-xl text-white mt-3">{{ title | uppercase }}</div>
        <div
          @click="hideModal()"
          id="modal-close-button"
          class="text-3xl text-white cursor-pointer hover:text-gray-500"
        >&times;</div>
      </div>
      <div id="modal-content">
        <slot></slot>
      </div>
      <div id="modal-footer">
        <slot name="footer"></slot>
      </div>
    </div>
  </div>
</template>

<script>
/* TODO: Revamp modalbox to not be hardcoded for the shareOptions 
-> Fit modalbox width/height to dynamically increase size depending on its childs content
*/

export default {
  props: {
    title: String,
    width: String,
    height: String
  },
  data() {
    return {
      isVisible: false
    };
  },
  methods: {
    hideModal() {
      document.body.style.overflowY = "auto";
      this.isVisible = false;
    },
    showModal() {
      document.body.style.overflowY = "hidden";
      this.isVisible = true;
    }
  }
};
</script>

<style lang="scss" scoped>
// TODO: Make this dynamic and not hardcoded by the share options dialog
#modal {
  width: 26rem;
  height: 10rem;
}

@media (max-width: 640px) {
  #modal {
    width: 16rem;
    height: 15rem;
  }
}
</style>