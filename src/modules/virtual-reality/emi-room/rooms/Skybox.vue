<template>
  <a-entity>
    <a-gltf-model class="clickable" look-at="#zero" src="#button_project" scale="1.25 1.25 1.25" position="0.0 0.5 -2.0" scale-on-mouseenter="to: 1.5 1.5 1.5" scale-on-mouseleave="to: 1.25 1.25 1.25" cursor-listener-skybox>
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.01 0.025" value="Zurück zum Projekt" color="white" align="center" width="1.5"></a-text>
    </a-gltf-model>

    <!-- Skybox -->
    <a-sky id="image-360" radius="10" :src="skybox"></a-sky>
  </a-entity>
</template>

<script>

export default {
  name: 'Skybox',
  props: {
    // Bild der Skybox
    skybox: String,

    // Datenleitung 
    bus: Object
  },
  components: {},
  created: function () {
    this.bus.$emit('setRotation', 'detail');
  },
  methods: {}
}
</script>