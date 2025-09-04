<template>
    <div class="flex flex-col items-center justify-center min-h-[100vh] pb-24">
    <h1 class="text-5xl font-bold mb-8">About Me</h1>
                <div class="w-80 h-80 rounded-3xl mb-10 shadow-lg overflow-hidden flex items-center justify-center">
                    <img src="/src/assets/images/me.jpg" alt="Me" class="w-full h-full object-cover object-top scale-100 rounded-3xl transition-transform duration-300 ease-in-out drop-shadow-[0_8px_32px_rgba(0,0,0,0.7)]" />
            </div>
    <p class="mx-60 font-bold min-h-[60px] text-3xl">Full Stack Developer</p>
    <p class="mx-60 min-h-[120px] text-2xl">{{ displayedText }}</p>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
const fullText = "Hello, my nick name name is Pleum. I am always open to learning new things. When I work, I ensure that the same mistake never happens twice. If there's something I don't know, I ask directly. Regarding communication at work, I prefer detailed communication with clear steps. I enjoy continually improving myself and don't want to remain stagnant in terms of work.";
const displayedText = ref("");

onMounted(() => {
    let i = 0;
    setInterval(() => {
        displayedText.value = fullText.slice(0, i);
        i++;
        if (i > fullText.length) {
            i = 0;
            displayedText.value = "";
        }
    }, 60);
});
</script>
