<template>
  <a-entity look-at="#zero">
    <!-- Projektbild -->
    <AutoImage :maxWidth="0.8" :maxHeight="0.6" position="0.0 0.0 -0.02" :src="getImage()" />

    <!-- Rahmen -->
    <Frame :placement="project.placement" />
    
    <!-- Projekttitel -->
    <a-plane color="black" width="0.798" height="0.09" position="0.0 -0.255 -0.015">
      <a-text :value="project.title" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="center" width="1.25" position="0.0 0.01 0.01"></a-text>
    </a-plane>

    <!-- Projektkategorie -->
    <a-text :value="project.categories[0]" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="right" width="1.25" position="0.35 0.26 -0.015">
      <a-plane color="black" :width="(calcBackgroundWidth((project.categories[0]).length)).toString()" height="0.1" :position="calcBackgroundPosition((project.categories[0]).length)"></a-plane>
    </a-text>

    <!-- Hinweis auf 360 Grad Bild -->
    <a-gltf-model v-if="hasSkyboxes()" src="#button_360" scale="0.42 0.42 0.42" :position="calcSkyboxHintPosition(0.435, 0.0)">
       <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0.01 0.04 0.01" value="360°" color="white" align="center" width="3.8"></a-text>
    </a-gltf-model>
    
    <!-- Hinweis auf 3-D Modell -->
    <a-cylinder v-if="hasObject()" color="#1A202C" height="0.05" radius="0.08" position="0.34 0.44 -0.025" rotation="90 0 0" segments-radial="6">
      <a-text value="3D" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" align="center" width="1.8" rotation="-90 0 0" position="0.0 0.03 -0.01"></a-text>
    </a-cylinder>

    <!-- Projektbutton -->
    <a-gltf-model src="#button_project" class="clickable" :id="project.id" position="0 -0.5 0" scale-on-mouseenter scale-on-mouseleave cursor-listener-project>
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.03 0.05" :value="$t('pages.emiRoom.projectButton')" color="white" align="center" width="1.5"></a-text>
    </a-gltf-model>
  </a-entity>
</template>

<script>
import Frame from "./Frame"
import AutoImage from "./AutoImage"

export default {

name: 'Entry',
  props: {
    // Das Projekt
    project: Object
  },
  components: {
    // Verwendete Komponenten
    Frame,
    AutoImage
  },
  methods: {
    getImage: function() {
      // Bekomme das Projektbild
      const image = this.project.media.teaser;

      // Nur fuer Demo ein Platzhalter-Bild
      if (image.includes("demo")) {
        return "/assets/emiRoom/emiRoom_demo.jpg";
      }else {
        return image;
      }
    },
    hasObject: function() {
      // Ueberpruefung auf 3-D Modell
      return !(this.project.media.gltfObject["path"] === "");
    },
    hasSkyboxes: function() {
      // Ueberpruefung auf 3-D Modell
      return (this.project.media.skyboxes.length > 0);
    },
    calcSkyboxHintPosition: function(yPos, zPos) {
      // Waehle Position, falls der 3-D Hinweis gezeigt wird
      var xPos;
      if (this.hasObject()) {
        xPos = 0.15;
      }else {
        xPos = 0.3;
      }

      // Gebe die Position als String zurück
      return String(xPos) + ' ' + String(yPos) + ' ' + String(zPos);
    },
    calcBackgroundWidth: function(length) {
      // Berechne die Breite des Hintergrundes fuer die Kategorie 
      // Eine kleine Basis fuer kurze Kategorien
      const basisWidth = 0.06;

      // Je nach Laenge wird ein Faktor multipliziert 
      return basisWidth+0.03*length;
    },
    calcBackgroundPosition: function(length) {
      // Berechne die Position des Hintergrundes fuer die Kategorie 
      // Basis um fuer einen kleinen Abstand zum Rahmen
      const basisX = 0.03;

      // Breite des Hintergrundes
      const width = this.calcBackgroundWidth(length);

      // Gebe Position aus
      return (basisX+(-width/2)).toString() + ' 0 0';
    }
  }
}

</script>