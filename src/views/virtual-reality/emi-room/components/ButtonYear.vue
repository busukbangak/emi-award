<template>
  <!-- Modell und Jahre des Buttons  -->
  <a-gltf-model class="clickable" :id="year" look-at="#zero" src="#button_year" :position="position" scale-on-mouseenter scale-on-mouseleave cursor-listener-year>
    <a-text position="0 0 0.05" :value="year" color="white" align="center" width="3"></a-text>
    <a-box v-if="isSelected(year, selectedYear)" color="#1A202C" depth="0.02" height="0.02" width="0.55" position="0 -0.2 0"></a-box>
  </a-gltf-model>
</template>

<script>

export default {
  name: 'ButtonYear',
  props: {
    // Das darzustellende Jahr
    year: Number,

    // Ausgewaeltes Projektjahr
    selectedYear: Number,

    // Position
    position: String,
  },
  methods: {
    isSelected: function(year, selectedYear) {
      // Markiere ausgewaehlten Button
      if (year == selectedYear) {
        return true;
      }else {
        return false;
      }
    }
  }
}

</script>