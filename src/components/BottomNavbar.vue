<template>
  <nav class="fixed bottom-0 left-0 w-full bg-gray-200 text-black py-4 shadow-lg">
    <div class="flex justify-between items-center w-full px-4">
      <!-- Desktop Menu -->
      <div class="hidden sm:flex w-full justify-around">
        <button
          v-for="item in menuItems"
          :key="item.name"
          :class="[ 'w-56 px-10 py-4 rounded transition text-lg menu-btn', $route.name === item.name ? 'bg-white text-black font-bold' : 'hover:bg-gray-300' ]"
          @click="handleClick($event, item.name)"
        >
          {{ item.label }}
        </button>
        <div>Test</div>
      </div>
      <!-- Hamburger Icon for Mobile -->
      <div class="sm:hidden flex w-full justify-end">
        <button @click="toggleMenu" class="p-2 rounded focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>
    <!-- Mobile Menu Dropdown -->
    <div v-if="menuOpen" class="sm:hidden flex flex-col items-center w-full bg-gray-200 border-t border-gray-300">
      <button
        v-for="item in menuItems"
        :key="item.name"
        :class="[ 'w-full px-10 py-4 rounded transition text-lg menu-btn', $route.name === item.name ? 'bg-white text-black font-bold' : 'hover:bg-gray-300' ]"
        @click="handleClick($event, item.name); toggleMenu()"
      >
        {{ item.label }}
      </button>
    </div>
  </nav>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router';
const router = useRouter();
const $route = useRoute();
const menuItems = [
  { name: 'AboutMe', label: 'About Me' },
  { name: 'Skills', label: 'Skills' },
  { name: 'Tools', label: 'Tools' },
  { name: 'Contact', label: 'Contact' }
];

import { ref } from 'vue';
const menuOpen = ref(false);
function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function handleClick(e, name) {
  if (e.currentTarget) {
    e.currentTarget.classList.add('active-anim');
    setTimeout(() => {
      if (e.currentTarget) {
        e.currentTarget.classList.remove('active-anim');
      }
      router.push({ name });
    }, 180);
  } else {
    router.push({ name });
  }
}
</script>

 <style scoped>
  .menu-btn {
    transition: transform 0.18s cubic-bezier(.4,0,.2,1), opacity 0.18s cubic-bezier(.4,0,.2,1);
  }

  .menu-btn.active-anim {
    transform: scale(0.92);
    opacity: 0.7;
  }
  </style>

<style scoped>
.menu-btn {
  transition: transform 0.18s cubic-bezier(.4,0,.2,1), opacity 0.18s cubic-bezier(.4,0,.2,1);
}

.menu-btn.active-anim {
  transform: scale(0.92);
  opacity: 0.7;
}
</style>
