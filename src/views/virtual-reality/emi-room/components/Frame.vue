<template>
  <!-- Frame-model -->
  <a-gltf-model :src="'#' + getFrameModel(placement)"></a-gltf-model>
</template>

<script>
/**
 * This component represent a 3-D frame for the projects
 * 
 * @author Jan von der Brelje
 * Last edit date: 14.04.2020
 * Last edit by: Jan von der Brelje
 */

export default { 
  name: 'Frame',
  props: {
    /**
     * Placement of the project
     */
    placement: Number
  },
  methods: {
    /**
     * Get the correct frame model relating to the placement
     *
     * @param {number} placement - Placement of the project
     * @return {string} The string for the correct model of the frame
     */
    getFrameModel: function(placement) {
      // Set the correct frame-model (gold, silver, bronze, normal) relating to the placement
      if (this.placement == 1) {
        return "frame_first";
      }else if (this.placement == 2) {
        return "frame_second";
      }else if (this.placement == 3) {
        return "frame_third";
      }else {
        return "frame_standard";
      }
    }
  }
}

</script>