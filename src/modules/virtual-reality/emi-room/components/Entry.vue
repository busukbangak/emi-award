<template>
  <a-entity look-at="#zero">
    <!-- ProjektBild -->
    <a-image width="0.6" height="0.5" position="0.0 0.0 -0.02" :src="getImage()"></a-image>

    <!-- Rahmen -->
    <Frame :placement="project.placement" />

    <a-plane color="black" width="0.6" height="0.12" position="0.0 -0.2 -0.01">
      <a-text :value="project.title" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="center" width="1.25" position="0.0 0.01 0.01"></a-text>
    </a-plane>
    <!-- Projekt Button -->
    <a-gltf-model src="#button_project" class="clickable" :id="project.title" position="0 -0.5 0" scale-on-mouseenter scale-on-mouseleave cursor-listener-project>
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.03 0.05" value="Zum Projekt" color="white" align="center" width="1.5"></a-text>
    </a-gltf-model>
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