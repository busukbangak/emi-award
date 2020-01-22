<template>
  <a-entity look-at="#gallery">
    <!-- ProjektBild -->
    <a-image width="0.6" height="0.5" v-bind:src="getImage()"></a-image>

    <!-- Rahmen -->
    <a-gltf-model v-bind:src="'#' + getFrameModel(project.placement)"></a-gltf-model>

    <!-- Projekt Button -->
    <a-gltf-model src="#button_project" position="0 -0.5 0" animation__mouseenter="property: scale; to: 1.2 1.2 1.2; dur: 300; startEvents: mouseenter" animation__mouseleave="property: scale; to: 1.0 1.0 1.0; dur: 300; startEvents: mouseleave"></a-gltf-model>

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