<template>
  <div class="rolling-number" :class="{ compact }" :aria-label="ariaLabel || value">
    <span class="sr-only">{{ value }}</span>

    <div aria-hidden="true" class="characters">
      <span
        v-for="(character, index) in parsedCharacters"
        :key="`${value}-${index}`"
        class="character"
        :class="{
          'character--symbol': character.type === 'symbol',
          'character--digit': character.type === 'digit',
        }"
        :style="character.type === 'digit' ? { '--v': character.digit } : {}"
      >
        <span v-if="character.type === 'digit'" class="character__track">
          <span v-for="digit in digits" :key="`${value}-${index}-${digit}`">{{ digit }}</span>
        </span>
        <span v-else class="character__symbol">{{ character.value }}</span>
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: {
    type: [String, Number],
    required: true,
  },
  ariaLabel: {
    type: String,
    default: '',
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

const parsedCharacters = computed(() =>
  String(props.value).split('').map((character) => {
    if (/\d/.test(character)) {
      return {
        type: 'digit',
        digit: Number(character),
        value: character,
      }
    }

    return {
      type: 'symbol',
      value: character,
    }
  })
)
</script>

<style scoped>
@font-face {
  font-family: 'Geist Sans';
  src: url('https://assets.codepen.io/605876/GeistVF.ttf') format('truetype');
}

.rolling-number {
  --line: rgba(242, 232, 218, 0.18);
  --back: linear(
    0,
    -0.0077 5.2%,
    -0.0452 16.98%,
    -0.0493 22.35%,
    -0.0418 25.57%,
    -0.0258 28.57%,
    -0.0007 31.42%,
    0.0335 34.15%,
    0.1242 39.03%,
    0.2505 43.65%,
    0.3844 47.35%,
    0.656 53.68%,
    0.81 58.37%,
    0.9282 63.52%,
    0.9719 66.23%,
    1.0055 69.04%,
    1.0255 71.4%,
    1.0396 73.87%,
    1.0477 76.48%,
    1.05 79.27%,
    1.0419 84.36%,
    1.0059 95.49%,
    1
  );
  --ease: var(--back);
  --font-size: clamp(2rem, 3vw, 2.9rem);
  --line-height: calc(var(--font-size) * 1.08);
  --transition: 0.9;
  display: inline-flex;
  align-items: center;
  color: inherit;
  font-family:
    'Geist Sans',
    'SF Pro Text',
    'Helvetica Neue',
    Helvetica,
    Arial,
    sans-serif;
  font-variant: tabular-nums;
}

.rolling-number.compact {
  --font-size: clamp(1.35rem, 2vw, 1.95rem);
}

.characters {
  display: flex;
  gap: 0.02em;
  transform-style: flat;
}

.character {
  display: grid;
  height: 1lh;
  overflow: hidden;
  line-height: var(--line-height);
  font-size: var(--font-size);
  font-variant: tabular-nums;
  mask: linear-gradient(
    transparent,
    white calc(1lh * 0.2) calc(100% - (1lh * 0.2)),
    transparent
  );
}

.character--digit {
  min-width: 0.66ch;
}

.character__track {
  display: grid;
  translate: 0 calc((var(--v) + 1) * (var(--line-height) * -1));
  transition: translate calc(var(--transition) * 1s) var(--ease);
}

.character__track span,
.character__symbol {
  height: 1lh;
  display: grid;
  place-items: center;
  font-weight: 120;
  background: linear-gradient(#fffdf8 42%, rgba(255, 190, 122, 0.52));
  background-clip: text;
  color: transparent;
}

.character__symbol {
  font-weight: 80;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
