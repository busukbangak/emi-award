<template>
  <a-entity>
    <!-- Titel des Projektes -->
    <a-text position="0 2.6 -3.0" :value="project.title" color="black" align="center" width="10"></a-text>

    <!-- Bildergalerie -->
    <PictureGallery :images="project.media" :placement="project.placement" :bus="bus" :position="calcCirclePosition(2, Math.PI/(2.2), 1.8)"/>

    <!-- 3-D Modell -->
    <a-entity :position="calcCirclePosition(2.5, 0, 0.1)">
      <!-- Podest -->
      <a-cylinder color="#bdbdbd" height="0.1" radius="1.0" position="0 0 0" segments-radial="12"></a-cylinder> 
      <a-cylinder color="#bdbdbd" height="0.1" radius="0.8" position="0 0.1 0" segments-radial="12"></a-cylinder> 

      <!-- Model -->
      <a-gltf-model src="#emi_pokal" position="0 1.077 0" scale="0.4 0.4 0.4" animation="property: rotation; to: 0 360 0; loop: true; dur: 4000; easing: linear"></a-gltf-model>
    </a-entity> 

    <!-- Infotafel -->
    <ContentFrame :description="project.description" :year="project.year" :members="project.participants" :position="calcCirclePosition(2, Math.PI/(-2.2), 1.8)"/>

    <!-- Hinweise -->
    <a-entity look-at="#zero" :position="calcCirclePosition(4, (Math.PI/5), 1.25)">
      <a-gltf-model src="#arrow" scale="2.0 2.0 2.0"></a-gltf-model>
      <a-text value="Galerie" align="center" width="3.0" position="0.0 0.0 0.05"></a-text>
    </a-entity> 

    <a-entity look-at="#zero" :position="calcCirclePosition(4, -(Math.PI/5), 1.25)">
      <a-gltf-model src="#arrow" scale="2.0 2.0 2.0" rotation="0 180 0"></a-gltf-model>
      <a-text value="Informationen" align="center" width="3.0" position="0.0 0.0 0.05"></a-text>
    </a-entity> 

    <!-- Zurueckbutton -->
    <a-gltf-model class="clickable" look-at="#zero" src="#button_year" scale="0.5 0.5 0.5" :position="calcCirclePosition(1.5, 0, 0.25)" scale-on-mouseenter="to: 0.7 0.7 0.7" scale-on-mouseleave="to: 0.5 0.5 0.5" cursor-listener-back>
      <a-text position="0 0 0.05" value="BACK" color="white" align="center" width="3"></a-text>
    </a-gltf-model>
  </a-entity>    
</template>

<script>
import PictureGallery from "../components/PictureGallery"
import ContentFrame from "../components/ContentFrame"

export default {
  name: 'Detail',
  props: {
    // Projekt
    project: Object,

    // Datenleitung 
    bus: Object
  },
  components: {
    PictureGallery,
    ContentFrame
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