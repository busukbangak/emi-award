<template>
  <a-entity>
    <!-- Main image -->
    <AutoImage :maxWidth="1.331" :maxHeight="1.0" :src="getImage(selectedImage)" position="0 -0.005 -0.05" />

    <!-- Frame of the gallery -->
    <Frame :placement="placement" scale="1.7 1.7 1.7" position="0.0 0.0 0.015" /> 

    <!-- Hint for 360 degree image -->
    <a-gltf-model v-if="isSkyboxImage(selectedImage)" :id="selectedImage" class="clickable" src="#button_360" scale="0.7 0.7 0.7" position="0 0 -0.025" scale-on-mouseenter="to: 0.9 0.9 0.9;" scale-on-mouseleave="to: 0.7 0.7 0.7;" cursor-listener-preview>
       <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0.01 0.04 0.01" value="360°" color="white" align="center" width="3.8"></a-text>
    </a-gltf-model>
  
    <!-- Buttons for control -->
    <a-cylinder class="clickable" id="gallery-right-control" position="0.9 0 0" rotation="0 90 90" color="#2D3748" segments-radial="3" height="0.1" radius="0.15" scale-on-mouseenter scale-on-mouseleave cursor-listener-gallery-buttons></a-cylinder>
    <a-cylinder class="clickable" id="gallery-left-control" position="-0.861 0 0" rotation="0 -90 90" color="#2D3748" segments-radial="3" height="0.1" radius="0.15" scale-on-mouseenter scale-on-mouseleave cursor-listener-gallery-buttons></a-cylinder>

    <!-- Preview images, plane for interacion -->
    <a-plane v-for="(image, index) in getMedia()" :key="image._id" :id="index" material="opacity: 0.0; transparent: true" width="0.333" height="0.250" :position="calcPreviewPosition(index)" class="clickable" scale-on-mouseenter scale-on-mouseleave cursor-listener-preview>
      <AutoImage :maxWidth="0.333" :maxHeight="0.250" :src="getImage(index)" position="0 0 0.01">
        <!-- Underline if selected -->
        <a-box v-if="isSelected(index, selectedImage)" color="#DD6B20" depth="0.02" height="0.02" width="0.2" position="0 -0.16 0"></a-box>

        <!-- Hint for 360 degree image -->
        <a-gltf-model v-if="isSkyboxImage(index)" src="#button_360" scale="0.4 0.4 0.4" position="0 0 0.01">
          <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0.01 0.04 0.01" value="360°" color="white" align="center" width="3.8"></a-text>
        </a-gltf-model>
      </AutoImage>
    </a-plane>

  </a-entity>
</template>

<script>
/**
 * This component represent an image gallery for the projects
 * 
 * @author Jan von der Brelje
 * Last edit date: 14.04.2020
 * Last edit by: Jan von der Brelje
 */

// Imported components
import Frame from "./Frame"
import AutoImage from "./AutoImage"

export default {
  name: 'PictureGallery',
  data: function () {
    return {
      /**
       * Main image
       */
      selectedImage: Number
    }
  },
  props: {
    /**
     * Images of the project
     */
    images: Array,

    /**
     * 360 degree images of the project
     */
    skyboxes: Array,

    /**
     * Placement of the project
     */
    placement: Number,

    /**
     * Bus for communication
     */
    bus: Object
  },
  created: function () {
    // Save reference 
    const _this = this; 

    // Set main image
    _this.selectedImage = 0;

    // Set communication
    _this.bus.$on('selectPreview', (index) => _this.selectPreview(index));
    _this.bus.$on('gallery-control', (direction) => _this.galleryControl(direction));
  },
  beforeDestroy(){
    // Save reference 
    const _this = this; 

    // Remove communication
    _this.bus.$off('selectPreview');
    _this.bus.$off('gallery-control');
  },
  components: {
    // Local used components
    Frame,
    AutoImage
  },
  methods: {
    /**
     * Set the main image related to the selected preview image
     *
     * @param {number} index - Selected preview image
     */
    selectPreview: function(index) {
      // Set main image
      // If preview image is of type 360 degree set skybox
      if (this.isSkyboxImage(index)) {
        const media = this.getMedia();

        /**
         * Triggers when skybox preview image
         *
         * @property {string} media[index] new skybox image path
         */
        this.bus.$emit('setSkyboxImage', media[index]);
      }else {
        this.selectedImage = index;
      }
    },
    /**
     * Control the gallery with arrows
     *
     * @param {number} direction - Direction for the next control
     */
    galleryControl: function(direction) {
      // Check clicked arrow, below zero select left image , else select right image
      if (parseInt(direction) > 0) {
        this.selectedImage++;
      }else {
        this.selectedImage--;
      }

      // Check limits
      const media = this.getMedia();
      var limit = (media.length-1);

      // Set new selection if limit is reached
      if (this.selectedImage > limit) {
        this.selectedImage = 0;
      }else if (this.selectedImage < 0) {
        this.selectedImage = limit;
      }
    },
    /**
     * Get the image path of a project picture
     *
     * @param {number} index - Index of the image in array
     * @return {string} The image path
     */
    getImage: function(index) {
      // Get the image path of the array
      const media = this.getMedia();
      return media[index];
    },
    /**
     * Get the count of normal images in the project 
     *
     * @return {number} The count of normal images
     */
    getImageCount: function() {
      return this.images.length;
    },
    /**
     * Get all media images of a project
     *
     * @return {string[]} The array of the media
     */
    getMedia: function() {
      // Combine normal and 360 degree images
      return this.images.concat(this.skyboxes);
    },
    /**
     * Calc the position of the preview images
     *
     * @param {number} index - Index of the image in array
     * @return {string} The position of the preview image
     */
    calcPreviewPosition: function(index) {
      // Basis y position
      var yPos = -0.75;
      
      // Row limit
      const limit = 4;

      // If index is greater than limit set new y basis
      if (index >= limit) {
        // New row
        yPos = -1.1;

        // Reset index
        index = index-limit;
      }

      // Basis x position
      const basisX = -0.6;

      // Calc new x position related to the index and a factor
      const xPos = basisX+index*0.4;

      // Return the position as string with default value for z
      return String(xPos) + ' ' + String(yPos) + ' ' + String(0);
    },
    /**
     * Check if image is of type 360 degree
     *
     * @param {number} index - Index of the image in array
     * @return {boolean} Is image a skybox
     */
    isSkyboxImage: function(index) {
      // Check with index if image is of type 360 degree
      // If the index is greater as normal image array, it is of type 360 degree
      return index >= this.getImageCount();
    },
    /**
     * Mark the preview image if it is selected
     *
     * @param {number} index - Index of the image in array
     * @param {number} selectedImage - Selected main image index
     * @return {boolean} Set underline
     */
    isSelected: function(index, selectedImage) {
      // Underline selected image
      if (index == selectedImage) {
        return true;
      }else {
        return false;
      }
    }
  }
}

</script>