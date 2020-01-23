<template>
  <a-gltf-model class="clickable" :id="year" look-at="#gallery" src="#button_year" :position="position" scale-on-mouseenter scale-on-mouseleave cursor-listener-year>
    <a-text position="0 0 0.05" :value="year" color="white" align="center" width="3"></a-text>
  </a-gltf-model>
</template>

<script>

export default {
  name: 'ButtonYear',
  props: {
    // Das Projekt
    position: String,

    // Das Jahr
    year: Number
  },
  created: function () {
  }
}

</script>