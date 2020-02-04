<template>
    <div class="overflow-hidden">
    <nav class="flex items-center justify-between flex-wrap bg-blue-500 p-6">
    <div class="flex items-center flex-shrink-0 text-white mr-6">
        <span class="font-semibold text-xl tracking-tight">EMI-Award</span>
    </div>
    <div class="block lg:hidden">
        <button @click="toggleMenu" class="flex items-center px-3 py-2 border rounded text-teal-200 border-teal-400 hover:text-white hover:border-white">
        <svg class="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><title>Menu</title><path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"/></svg>
        </button>
    </div>
    <div v-show="menuToggle == true" class="w-full block flex-grow lg:flex lg:items-center lg:w-auto">
        <div class="text-sm lg:flex-grow">
        </div>
        <div class="text-sm lg:ml-4">
            <a href="#responsive-header" class="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white mr-4">
            Home
            </a>
        </div>
        <div class="text-sm lg:ml-4">
        <a href="#responsive-header" class="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white mr-4">
            Zu den EMI-Projekten
        </a>
        </div>
        <div class="text-sm lg:ml-4">
        <a href="#responsive-header" class="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white">
            Zu den Bachelorprojekten
        </a>
        </div>
    </div>
    </nav>
    </div>
</template>

<script>
export default {
    data() {
        return {
            menuToggle: true
        }
    },
    methods: {
        toggleMenu() {
            this.menuToggle = !this.menuToggle
        }
    },
}
</script>