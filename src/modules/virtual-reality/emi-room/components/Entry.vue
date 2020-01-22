<template>
  <a-entity look-at="#gallery">
    <a-plane width="0.6" height="0.5" color="#000"> </a-plane>
    <a-gltf-model v-bind:src="'#' + getFrameModel(placement)"></a-gltf-model>
  </a-entity>
</template>

<script>
export default {
  name: 'Entry',
    props: {
      placement: Number
    },
    methods: {
      getFrameModel(placement) {
        // Bekomme den richtigen Rahmen je Platzierung

        if (placement == 1) {
          return "frame_first";
        }else if (placement == 2) {
          return "frame_second";
        }else if (placement == 3) {
          return "frame_third";
        }else {
          return "frame_standard";
        }
      }
    }
}
</script>