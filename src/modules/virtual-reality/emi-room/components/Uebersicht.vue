<template>
  <a-entity>
    <!-- Projekte -->
    <a-entity id="gallery" layout="type: circle; radius: 2; plane: xz;" position="0 0 0" rotation="0 90 0" animation="property: rotation; to: 0 360 0; loop: true; dur: 90000; easing: linear">
      <Entry v-for="project in projects" :project="project" :key="project._id"/>
    </a-entity>

    <!-- Buttons zum Auswaehlen des Jahres -->
    <ButtonYear v-for="(year, index) in years" :year="year" :key="year._id" :position="calcCirclePosition(3, index*(-Math.PI/8), 1.2)" />
  </a-entity>
</template>

<script>
import Entry from "./Entry"
import ButtonYear from "./ButtonYear"

export default {
  name: 'Uebersicht',
  data: function () {
    return {
      years: [2016, 2017, 2018, 2019, 2020]
    }
  },
  props: {
    projects: Object
  },
  components: {
    Entry,
    ButtonYear
  },
  methods: {
    calcCirclePosition: function(radius, angle, yPos) {
      // Funktion zur Berechnung der Position im Kreis mit Winkel und Radius

      // Basis, damit der erste Button im Sichtbereich des Benutzers ist
      const basis = (Math.PI);

      // Berechne die x und z Position
      const xPos = radius*Math.sin(angle+basis);
      const zPos = radius*Math.cos(angle+basis);

      // Gebe die Position als String zurück
      return String(xPos)+' '+String(yPos)+' '+ String(zPos);
    }
  }
}
</script>