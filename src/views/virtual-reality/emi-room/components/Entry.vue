<template>
  <a-entity look-at="#zero">
    <!-- Teaser-image of the project -->
    <AutoImage :maxWidth="0.8" :maxHeight="0.6" position="0.0 0.0 -0.02" :src="getImage()" />

    <!-- Frame of the project -->
    <Frame :placement="project.placement" />
    
    <!-- Title of the project -->
    <a-plane color="black" width="0.798" height="0.09" position="0.0 -0.255 -0.015">
      <a-text :value="project.title" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="center" width="1.25" position="0.0 0.01 0.01"></a-text>
    </a-plane>

    <!-- Category of the project -->
    <a-text :value="project.categories[0]" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="right" width="1.25" position="0.35 0.26 -0.015">
      <a-plane color="black" :width="(calcBackgroundWidth((project.categories[0]).length)).toString()" height="0.1" :position="calcBackgroundPosition((project.categories[0]).length)"></a-plane>
    </a-text>

    <!-- Hint for 360 degree image -->
    <a-gltf-model v-if="hasSkyboxes()" src="#button_360" scale="0.42 0.42 0.42" :position="calcSkyboxHintPosition(0.435, 0.0)">
       <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0.01 0.04 0.01" value="360°" color="white" align="center" width="3.8"></a-text>
    </a-gltf-model>
    
    <!-- Hint for 3-D model -->
    <a-cylinder v-if="hasObject()" color="#1A202C" height="0.05" radius="0.08" position="0.34 0.44 -0.025" rotation="90 0 0" segments-radial="6">
      <a-text value="3D" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="center" width="1.8" rotation="-90 0 0" position="0.0 0.03 -0.01"></a-text>
    </a-cylinder>

    <!-- Button of the project for selection -->
    <a-gltf-model src="#button_project" class="clickable" :id="project.id" position="0 -0.5 0" scale-on-mouseenter scale-on-mouseleave cursor-listener-project>
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.03 0.05" :value="$t('pages.emiRoom.projectButton')" color="white" align="center" width="1.5"></a-text>
    </a-gltf-model>
  </a-entity>
</template>

<script>
/**
 * This component represent a entry for the projects
 * 
 * @author Jan von der Brelje
 * Last edit date: 14.04.2020
 * Last edit by: Jan von der Brelje
 */

// Imported components
import Frame from "./Frame"
import AutoImage from "./AutoImage"

export default {
name: 'Entry',
  props: {
    /**
     * The project
     */
    project: Object
  },
  components: {
    // Local used components
    Frame,
    AutoImage
  },
  methods: {
    /**
     * Get the path of the project teaser image
     *
     * @return {string} Path of the image
     */
    getImage: function() {
      // Get the teaser image
      const image = this.project.media.teaser;

      // If demo set placeholder image
      if (image.includes("demo")) {
        return "/assets/emiRoom/emiRoom_demo.jpg";
      }else {
        return image;
      }
    },
    /**
     * Check for 3-D model in the project data
     *
     * @return {boolean} Has an 3-D object
     */
    hasObject: function() {
      return !(this.project.media.gltfObject["path"] === "");
    },
    /**
     * Check for 360 degree image in the project data
     *
     * @return {boolean} Has an 360 degree image
     */
    hasSkyboxes: function() {
      return (this.project.media.skyboxes.length > 0);
    },
    /**
     * Calc the position of the skybox hint mark
     *
     * @param {number} yPos - Y position of the hint
     * @param {number} zPos - Z position of the hint
     * @return {string} The position of the hint
     */
    calcSkyboxHintPosition: function(yPos, zPos) {
      // Choose the x position for the 360 degree hint
      // Set next to 3-D model hint
      var xPos;
      if (this.hasObject()) {
        xPos = 0.15;
      }else {
        xPos = 0.3;
      }

      // Return the position as string
      return String(xPos) + ' ' + String(yPos) + ' ' + String(zPos);
    },
    /**
     * Calc the width of the category background plane
     *
     * @param {number} length - The length of the category string
     * @return {number} The calced width of the plane
     */
    calcBackgroundWidth: function(length) {
      // Calc the background size of the category based on string length 
      // Basis for short categories
      const basisWidth = 0.06;

      // Calc the background size
      return basisWidth+0.03*length;
    },
    /**
     * Calc the background plane position of the category
     *
     * @param {number} length - The length of the category string
     * @return {string} The position of the plane
     */
    calcBackgroundPosition: function(length) {
      // Calc the background position of the category based on string length
      // Basis for small gap to the frame
      const basisX = 0.03;

      // Width of the category back
      const width = this.calcBackgroundWidth(length);

      // Calc and return the position as string
      return (basisX+(-width/2)).toString() + ' 0 0';
    }
  }
}

</script>