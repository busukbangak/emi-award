<template>
  <a-entity>
    <!-- Zurueck Button -->
    <a-gltf-model class="clickable" look-at="#zero" src="#button_project" scale="1.25 1.25 1.25" position="0.0 0.5 -2.0" scale-on-mouseenter="to: 1.5 1.5 1.5" scale-on-mouseleave="to: 1.25 1.25 1.25" cursor-listener-skybox follow-camera="objectRadius: 2;">
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.01 0.025" :value="$t('pages.emiRoom.backToProjectButton')" color="white" align="center" width="1.5"></a-text>
    </a-gltf-model>
  </a-entity>
</template>

<script>

export default {
  name: 'Skybox',
  props: {
    // Datenleitung 
    bus: Object
  },
  components: {},
  created: function () {
    // Richte Raum dem Benutzer aus
    this.bus.$emit('setRotation', 'skybox');
  },
  methods: {}
}
</script>