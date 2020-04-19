<template>
  <a-entity>
    <!-- Background frame -->
    <a-gltf-model src="#frame_content" scale="0.15 0.15 0.15"></a-gltf-model>

    <!-- Description -->
    <a-gltf-model src="#tags" scale="0.7 0.7 0.7" position="-0.52 0.55 0.02">
      <a-text position="0 0 0.02" :value="$t('pages.emiRoom.descriptionTag')" color="black" align="center" width="2"></a-text>
    </a-gltf-model>

    <a-text :value="description" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="left" baseline="top" width="1.6" wrap-count="60" position="-0.78 0.45 0.05"></a-text>

    <!-- Categories -->
    <a-gltf-model src="#tags" scale="0.7 0.7 0.7"  position="-0.52 0.12 0.02">
      <a-text position="0 0 0.02" :value="$t('pages.emiRoom.categoriesTag')" color="black" align="center" width="2"></a-text>
    </a-gltf-model>

    <a-text :value="getCategories()" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="left" baseline="top" width="1.8" wrap-count="60" position="-0.78 0.02 0.05"></a-text>

    <!-- Topic -->
    <a-gltf-model src="#tags" scale="0.7 0.7 0.7"  position="-0.52 -0.13 0.02">
      <a-text position="0 0 0.02" :value="$t('pages.emiRoom.topicTag')" color="black" align="center" width="2"></a-text>
    </a-gltf-model>

    <a-text :value="topic" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="left" baseline="top" width="1.8" wrap-count="60" position="-0.78 -0.23 0.05"></a-text>

    <!-- Year -->
    <a-gltf-model src="#tags" scale="0.7 0.7 0.7"  position="-0.52 -0.38 0.02">
      <a-text position="0 0 0.02" :value="$t('pages.emiRoom.yearTag')" color="black" align="center" width="2"></a-text>
    </a-gltf-model>

    <a-text :value="year" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="left" baseline="top" width="1.8" wrap-count="60" position="-0.78 -0.48 0.05"></a-text>

    <!-- Created from banner -->
    <a-entity position="0.0 -0.8 0.0">
      <a-gltf-model src="#title_banner" scale="1.0 1.0 1.0"></a-gltf-model>
      <a-text position="0.0 0.02 0.01" :value="$t('pages.emiRoom.createdBy')" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" color="white" align="center" width="1.5"></a-text>
    </a-entity> 

    <!-- Team -->
    <a-gltf-model v-for="(member, index) in members" :key="member._id" src="#member" scale="0.8 0.8 0.8" :position="calcMemberPosition(index)">
      <a-plane color="#11151D" width="0.94" height="0.3" position="0.0 0.6 0.0">
        <a-text :value="member" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="center" width="1.0" wrap-count="20" position="0.0 0.0 0.01"></a-text>
      </a-plane>
    </a-gltf-model>

    <!-- Vote -->
    <a-gltf-model class="clickable" src="#heart" scale="1.3 1.3 1.3" position="1.25 0.0 0.0" rotation="0 -20 0" scale-on-mouseenter="to: 1.6 1.6 1.6" scale-on-mouseleave="to: 1.3 1.3 1.3" cursor-listener-likes>
      <a-text position="0 -0.02 0.005" :value="likes" color="white" align="center" width="2"></a-text>

      <!-- Particle system -->
      <a-entity position="0.0 0.0 -0.1" particle-system="color: #EC753C,#FF8F56; texture: /assets/emiRoom/particle_heart.png; blending: 1; maxAge: 2.0; particleCount: 8; size: 0.2; accelerationValue: 0 0.4 0; accelerationSpread: 0.4 0 0.4; velocityValue: 0 0 0; velocitySpread: 0 0 0; "></a-entity>
    </a-gltf-model>
  </a-entity>
</template>

<script>
/**
 * This component represent a board with project informations
 * 
 * @author Jan von der Brelje
 * Last edit date: 14.04.2020
 * Last edit by: Jan von der Brelje
 */

export default {
  name: 'ContentFrame',
  props: {
    /**
     * Description of the project
     */
    description: String,

    /**
     * Year of the project
     */
    year: Number,

    /**
     * Members of the project
     */
    members: Array,

    /**
     * Categories of the project
     */
    categories: Array,

    /**
     * Topic of the project
     */
    topic: String,

    /**
     * Likes/Votes of the project
     */
    likes: Number,

    /**
     * Bus for communication
     */
    bus: Object
  },
  created: function () {
    // Save reference 
    const _this = this; 

    // Set communication
    _this.bus.$on('updateLikes', (likes) => this.updateLikes(likes));
  },
  beforeDestroy(){
    // Save reference 
    const _this = this; 

    // Remove communication
    _this.bus.$off('updateLikes');
  },
  methods: {
    /**
     * Calc the position of the member models
     *
     * @param {number} index - Index of the member in array
     * @return {string} The position of the member model
     */
    calcMemberPosition: function(index) {
      // Space between models
      const space = 0.8;

      // Clac the x position of the model for a center alignment
      const xPos = -(((this.members.length-1)/2)*space)+index*space;

      // Return the position as string with default values for y and z
      return String(xPos) + ' ' + String(-1.57) + ' ' + String(0.0);
    },
    /**
     * Get the categories in one string
     *
     * @return {string} The categories in one string
     */
    getCategories: function() {
      // Empty string
      var categoriesString = '';

      // Size of the string
      const categoriesLength = this.categories.length;

      // Iterate related to the length
      for (let index = 0; index < categoriesLength; index++) {
        // Get categorie
        const categorie = this.categories[index];

        // Collect categories in one string
        categoriesString += categorie;

        // Add seperator if not last element
        if (index < (categoriesLength-1)) {
          categoriesString += ', ';
        }
      }
      return categoriesString;
    },
    /**
     * Increment likes (no saves in JSON)
     *
     * @param {number} likes - New votes of the project
     */
    updateLikes: function(likes) {
      this.likes += likes;
    }
  }
}

</script>