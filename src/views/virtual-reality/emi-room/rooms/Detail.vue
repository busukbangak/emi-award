<template>
  <a-entity>
    <!-- Title of the project -->
    <a-entity position="0 2.9 -6.0">
      <a-gltf-model src="#title_banner" scale="6.0 6.0 6.0"></a-gltf-model>
      <a-text position="0.0 0.05 0.05" :value="project.title" font="/assets/fonts/Asap-Regular-msdf.json" negate="false" color="white" align="center" width="9"></a-text>
    </a-entity> 

    <!-- Gallery --> 
    <PictureGallery :images="project.media.images" :skyboxes="project.media.skyboxes" :placement="project.placement" :bus="bus" :position="calcCirclePosition(2, Math.PI/(2.4), 1.8)" rotation="0 75 0"/>

    <!-- 3-D model -->
    <a-entity :position="calcCirclePosition(2.5, 0, 0.1)">
      <!-- Socket -->
      <a-cylinder color="#bdbdbd" height="0.1" radius="1.0" position="0 0 0" segments-radial="8"></a-cylinder> 
      <a-cylinder color="#bdbdbd" height="0.1" radius="0.8" position="0 0.1 0" segments-radial="8"></a-cylinder> 

      <!-- Model -->
      <a-gltf-model id="object" :src="getObject()" :position="getObjectPosition()" :scale="getObjectScale()" rotation-animation="speed: 0.02; maxSpeed: 0.05; speedSteps: 0.02;"></a-gltf-model>
    </a-entity> 

    <!-- Information of the project -->
    <ContentFrame :description="project.description" :year="project.year" :members="project.participants" :categories="project.categories" :topic="project.emiTopic" :likes="project.likes" :bus="bus" :position="calcCirclePosition(2, Math.PI/(-2.4), 1.8)" rotation="0 -75 0"/>

    <!-- Hints arrows, clickable if the user interacts with a computer mouse -->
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

    <!-- Back button to the overview room -->
    <a-gltf-model class="clickable" src="#button_project" look-at="#zero" scale="2.6 2.6 2.6" position="0 3.75 -6.0" scale-on-mouseenter="to: 3.2 3.2 3.2" scale-on-mouseleave="to: 2.6 2.6 2.6" cursor-listener-back>
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.01 0.025" :value="$t('pages.emiRoom.backToOverviewButton')" color="white" align="center" width="1.5"></a-text>
    </a-gltf-model>

    <!-- Rotation Buttons, left, pause, right -->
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
/**
 * This component represent the detail room for the projects
 * 
 * @author Jan von der Brelje
 * Last edit date: 16.04.2020
 * Last edit by: Jan von der Brelje
 */

// Imported components
import PictureGallery from "../components/PictureGallery"
import ContentFrame from "../components/ContentFrame"

export default {
  name: 'Detail',
  props: {
    /**
     * The project
     */
    project: Object,

    /**
     * Bus for communication
     */
    bus: Object
  },
  components: {
    // Local used components
    PictureGallery,
    ContentFrame
  },
  created: function () {
    /**
     * Triggers when the room is created to rotate the room to the user
     *
     * @property {string} detail Current room
     */
    this.bus.$emit('setRotation', 'detail');
  },
  methods: {
    /**
     * Calc the position of objects with an angle and radius
     *
     * @param {number} radius - Radius of the circle
     * @param {number} angle - Angle of the circle
     * @param {number} yPos - Y position of the object
     * @return {string} The position of the object
     */
    calcCirclePosition: function(radius, angle, yPos) {
      // Basis that the object is in the users view
      const basis = (Math.PI);

      // Calc x and z position
      const xPos = radius*Math.sin(angle+basis);
      const zPos = radius*Math.cos(angle+basis);
      
      // Return the position as string
      return String(xPos) + ' ' + String(yPos) + ' ' + String(zPos);
    },
    /**
     * Return the model of project
     *
     * @return {string} The path of the object
     */
    getObject: function() {
      // If the project has no model return the emi trophy 
      if (this.project.media.gltfObject["path"] === "") {
        // Get the correct color (gold, silver, bronze)
        var trophyPath = "#emi_pokal_" + String(this.project.placement);
        return trophyPath;
      }else {
        return this.project.media.gltfObject["path"];
      }
    },
    /**
     * Return the position of the object or a default value
     *
     * @return {string} The position of the object
     */
    getObjectPosition: function() {
      if (this.project.media.gltfObject["position"] === "") {
        return '0.0 1.0 0.0';
      }else {
        return this.project.media.gltfObject["position"];
      }
    },
    /**
     * Return the scale of the object or a default value
     *
     * @return {string} The scale of the object
     */
    getObjectScale: function() {
      if (this.project.media.gltfObject["scale"] === "") {
        return '0.4 0.4 0.4';
      }else {
        return this.project.media.gltfObject["scale"];
      }
    },
    /**
     * Return if the user interacts with a computer mouse  
     *
     * @return {boolean} The user uses a mouse
     */
    isMouse:function() {
      return (!(this.isSmartphone()) && !(this.isVR()));
    },
    /**
     * Return if the user interacts with smartphone
     *
     * @return {boolean} The user uses a smartphone
     */
    isSmartphone: function() {
      return AFRAME.utils.device.isMobile();
    },
    /**
     * Return if the user interacts with vr headset
     *
     * @return {boolean} The user uses a vr headset
     */
    isVR: function() {
      return AFRAME.utils.device.checkHeadsetConnected();
    },
  }
}
</script>