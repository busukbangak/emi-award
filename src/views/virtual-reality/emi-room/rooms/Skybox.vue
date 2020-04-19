<template>
  <a-entity>
    <!-- Back button to the detail room-->
    <a-gltf-model class="clickable" look-at="#zero" src="#button_project" scale="1.25 1.25 1.25" position="0.0 0.5 -2.0" scale-on-mouseenter="to: 1.5 1.5 1.5" scale-on-mouseleave="to: 1.25 1.25 1.25" cursor-listener-skybox follow-camera="objectRadius: 2;">
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.01 0.025" :value="$t('pages.emiRoom.backToProjectButton')" color="white" align="center" width="1.5"></a-text>
    </a-gltf-model>
  </a-entity>
</template>

<script>
/**
 * This component represent the room for the 360 degree images
 * 
 * @author Jan von der Brelje
 * Last edit date: 16.04.2020
 * Last edit by: Jan von der Brelje
 */

export default {
  name: 'Skybox',
  props: {
    /**
     * Bus for communication
     */
    bus: Object
  },
  created: function () {
    /**
     * Triggers when the room is created to rotate the room to the user
     *
     * @property {string} detail Current room
     */
    this.bus.$emit('setRotation', 'skybox');
  },
  methods: {}
}
</script>