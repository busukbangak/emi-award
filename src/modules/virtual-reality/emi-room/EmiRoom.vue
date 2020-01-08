<template>
  <div>
    <a-scene background="color: #FAFAFA">
      <a-entity id="gallery" layout="type: circle; radius: 3; plane: xz;" position="0 0 0" animation="property: rotation; to: 0 360 0; loop: true; dur: 30000; easing: linear">
        <Plane />
        <Plane />
        <Plane />
        <Plane />
        <Plane />
        <Plane />
        <Plane />
        <Plane />
        <Plane />
        <Plane />
      </a-entity>
      <a-camera position="0 0 0"></a-camera>
    </a-scene>
  </div>
</template>

<script>
require('aframe');
require('aframe-layout-component');
require('aframe-look-at-component');

import Box from "./components/Box"
import Plane from "./components/Plane"

export default {
  components: {
    Box,
    Plane
  },
  created: function () {
    var gallery = document.querySelector('#gallery');
    //gallery.setAttribute('position', '-2 1 -4');
  },
  methods: {}
}

</script>