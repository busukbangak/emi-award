<template>
  <a-entity look-at="#gallery">
    <!-- ProjektBild -->
    <a-image width="0.6" height="0.5" v-bind:src="getImage()"></a-image>

    <!-- Rahmen -->
    <a-gltf-model v-bind:src="'#' + getFrameModel(project.placement)"></a-gltf-model>
  </a-entity>
</template>

<script>
export default {
  name: 'Entry',
    props: {
      // Das Projekt
      project: Object
    },
    methods: {
      getImage() {
        // Bekomme das Projektbild
        return this.project.media[0];
      },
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