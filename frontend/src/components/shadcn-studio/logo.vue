<template>
  <div class="studio-logo" :class="className">
    <svg
      class="studio-logo__mark"
      viewBox="0 0 328 329"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect class="studio-logo__orb" y="0.5" width="328" height="328" rx="164" />
      <path
        class="studio-logo__stroke"
        d="M165.018 72.3008V132.771C165.018 152.653 148.9 168.771 129.018 168.771H70.2288"
        stroke-width="20"
      />
      <path
        class="studio-logo__stroke"
        d="M166.627 265.241L166.627 204.771C166.627 184.889 182.744 168.771 202.627 168.771L261.416 168.771"
        stroke-width="20"
      />
      <line
        class="studio-logo__stroke"
        x1="238.136"
        y1="98.8184"
        x2="196.76"
        y2="139.707"
        stroke-width="20"
      />
      <line
        class="studio-logo__stroke"
        x1="135.688"
        y1="200.957"
        x2="94.3128"
        y2="241.845"
        stroke-width="20"
      />
      <line
        class="studio-logo__stroke"
        x1="133.689"
        y1="137.524"
        x2="92.5566"
        y2="96.3914"
        stroke-width="20"
      />
      <line
        class="studio-logo__stroke"
        x1="237.679"
        y1="241.803"
        x2="196.547"
        y2="200.671"
        stroke-width="20"
      />
    </svg>

    <span class="studio-logo__label">{{ label }}</span>
  </div>
</template>

<script setup>
defineProps({
  className: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: 'Deliberate',
  },
})
</script>

<style scoped>
.studio-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.studio-logo__mark {
  width: 2.125rem;
  height: 2.125rem;
  flex: 0 0 auto;
}

.studio-logo__orb {
  fill: var(--dl-text);
}

.studio-logo__stroke {
  stroke: var(--dl-bg);
}

.studio-logo__label {
  color: var(--dl-text);
  font-family: var(--dl-ui);
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1;
}
</style>
