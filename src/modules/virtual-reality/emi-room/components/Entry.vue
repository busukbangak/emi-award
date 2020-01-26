<template>
  <a-entity look-at="#zero">
    <!-- ProjektBild -->
    <a-image width="0.6" height="0.5" :src="getImage()"></a-image>

    <!-- Rahmen -->
    <Frame :placement="project.placement" />
    
    <!-- Projekt Button -->
    <a-gltf-model src="#button_project" class="clickable" :id="project.title" position="0 -0.5 0" scale-on-mouseenter scale-on-mouseleave cursor-listener-project></a-gltf-model>
  </a-entity>
</template>

<script>
import Frame from "./Frame"

export default {

  name: 'Entry',
    props: {
      // Das Projekt
      project: Object
    },
    components: {
      Frame
    },
    methods: {
      getImage: function() {
        // Bekomme das Projektbild
        return this.project.media[0];
      },
      getFrameModel: function(placement) {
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