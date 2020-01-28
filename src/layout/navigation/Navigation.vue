<template>
    <nav class="bg-teal-500 p-6"> 
        <ul class="flex flex-wrap">
            <li class="mr-6">
                <router-link class="text-teal-200 hover:text-blue-800" :to="{ name: 'home'}">Home</router-link>
            </li>
            <li class="mr-6">
                <router-link class="text-teal-200 hover:text-blue-800" :to="{ name: 'projectOverview'}">ProjectOverview</router-link>
            </li>
            <li class="mr-6">
                <router-link class="text-teal-200 hover:text-blue-800" :to="{ name: 'projectDetail'}">ProjectDetail</router-link>
            </li>
            <li class="mr-6">
                <router-link class="text-teal-200 hover:text-blue-800" :to="{ name: 'virtualReality'}">VirtualReality</router-link>
            </li>
        </ul>
    </nav>
</template>