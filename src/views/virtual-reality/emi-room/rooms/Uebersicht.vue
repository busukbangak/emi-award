<template>
  <a-entity>
    <!-- Projekte -->
    <a-entity id="gallery" layout="type: circle; radius: 2; plane: xz;" position="0 1.6 0" rotation="0 90 0" rotation-animation="initSpeed: 0.002">
      <Entry v-for="project in projects" :project="project" :key="project._id"/>
    </a-entity>

    <!-- Buttons zum Auswaehlen des Jahres -->
    <ButtonYear v-for="(year, index) in years" :key="year._id" :year="year" :selectedYear="selectedYear" :position="calcCirclePosition(3, index*(-Math.PI/8), 2.8)"/>
  </a-entity>
</template>

<script>
import Entry from "../components/Entry"
import ButtonYear from "../components/ButtonYear"

export default {
  name: 'Uebersicht',
  props: {
    // Projekte
    projects: Array,

    // Projektjahre
    years: Array,

    // Ausgewaeltes Projektjahr
    selectedYear: Number,

    // Datenleitung 
    bus: Object
  },
  components: {
    Entry,
    ButtonYear
  },
  created: function () {
    this.bus.$emit('setRotation', 'detail');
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
      return String(xPos) + ' ' + String(yPos) + ' ' + String(zPos);
    }
  }
}
</script>