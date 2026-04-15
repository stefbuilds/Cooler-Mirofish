<template>
  <div class="preloader" aria-live="polite" aria-busy="true">
    <div class="preloader__glow"></div>

    <div class="preloader__content">
      <div class="loader-wrap">
        <div class="loader">
          <div class="box"></div>

          <svg width="0" height="0" aria-hidden="true" focusable="false">
            <defs>
              <mask id="deliberate-loader-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
                <rect width="100" height="100" fill="black" />
                <g id="clipping" fill="white">
                  <polygon points="50,5 80,25 74,60 50,95 26,60 20,25" />
                  <polygon points="50,18 82,34 70,65 50,82 30,65 18,34" />
                  <polygon points="50,14 70,28 72,52 56,72 42,74 28,52 30,28" />
                  <polygon points="50,20 62,34 63,51 52,65 38,64 31,50 36,33" />
                  <polygon points="48,12 62,19 67,36 60,52 46,60 33,53 29,36 36,20" />
                  <polygon points="52,26 67,34 66,48 55,59 42,57 34,46 37,31" />
                  <polygon points="50,30 60,37 61,47 52,56 41,53 39,41" />
                </g>
              </mask>
            </defs>
          </svg>
        </div>
      </div>

      <div class="preloader__copy">
        <span class="preloader__eyebrow">⚖ Deliberate</span>
        <h1 class="preloader__title">{{ loaded ? 'Matter ready' : 'Opening chambers' }}</h1>
        <p class="preloader__text">
          {{ loaded ? 'Preparing the jury simulation workspace.' : 'Loading the bench view, intake surfaces, and verdict tools.' }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  loaded: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped>
.preloader {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(circle at top, rgba(201, 168, 76, 0.1), transparent 28%),
    linear-gradient(180deg, #09111a 0%, #0f1923 54%, #101926 100%);
}

.preloader__glow {
  position: absolute;
  inset: 15% auto auto 50%;
  width: 42rem;
  height: 42rem;
  transform: translateX(-50%);
  background: radial-gradient(circle, rgba(201, 168, 76, 0.08), transparent 62%);
  pointer-events: none;
  filter: blur(12px);
}

.preloader__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  text-align: center;
}

.loader-wrap {
  display: grid;
  place-items: center;
  width: 9rem;
  height: 9rem;
}

.loader {
  --color-one: #ffbf48;
  --color-two: #be4a1d;
  --color-three: #ffbf4780;
  --color-four: #bf4a1d80;
  --color-five: #ffbf4740;
  --time-animation: 2s;
  --size: 1;
  position: relative;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  transform: scale(var(--size));
  box-shadow:
    0 0 25px 0 var(--color-three),
    0 20px 50px 0 var(--color-four);
  animation: colorize calc(var(--time-animation) * 3) ease-in-out infinite;
}

.loader::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border-top: solid 1px var(--color-one);
  border-bottom: solid 1px var(--color-two);
  background: linear-gradient(180deg, var(--color-five), var(--color-four));
  box-shadow:
    inset 0 10px 10px 0 var(--color-three),
    inset 0 -10px 10px 0 var(--color-four);
}

.loader .box {
  width: 100px;
  height: 100px;
  background: linear-gradient(180deg, var(--color-one) 30%, var(--color-two) 70%);
  mask: url(#deliberate-loader-mask);
  -webkit-mask: url(#deliberate-loader-mask);
}

.loader svg {
  position: absolute;
}

.loader svg #clipping {
  filter: contrast(15);
  animation: roundness calc(var(--time-animation) / 2) linear infinite;
}

.loader svg #clipping polygon {
  filter: blur(7px);
}

.loader svg #clipping polygon:nth-child(1) {
  transform-origin: 75% 25%;
  transform: rotate(90deg);
}

.loader svg #clipping polygon:nth-child(2) {
  transform-origin: 50% 50%;
  animation: rotation var(--time-animation) linear infinite reverse;
}

.loader svg #clipping polygon:nth-child(3) {
  transform-origin: 50% 60%;
  animation: rotation var(--time-animation) linear infinite;
  animation-delay: calc(var(--time-animation) / -3);
}

.loader svg #clipping polygon:nth-child(4) {
  transform-origin: 40% 40%;
  animation: rotation var(--time-animation) linear infinite reverse;
}

.loader svg #clipping polygon:nth-child(5) {
  transform-origin: 40% 40%;
  animation: rotation var(--time-animation) linear infinite reverse;
  animation-delay: calc(var(--time-animation) / -2);
}

.loader svg #clipping polygon:nth-child(6) {
  transform-origin: 60% 40%;
  animation: rotation var(--time-animation) linear infinite;
}

.loader svg #clipping polygon:nth-child(7) {
  transform-origin: 60% 40%;
  animation: rotation var(--time-animation) linear infinite;
  animation-delay: calc(var(--time-animation) / -1.5);
}

.preloader__copy {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  max-width: 34rem;
}

.preloader__eyebrow {
  color: #c9a84c;
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.preloader__title {
  margin: 0;
  color: #f5f1e8;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: clamp(2rem, 3vw, 3rem);
  font-weight: 400;
}

.preloader__text {
  margin: 0;
  color: #8b9aaf;
  font-size: 0.98rem;
  line-height: 1.8;
}

@keyframes rotation {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes roundness {
  0% {
    filter: contrast(15);
  }
  20% {
    filter: contrast(3);
  }
  40% {
    filter: contrast(3);
  }
  60% {
    filter: contrast(15);
  }
  100% {
    filter: contrast(15);
  }
}

@keyframes colorize {
  0% {
    filter: hue-rotate(0deg);
  }
  20% {
    filter: hue-rotate(-30deg);
  }
  40% {
    filter: hue-rotate(-60deg);
  }
  60% {
    filter: hue-rotate(-90deg);
  }
  80% {
    filter: hue-rotate(-45deg);
  }
  100% {
    filter: hue-rotate(0deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loader,
  .loader::before,
  .loader svg #clipping,
  .loader svg #clipping polygon {
    animation: none !important;
  }
}
</style>
