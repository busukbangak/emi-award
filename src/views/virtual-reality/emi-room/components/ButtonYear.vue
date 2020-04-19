<template>
  <!-- Models and year of the buttons  -->
  <a-gltf-model class="clickable" :id="year" look-at="#zero" src="#button_year" :position="position" scale-on-mouseenter scale-on-mouseleave cursor-listener-year>
    <a-text position="0 0 0.05" :value="year" color="white" align="center" width="3"></a-text>

    <!-- Underline selected button  -->
    <a-box v-if="isSelected(year, selectedYear)" color="#1A202C" depth="0.02" height="0.02" width="0.55" position="0 -0.2 0"></a-box>
  </a-gltf-model>
</template>

<script>
/**
 * This component represent a 3-D button for the years selection
 * 
 * @author Jan von der Brelje
 * Last edit date: 14.04.2020
 * Last edit by: Jan von der Brelje
 */

export default {
  name: 'ButtonYear',
  props: {
    /**
     * Represented year
     */
    year: Number,

    /**
     * Selected year
     */
    selectedYear: Number,

    /**
     * Position of button component
     */
    position: String,
  },
  methods: {
    /**
     * Mark selected button with an underline
     *
     * @param {number} year - Year of the Button
     * @param {number} selectedYear - Currently selected year
     * @return {boolean} Get a mark
     */
    isSelected: function(year, selectedYear) {
      // Check if year of the button is selected year
      if (year == selectedYear) {
        return true;
      }else {
        return false;
      }
    }
  }
}

</script>