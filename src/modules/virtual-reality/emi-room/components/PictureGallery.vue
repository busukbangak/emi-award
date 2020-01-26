<template>
  <a-entity look-at="#zero">
    <!-- ProjektBild -->
    <a-image width="1" height="0.751" :src="image"></a-image>

    <!-- Rahmen -->
    <Frame :placement="placement" scale="1.7 1.7 1.7" />

    <!-- Buttons -->
    <a-cylinder class="clickable" id="gallery-left-control" position="0.9 0 0" rotation="0 90 90" color="#616161" segments-radial="3" height="0.1" radius="0.15" scale-on-mouseenter scale-on-mouseleave></a-cylinder>
    <a-cylinder class="clickable" id="gallery-right-control" position="-0.861 0 0" rotation="0 -90 90" color="#616161" segments-radial="3" height="0.1" radius="0.15" scale-on-mouseenter scale-on-mouseleave></a-cylinder>
  </a-entity>
</template>

<script>
import Frame from "./Frame"

export default {
  name: 'PictureGallery',
  props: {
    // Galeriebild
    image: String,

    // Platzierung des Projektes
    placement: Number
  },
  created: function () {},
  components: {
    Frame
  },
  methods: {}
}

</script>