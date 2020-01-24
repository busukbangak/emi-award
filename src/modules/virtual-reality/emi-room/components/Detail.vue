<template>
  <a-entity>
    <!-- Titel des Projektes -->
    <a-text position="0 1 -3.0" :value="project.title" color="black" align="center" width="10"></a-text>

    <!-- Bildergalerie -->
    <PictureGallery :image="getImage()" :position="calcCirclePosition(2, Math.PI/(2.2), 0.2)"/>

    <!-- 3-D Modell -->
    <a-entity :position="calcCirclePosition(2, 0, -0.85)">
      <!-- Podest -->
      <a-cylinder color="#bdbdbd" height="0.1" radius="0.7" position="0 0 0" segments-radial="12" animation="property: rotation; to: 0 360 0; loop: true; dur: 60000; easing: linear"></a-cylinder> 
      <a-cylinder color="#bdbdbd" height="0.1" radius="0.6" position="0 0.1 0" segments-radial="12" animation="property: rotation; to: 0 -360 0; loop: true; dur: 60000; easing: linear"></a-cylinder> 

      <!-- Model -->
      <a-gltf-model src="#emi_pokal" position="0 0.7 0" scale="0.22 0.22 0.22" animation="property: rotation; to: 0 360 0; loop: true; dur: 4000; easing: linear"></a-gltf-model>
    </a-entity> 

    <!-- Bildergalerie -->
    <ContentFrame :position="calcCirclePosition(2, Math.PI/(-2.2), 0.2)"/>

    <!-- Zurueckbutton -->
    <a-gltf-model class="clickable" look-at="#zero" src="#button_year" scale="0.5 0.5 0.5" :position="calcCirclePosition(1.15, 0, -0.85)" scale-on-mouseenter scale-on-mouseleave cursor-listener-back>
      <a-text position="0 0 0.05" value="BACK" color="white" align="center" width="3"></a-text>
    </a-gltf-model>
  </a-entity>    
</template>

<script>
import PictureGallery from "./PictureGallery"
import ContentFrame from "./ContentFrame"

export default {
  name: 'Detail',
  props: {
    project: Object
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
      return String(xPos)+' '+String(yPos)+' '+ String(zPos);
    },
    getImage: function() {
      // Bekomme das Projektbild
      return this.project.media[0];
    },
  }
}
</script>