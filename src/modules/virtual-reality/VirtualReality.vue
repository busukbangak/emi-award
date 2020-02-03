<template>
  <div>
    <div class="hero-image flex">
      <div class="text-white m-auto" style="width: 80%;">
        <h1 class="text-5xl" style="font-weight: 500;">EMI ROOM</h1>
        <h1 class="text-2xl">Betrachte 3-D Modelle und 360° Bilder der EMI-Projekte</h1>
      </div>
    </div> 

    <div class="flex flex-wrap m-4">
      <div class="w-full overflow-hidden lg:w-1/2 bg-gray-400">
        <div class="w-20 h-11 m-auto">
					<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 22"><path class="heroicon-ui" d="M13 17h-2v2h2v-2zm2 0v2h2a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2h2v-2H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5zM4 5v10h16V5H4z"/></svg>
				</div>
        <p class="text-2xl text-center font-bold m-2">Computer</p>
        <ul class="list-disc ml-10">
          <li>Benutze die Maus, um das Blickfeld zu verändern</li>
          <li>Verwende die Tasten Q und E zum Verändern von Rotationsgeschwindigkeiten</li>
        </ul>
      </div>
      <div class="w-full overflow-hidden lg:w-1/2 bg-gray-500">
        <div class="w-20 h-11 m-auto">
					<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 22"><path class="heroicon-ui" d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2zm0 2v16h8V4H8zm4 14a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>
				</div>
        <p class="text-2xl text-center font-bold m-2">Smartphone</p>
        <ul class="list-disc ml-10">
          <li>Bewege das Gerät, um das Blickfeld zu verändern</li>
          <li>Fokussiere Objekte für eine längere Zeit, um mit diesen zu interagieren</li>
        </ul>
      </div>
    </div>

    <div class="flex items-center bg-gray-200 h-24">
      <div class="flex-1 m-3"></div>
      <router-link :to="{ name: 'emiRoom'}"><button class="text-center bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center">VR-Room betreten</button></router-link>
      <div class="flex-1 m-2"></div>
      </div>
  </div>
  </div>
</template>
<script>
import seperator from "../../shared/components/Seperator.vue";

export default {
  components: {
    appSeperator: seperator
  }
};
</script>

<style>
.hero-image {
  background-image: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('~@/assets/emiRoom/emiRoom.png');
  height: 200px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  position: relative;
}
.hero-text {
  text-align: center;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
}

.hero-text button {
  border: none;
  outline: 0;
  display: inline-block;
  padding: 10px 25px;
  color: black;
  background-color: #ddd;
  text-align: center;
  cursor: pointer;
}

.hero-text button:hover {
  background-color: #555;
  color: white;
}
</style>
