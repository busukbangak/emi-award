<template>
  <a-entity>
    <!-- Titel des Projektes -->
      <a-entity position="0 3.5 -6.0">
        <a-gltf-model src="#button_project" scale="6.0 6.0 6.0"></a-gltf-model>
        <a-text position="0.0 0.05 0.05" :value="project.title" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" color="white" align="center" width="9"></a-text>
      </a-entity> 

    <!-- Bildergalerie --> 
    <PictureGallery :images="project.media.images.concat(project.media.skyboxes)" :placement="project.placement" :bus="bus" :position="calcCirclePosition(2, Math.PI/(2.4), 1.8)" rotation="0 75 0"/>

    <!-- 3-D Modell -->
    <a-entity :position="calcCirclePosition(2.5, 0, 0.1)">
      <!-- Podest -->
      <a-cylinder color="#bdbdbd" height="0.1" radius="1.0" position="0 0 0" segments-radial="8"></a-cylinder> 
      <a-cylinder color="#bdbdbd" height="0.1" radius="0.8" position="0 0.1 0" segments-radial="8"></a-cylinder> 

      <!-- Model -->
      <a-gltf-model :src="getObject()" :position="getObjectPosition()" :scale="getObjectScale()" rotation-animation="initSpeed: 0.02"></a-gltf-model>
    </a-entity> 

    <!-- Infotafel -->
    <ContentFrame :description="project.description" :year="project.year" :members="project.participants" :categories="project.categories" :topic="project.emiTopic" :position="calcCirclePosition(2, Math.PI/(-2.4), 1.8)" rotation="0 -75 0"/>

    <!-- Hinweise -->
    <a-entity look-at="#zero" :position="calcCirclePosition(4, (Math.PI/6), 1.25)">
      <a-gltf-model src="#arrow" scale="2.0 2.0 2.0"></a-gltf-model>
      <a-text :value="$t('pages.emiRoom.leftArrow')" align="center" width="3.0" position="0.0 0.0 0.05"></a-text>
    </a-entity> 

    <a-entity look-at="#zero" :position="calcCirclePosition(4, -(Math.PI/6), 1.25)">
      <a-gltf-model src="#arrow" scale="2.0 2.0 2.0" rotation="0 180 0"></a-gltf-model>
      <a-text :value="$t('pages.emiRoom.rightArrow')" align="center" width="3.0" position="0.0 0.0 0.05"></a-text>
    </a-entity> 

    <!-- Zurueckbutton -->
    <a-gltf-model class="clickable" look-at="#zero" src="#button_project" scale="1.25 1.25 1.25" :position="calcCirclePosition(1.1, 0, 0.2)" scale-on-mouseenter="to: 1.5 1.5 1.5" scale-on-mouseleave="to: 1.25 1.25 1.25" cursor-listener-back>
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.01 0.025" :value="$t('pages.emiRoom.backToOverviewButton')" color="white" align="center" width="1.5"></a-text>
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
    },
    getObject: function() {
      // Gebe Modell zurueck
      if (this.project.media.gltfObject["path"] === "") {
        return '#emi_pokal';
      }else {
        return this.project.media.gltfObject["path"];
      }
    },
    getObjectPosition: function() {
      // Gebe Modell zurueck
      if (this.project.media.gltfObject["position"] === "") {
        return '0.0 1.0 0.0';
      }else {
        return this.project.media.gltfObject["position"];
      }
    },
    getObjectScale: function() {
      // Gebe Modell zurueck
      if (this.project.media.gltfObject["scale"] === "") {
        return '0.4 0.4 0.4';
      }else {
        return this.project.media.gltfObject["scale"];
      }
    },
    calcRotation: function (posX, posZ, targetX, targetZ) {
      const diffX = posX-targetX;
      const diffZ = posZ-targetZ;

      const angle = (Math.atan(diffZ / diffX))*(180/Math.PI);
      return String(xPos) + ' 0 0';
    }
  }
}
</script>