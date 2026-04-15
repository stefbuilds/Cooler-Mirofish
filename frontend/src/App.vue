<template>
  <div class="app-shell">
    <router-view />

    <Transition name="preloader-fade">
      <DeliberatePreloader v-if="showPreloader" :loaded="appReady" />
    </Transition>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import DeliberatePreloader from './components/DeliberatePreloader.vue'

const previewMode =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('preview') === '1'

const showPreloader = ref(!previewMode)
const appReady = ref(previewMode)

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const waitForFonts = () => {
  if (typeof document === 'undefined' || !document.fonts?.ready) {
    return Promise.resolve()
  }

  return document.fonts.ready.catch(() => undefined)
}

const waitForWindowLoad = () => {
  if (typeof document === 'undefined' || document.readyState === 'complete') {
    return Promise.resolve()
  }

  return new Promise((resolve) => {
    window.addEventListener('load', resolve, { once: true })
  })
}

onMounted(async () => {
  if (previewMode) {
    return
  }

  await Promise.all([
    waitForFonts(),
    waitForWindowLoad(),
    wait(1400),
  ])

  appReady.value = true
  await wait(260)
  showPreloader.value = false
})
</script>

<style>
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

body {
  background:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(180deg, #070707 0%, #0b0a09 100%);
  background-size: 32px 32px, 32px 32px, auto;
  color: #e8e6e1;
  font-family: 'Inter', system-ui, sans-serif;
  min-height: 100vh;
}

#app,
.app-shell {
  min-height: 100vh;
}

#app {
  position: relative;
}

button {
  font-family: inherit;
  cursor: pointer;
}

/* ── Scrollbar ──────────────────────────────── */
::-webkit-scrollbar        { width: 5px; height: 5px; }
::-webkit-scrollbar-track  { background: transparent; }
::-webkit-scrollbar-thumb  { background: #0C1A2E; }

@media (hover: hover) and (pointer: fine) {
  ::-webkit-scrollbar-thumb:hover { background: #C4922A; }
}

/* ── Motion safety ──────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

.preloader-fade-enter-active,
.preloader-fade-leave-active {
  transition: opacity 0.35s ease;
}

.preloader-fade-enter-from,
.preloader-fade-leave-to {
  opacity: 0;
}
</style>
