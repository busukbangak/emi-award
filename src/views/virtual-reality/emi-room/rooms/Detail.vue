<template>
  <a-entity>
    <!-- Titel des Projektes -->
    <a-entity position="0 2.9 -6.0">
      <a-gltf-model src="#title_banner" scale="6.0 6.0 6.0"></a-gltf-model>
      <a-text position="0.0 0.05 0.05" :value="project.title" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" color="white" align="center" width="9"></a-text>
    </a-entity> 

    <!-- Bildergalerie --> 
    <PictureGallery :images="project.media.images" :skyboxes="project.media.skyboxes" :placement="project.placement" :bus="bus" :position="calcCirclePosition(2, Math.PI/(2.4), 1.8)" rotation="0 75 0"/>

    <!-- 3-D Modell -->
    <a-entity :position="calcCirclePosition(2.5, 0, 0.1)">
      <!-- Podest -->
      <a-cylinder color="#bdbdbd" height="0.1" radius="1.0" position="0 0 0" segments-radial="8"></a-cylinder> 
      <a-cylinder color="#bdbdbd" height="0.1" radius="0.8" position="0 0.1 0" segments-radial="8"></a-cylinder> 

      <!-- Model -->
      <a-gltf-model id="object" :src="getObject()" :position="getObjectPosition()" :scale="getObjectScale()" rotation-animation="speed: 0.02; maxSpeed: 0.05; speedSteps: 0.02;"></a-gltf-model>
    </a-entity> 

    <!-- Infotafel -->
    <ContentFrame :description="project.description" :year="project.year" :members="project.participants" :categories="project.categories" :topic="project.emiTopic" :likes="project.likes" :bus="bus" :position="calcCirclePosition(2, Math.PI/(-2.4), 1.8)" rotation="0 -75 0"/>

    <!-- Hinweise -->
    <a-entity look-at="#zero" :position="calcCirclePosition(4, (Math.PI/6), 1.25)">
      <a-gltf-model src="#arrow" scale="2.0 2.0 2.0" :class="[isMouse() ? 'clickable' : '']" scale-on-mouseenter="to: 2.4 2.4 2.4" scale-on-mouseleave="to: 2.0 2.0 2.0" rotate-camera="toY: 75;">
        <a-text :value="$t('pages.emiRoom.leftArrow')" align="center" width="1.3" position="0.0 0.0 0.05"></a-text>
      </a-gltf-model>
    </a-entity> 
    <a-entity look-at="#zero" :position="calcCirclePosition(4, -(Math.PI/6), 1.25)">
      <a-gltf-model src="#arrow" scale="2.0 2.0 2.0" rotation="0 180 0" :class="[isMouse() ? 'clickable' : '']" scale-on-mouseenter="to: 2.4 2.4 2.4" scale-on-mouseleave="to: 2.0 2.0 2.0" rotate-camera="toY: -75;">
        <a-text :value="$t('pages.emiRoom.rightArrow')" align="center" width="1.3" position="0.0 0.0 -0.05" rotation="0 180 0"></a-text>
      </a-gltf-model>
    </a-entity> 

    <!-- Zurueckbutton -->
    <a-gltf-model class="clickable" src="#button_project" look-at="#zero" scale="2.6 2.6 2.6" position="0 3.75 -6.0" scale-on-mouseenter="to: 3.2 3.2 3.2" scale-on-mouseleave="to: 2.6 2.6 2.6" cursor-listener-back>
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.01 0.025" :value="$t('pages.emiRoom.backToOverviewButton')" color="white" align="center" width="1.5"></a-text>
    </a-gltf-model>

    <!-- Rotation Buttons -->
    <a-entity :position="calcCirclePosition(1.4, (Math.PI/12), 0.3)" rotation="-40 -20 0">
      <a-gltf-model class="clickable" src="#button_rotation" scale="0.8 0.8 0.8" scale-on-mouseenter="to: 1.0 1.0 1.0" scale-on-mouseleave="to: 0.8 0.8 0.8" cursor-listener-rotation="direction: 1;"></a-gltf-model>
    </a-entity>
    <a-entity :position="calcCirclePosition(1.28, 0.0, 0.3)" rotation="-45 0 0">
      <a-gltf-model class="clickable" src="#button_rotation_pause" scale="0.8 0.8 0.8" scale-on-mouseenter="to: 1.0 1.0 1.0" scale-on-mouseleave="to: 0.8 0.8 0.8" cursor-listener-rotation="direction: 99;"></a-gltf-model>
    </a-entity>
    <a-entity :position="calcCirclePosition(1.4, -(Math.PI/12), 0.3)" rotation="-40 20 0">
      <a-gltf-model class="clickable" src="#button_rotation" scale="0.8 0.8 0.8" scale-on-mouseenter="to: 1.0 1.0 1.0" rotation="0 0 180" scale-on-mouseleave="to: 0.8 0.8 0.8" cursor-listener-rotation="direction: -1;"></a-gltf-model>
    </a-entity>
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
    // Verwendete Komponenten
    PictureGallery,
    ContentFrame
  },
  created: function () {
    // Richte Raum dem Benutzer aus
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
      // Gebe Modell zurueck, sonst default Pokal
      if (this.project.media.gltfObject["path"] === "") {
        // Bekomme den Pokal in der richtigen Farbe
        var trophyPath = "#emi_pokal_" + String(this.project.placement);
        return trophyPath;
      }else {
        return this.project.media.gltfObject["path"];
      }
    },
    getObjectPosition: function() {
      // Gebe Position zurueck, sonst default Position
      if (this.project.media.gltfObject["position"] === "") {
        return '0.0 1.0 0.0';
      }else {
        return this.project.media.gltfObject["position"];
      }
    },
    getObjectScale: function() {
      // Gebe Skalierung zurueck, sonst default Skalierung
      if (this.project.media.gltfObject["scale"] === "") {
        return '0.4 0.4 0.4';
      }else {
        return this.project.media.gltfObject["scale"];
      }
    },
    isMouse:function() {
      // Ueberpruefe ob Benutzung auf den Computer
      return (!(this.isSmartphone()) && !(this.isVR()));
    },
    isSmartphone: function() {
      // Ueberpruefe ob Benutzung auf den Smartphone
      return AFRAME.utils.device.isMobile();
    },
    isVR: function() {
      // Ueberpruefe ob Benutzung auf den VR-Headset
      return AFRAME.utils.device.checkHeadsetConnected();
    },
  }
}
</script>