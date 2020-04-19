<template>
  <a-entity>
    <!-- Projects -->
    <a-entity id="gallery" layout="type: circle; radius: 2; plane: xz;" position="0 1.6 0" rotation="0 90 0" rotation-animation="maxSpeed: 0.01; speedSteps: 0.005;">
      <Entry v-for="project in projects" :project="$t(`projects[${project.id}]`)" :key="project.id"/>
    </a-entity>

    <!-- VR-Exit button -->
    <a-gltf-model class="clickable" src="#button_project" look-at="#zero" scale="1.4 1.4 1.4" :position="calcCirclePosition(3, 1.2*(Math.PI/8), 2.8)" scale-on-mouseenter="to: 1.68 1.68 1.68" scale-on-mouseleave="to: 1.4 1.4 1.4" cursor-listener-exit>
      <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0 0.01 0.025" :value="$t('pages.emiRoom.exitVRRoomButton')" color="white" align="center" width="1.5"></a-text>
    </a-gltf-model>

    <!-- Buttons to select the year -->
    <ButtonYear v-for="(year, index) in years" :key="year._id" :year="year" :selectedYear="selectedYear" :position="calcCirclePosition(3, index*(-Math.PI/8), 2.8)"/>

    <!-- Rotation buttons left, pause, right-->
    <a-entity position="0 0.8 -2" look-at="#zero" follow-camera="objectRadius: 2; angleOffset: 18;">
      <a-entity position="-0.3 0 0" rotation="0 15 4">
        <a-gltf-model class="clickable" src="#button_rotation" scale="0.8 0.8 0.8" scale-on-mouseenter="to: 1.0 1.0 1.0" scale-on-mouseleave="to: 0.8 0.8 0.8" cursor-listener-rotation="direction: 1;"></a-gltf-model>
      </a-entity>
      <a-entity position="0 0 0" rotation="0 0 0">
        <a-gltf-model class="clickable" src="#button_rotation_pause" scale="0.8 0.8 0.8" scale-on-mouseenter="to: 1.0 1.0 1.0" scale-on-mouseleave="to: 0.8 0.8 0.8" cursor-listener-rotation="direction: 99;"></a-gltf-model>
      </a-entity>
      <a-entity position="0.3 0 0" rotation="0 -15 -4">
        <a-gltf-model class="clickable" src="#button_rotation" rotation="0 0 180" scale="0.8 0.8 0.8" scale-on-mouseenter="to: 1.0 1.0 1.0" scale-on-mouseleave="to: 0.8 0.8 0.8" cursor-listener-rotation="direction: -1;"></a-gltf-model>
      </a-entity>
    </a-entity> 

  </a-entity>
</template>

<script>
/**
 * This component represent the overview room for the projects
 * 
 * @author Jan von der Brelje
 * Last edit date: 16.04.2020
 * Last edit by: Jan von der Brelje
 */

// Imported components
import Entry from "../components/Entry"
import ButtonYear from "../components/ButtonYear"

export default {
  name: 'Overview',
  props: {
    /**
     * The project
     */
    projects: Array,

    /**
     * The project years
     */
    years: Array,

    /**
     * The selected year
     */
    selectedYear: Number,

    /**
     * Bus for communication
     */
    bus: Object
  },
  components: {
    // Local used components
    Entry,
    ButtonYear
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
    }
  }
}
</script>