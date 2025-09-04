<script setup>
import { ref, onMounted } from 'vue';
import SplashScreen from './components/SplashScreen.vue';
import BottomNavbar from './components/BottomNavbar.vue';
import { useRouter, useRoute } from 'vue-router';

const showSplash = ref(true);
const showNext = ref(false);
const router = useRouter();
const route = useRoute();

onMounted(() => {
  setTimeout(() => {
    showSplash.value = false;
    showNext.value = true;
  }, 2500);
});
</script>

<template>
  <div class="bg-gray-100 min-h-screen text-black">
    <transition name="fade">
      <div>
        <SplashScreen v-if="showSplash && route.path === '/'" />
        <div v-else-if="showNext && route.path === '/'" class="flex flex-col min-h-screen">
          <div class="flex-1 flex flex-col items-center justify-center gap-8">
            <h1 class="text-3xl font-bold">Let’s get to know me.</h1>
            <button class="w-48 px-6 py-3 bg-white text-black font-bold rounded shadow hover:bg-gray-200 transition text-2xl"
              @click="showNext = false; router.push('/AboutMe');">
              Go
            </button>
          </div>
        </div>
        <div v-else>
          <transition name="book-flip" mode="out-in">
            <router-view />
          </transition>
          <BottomNavbar />
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.8s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.book-flip-enter-active, .book-flip-leave-active {
  transition: transform 0.6s cubic-bezier(.4,0,.2,1), opacity 0.6s cubic-bezier(.4,0,.2,1);
  transform-origin: left center;
}
.book-flip-enter-from {
  transform: rotateY(-90deg);
  opacity: 0;
}
.book-flip-enter-to {
  transform: rotateY(0deg);
  opacity: 1;
}
.book-flip-leave-from {
  transform: rotateY(0deg);
  opacity: 1;
}
.book-flip-leave-to {
  transform: rotateY(90deg);
  opacity: 0;
}
</style>
