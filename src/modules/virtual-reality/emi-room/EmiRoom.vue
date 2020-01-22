<template>
  <div>
    <!-- Uebersicht Szene -->
    <a-scene background="color: #FAFAFA">

      <!-- Modele -->
      <a-assets>
        <!-- Rahmen -->
        <a-asset-item id="frame_first" src="/assets/models/frames/frame_first.gltf"></a-asset-item>
        <a-asset-item id="frame_second" src="/assets/models/frames/frame_second.gltf"></a-asset-item>
        <a-asset-item id="frame_third" src="/assets/models/frames/frame_third.gltf"></a-asset-item>
        <a-asset-item id="frame_standard" src="/assets/models/frames/frame_standard.gltf"></a-asset-item>

        <!-- Buttons -->
        <a-asset-item id="button_project" src="/assets/models/buttons/button_project.gltf"></a-asset-item>
        <a-asset-item id="button_year" src="/assets/models/buttons/button_year.gltf"></a-asset-item>
      </a-assets>

      <!-- Boden -->
      <a-cylinder color="#616161" height="0.1" radius="3" position="0 -1 0" segments-radial="6"></a-cylinder>

      <!-- Projekte -->
      <a-entity id="gallery" layout="type: circle; radius: 2; plane: xz;" position="0 0 0" animation="property: rotation; to: 0 360 0; loop: true; dur: 80000; easing: linear">
        <Entry v-for="project in projects" :project="project" :key="project._id"/>
      </a-entity>

      <!-- Buttons zum Auswaehlen des Jahres -->
      <a-gltf-model look-at="#gallery" src="#button_year" :position="calcCirclePosition(3, 1*(Math.PI/8), 1.2)" animation__mouseenter="property: scale; to: 1.2 1.2 1.2; dur: 300; startEvents: mouseenter" animation__mouseleave="property: scale; to: 1.0 1.0 1.0; dur: 300; startEvents: mouseleave"></a-gltf-model>
      <a-gltf-model look-at="#gallery" src="#button_year" :position="calcCirclePosition(3, 2*(Math.PI/8), 1.2)" animation__mouseenter="property: scale; to: 1.2 1.2 1.2; dur: 300; startEvents: mouseenter" animation__mouseleave="property: scale; to: 1.0 1.0 1.0; dur: 300; startEvents: mouseleave"></a-gltf-model>
      <a-gltf-model look-at="#gallery" src="#button_year" :position="calcCirclePosition(3, 3*(Math.PI/8), 1.2)" animation__mouseenter="property: scale; to: 1.2 1.2 1.2; dur: 300; startEvents: mouseenter" animation__mouseleave="property: scale; to: 1.0 1.0 1.0; dur: 300; startEvents: mouseleave"></a-gltf-model>
      <a-gltf-model look-at="#gallery" src="#button_year" :position="calcCirclePosition(3, 4*(Math.PI/8), 1.2)" animation__mouseenter="property: scale; to: 1.2 1.2 1.2; dur: 300; startEvents: mouseenter" animation__mouseleave="property: scale; to: 1.0 1.0 1.0; dur: 300; startEvents: mouseleave"></a-gltf-model>

      <!-- Kamera -->
      <a-camera fov="60" position="0 0 0">
        <a-cursor></a-cursor>
      </a-camera>
    </a-scene>
  </div>
</template>

<script>
require('aframe');
require('aframe-layout-component');
require('aframe-look-at-component');

import Box from "./components/Box"
import Entry from "./components/Entry"
import { mapGetters } from 'vuex'

export default {
  components: {
    Box,
    Entry
  },
  created: function () {
    var gallery = document.querySelector('#gallery');
    //gallery.setAttribute('position', '-2 1 -4');
  },
  methods: {
    calcCirclePosition: function(radius, angle, yPos) {
      const xPos = radius*Math.sin(angle);
      const zPos = radius*Math.cos(angle);

      return String(xPos)+' '+String(yPos)+' '+ String(zPos);
    }
  },
  computed: {
    ...mapGetters([
      'projects'
    ])
  }
}

</script>