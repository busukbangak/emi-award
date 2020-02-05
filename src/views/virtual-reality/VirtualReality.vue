<template>
  <div>
    <div class="hero-image flex">
      <div class="text-white m-auto" style="width: 80%;">
        <h1 class="text-5xl" style="font-weight: 400; line-height: 60px;">EMI VR ROOM</h1>
        <h1 class="text-2xl">Betrachte 3-D Modelle und 360° Bilder der EMI-Projekte</h1>
      </div>
    </div> 
    
    <p class="text-3xl font-bold text-center mt-10">STEUERUNG</p>

    <div class="flex flex-wrap max-w-5xl mx-auto mt-5">
      <div class="w-full overflow-hidden lg:w-1/2 pb-5">
        <div class="w-20 h-11 m-auto">
					<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path class="heroicon-ui" d="M13 17h-2v2h2v-2zm2 0v2h2a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2h2v-2H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5zM4 5v10h16V5H4z"/></svg>
				</div>
        <p class="text-2xl text-center font-bold m-2">Computer</p>
        <ul class="list-disc mr-5 ml-10">
          <li>Benutze die <b>Maus</b>, um das Blickfeld zu verändern, und mit Objekten zu interagieren</li>
          <li>Verwende die <b>Tasten Q</b> und <b>E</b> zum Anpassen von Rotationsgeschwindigkeiten</li>
        </ul>
      </div>
      <div class="w-full overflow-hidden lg:w-1/2">
        <div class="w-20 h-11 m-auto">
					<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24"><path class="heroicon-ui" d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2zm0 2v16h8V4H8zm4 14a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>
				</div>
        <p class="text-2xl text-center font-bold m-2">Smartphone</p>
        <ul class="list-disc mr-5 ml-10">
          <li><b>Bewege</b> das Gerät, damit sich das Blickfeld verändert</li>
          <li><b>Fokussiere</b> Objekte für eine kurze Zeit <b>(1 Sekunde)</b>, um mit diesen zu interagieren</li>
        </ul>
      </div>
    </div>

    <div class="flex items-center h-32">
      <div class="flex-1 m-3"></div>
      <router-link :to="{ name: 'emiRoom'}"><button class="bg-gray-700 hover:bg-gray-800 text-white font-bold py-2 px-4 border-b-4 border-gray-800 hover:border-gray-900 rounded">EMI-VR ROOM BETRETEN</button></router-link>
      <div class="flex-1 m-2"></div>
    </div>
  </div>
</template>
<script>
</script>

<style>
.hero-image {
  background-image: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('~@/assets/emiRoom/emiRoom.png');
  height: 350px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  position: relative;
}
.iframe {
  position: absolute;
  background-color: rgba(0, 0, 0, 0.95);

  z-index: 99999;

  display: flex;
  align-items: center;
  justify-content: center;

  top: 0;
  bottom: 0;
  left: 0;
  right: 0;

  width: 100%;
  height: 100%;

  margin: auto;
}
</style>
