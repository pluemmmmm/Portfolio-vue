<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100 text-black">
  <h1 class="netflix-logo">Portfolio</h1>
  
  </div>
</template>

<style scoped>
.netflix-logo {
  font-family: 'Cascadia Code', 'monospace';
  font-size: 8rem;
  font-weight: 900;
  color: #111;
  letter-spacing: 0.1em;
  filter: drop-shadow(0 10px 8px rgba(0,0,0,0.25));
  opacity: 0;
  transform: scale(0.8);
  animation: netflix-fade-in 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  position: relative;
  z-index: 2;
}

@keyframes netflix-fade-in {
  0% {
    opacity: 0;
    transform: scale(0.8);
    filter: blur(8px) drop-shadow(0 10px 8px rgba(0,0,0,0.25));
  }
  60% {
    opacity: 1;
    transform: scale(1.05);
    filter: blur(0px) drop-shadow(0 10px 8px rgba(0,0,0,0.25));
    text-shadow: 0 0 32px #fff;
  }
  100% {
    opacity: 1;
    transform: scale(1);
    filter: blur(0px) drop-shadow(0 10px 8px rgba(0,0,0,0.25));
    text-shadow: 0 0 32px #fff;
  }
}

@keyframes slice-fade-in {
  0% {
    opacity: 0;
    width: 0;
  }
  80% {
    opacity: 1;
    width: 60%;
  }
  100% {
    opacity: 1;
    width: 60%;
  }
}
</style>
