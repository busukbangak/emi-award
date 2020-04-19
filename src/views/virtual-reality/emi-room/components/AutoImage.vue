<template>
  <a-entity>
    <!-- Image, set invisible if asset is not loaded-->
    <a-image v-if="show" :width="width.toString()" :height="height.toString()" :src="calcSizes(src)"></a-image>
    
    <!-- @slot Placeholder for extensions -->
    <slot></slot>
  </a-entity>
</template>

<script>
/**
 * This component shows an image in a correct ratio
 * 
 * @author Jan von der Brelje
 * Last edit date: 14.04.2020
 * Last edit by: Jan von der Brelje
 */

export default {
  name: 'AutoImage',
  data: function () {
    return {
      /**
       * Width of component
       */
      width: Number,

      /**
       * Height of component
       */
      height: Number,

      /**
       * Is image loaded
       */
      show: false
    }
  },
  props: {
    /**
     * Max width of component
     */
    maxWidth: Number,

    /**
     * Max height of component
     */
    maxHeight: Number,

    /**
     * Image source
     */
    src: String
  },
  created: function () {
    // Calc the size (width, height) of component
    this.calcSizes();
  },
  methods: {
    /**
     * Calc the correct image size with ratio
     *
     * @param {string} src - The image src
     * @return {string} The image src
     */
    calcSizes: function(src) {
      // Save reference 
      const _this = this; 

      // Create Image Object
      var img = new Image();

      // Action if loaded
      img.onload = function() {
        const imageWidth = this.width;
        const imageHeight = this.height;

        // If width of image source is greater as height, use the max component width 
        // Else max component height 
        // Fit the other size to keep the ratio
        if (imageWidth > imageHeight) {
          _this.width = _this.maxWidth;

          const factorHeight = imageHeight/imageWidth;
          _this.height = _this.width*factorHeight;
        }else {
          _this.height = _this.maxHeight;

          const factorWidth = imageWidth/imageHeight;
          _this.width = _this.height*factorWidth;
        }

        // Set loaded
        _this.show = true;
      }

      // Set image source
      img.src = this.src;

      // Return image
      return src;
    }
  }
}

</script>