<template>
  <a-entity look-at="#zero">
    <!-- Projektbild -->
    <AutoImage :maxWidth="0.8" :maxHeight="0.6" position="0.0 0.0 -0.02" :src="getImage()" />

    <!-- Rahmen -->
    <Frame :placement="project.placement" />
    
    <!-- Projekttitel -->
    <a-plane color="black" width="0.798" height="0.09" position="0.0 -0.255 -0.015">
      <a-text :value="project.title" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="center" width="1.25" position="0.0 0.01 0.01"></a-text>
    </a-plane>

    <!-- Projektkategorie -->
    <a-plane color="black" width="0.2" height="0.09" position="0.28 0.255 -0.015">
      <a-text :value="project.categories[0]" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="center" width="1.25" position="0.0 0.01 0.01"></a-text>
    </a-plane>
    
    <!-- Hinweis auf 3-D Modell -->
    <a-cylinder v-if="hasObject()" color="#000000" height="0.05" radius="0.08" position="0.3 0.44 -0.025" rotation="90 0 0" segments-radial="6">
      <a-text value="3D" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="center" width="1.8" rotation="-90 0 0" position="0.0 0.03 -0.01"></a-text>
    </a-cylinder>

    <!-- Projektbutton -->
    <a-gltf-model src="#button_project" class="clickable" :id="project.id" position="0 -0.5 0" scale-on-mouseenter scale-on-mouseleave cursor-listener-project>
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.03 0.05" value="Zum Projekt" color="white" align="center" width="1.5"></a-text>
    </a-gltf-model>
  </a-entity>
</template>

<script>
import Frame from "./Frame"
import AutoImage from "./AutoImage"

export default {

name: 'Entry',
  props: {
    // Das Projekt
    project: Object
  },
  components: {
    Frame,
    AutoImage
  },
  methods: {
    getImage: function() {
      // Bekomme das Projektbild
      return this.project.media.images[0];
    },
    hasObject: function() {
      // Ueberpruefung auf 3-D Modell
      return !(this.project.media.gltfObject["path"] === "");
    }
  }
}

</script>