<template>
  <a-entity look-at="#zero">
    <!-- ProjektBild -->
    <a-image width="1" height="0.751" :src="image"></a-image>

    <!-- Rahmen -->
    <a-gltf-model src="#frame_standard" scale="1.7 1.7 1.7"></a-gltf-model>
  </a-entity>
</template>

<script>
import AutoImage from "./AutoImage"

export default {
  name: 'PictureGallery',
  props: {
    image: String
  },
  created: function () {
    
  },
  components: {
    AutoImage
  },
  methods: {
  }
}

</script>