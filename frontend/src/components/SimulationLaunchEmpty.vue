<template>
  <article class="simulation-empty">
    <div class="simulation-empty__header">
      <div class="simulation-empty__media" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M3.5 7.75C3.5 6.507 4.507 5.5 5.75 5.5H9.145C9.742 5.5 10.315 5.737 10.737 6.159L11.841 7.263C12.263 7.685 12.836 7.922 13.433 7.922H18.25C19.493 7.922 20.5 8.929 20.5 10.172V18.25C20.5 19.493 19.493 20.5 18.25 20.5H5.75C4.507 20.5 3.5 19.493 3.5 18.25V7.75Z"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linejoin="round"
          />
          <path d="M8 12.5H16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          <path d="M8 15.75H13" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
        </svg>
      </div>

      <h2 class="simulation-empty__title">No Simulations Yet</h2>
      <p class="simulation-empty__description">
        Start a new matter in a focused intake window instead of working directly inside the hero.
        Upload the brief, frame the question, and move into the jury workflow from there.
      </p>
    </div>

    <div class="simulation-empty__actions">
      <button type="button" class="simulation-empty__button simulation-empty__button--primary" @click="$emit('create')">
        Create Simulation
      </button>
      <button type="button" class="simulation-empty__button simulation-empty__button--secondary" @click="$emit('import')">
        Import Brief
      </button>
    </div>

    <a href="#process" class="simulation-empty__link">
      Learn More
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 17L17 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
        <path d="M9 7H17V15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </a>
  </article>
</template>

<script setup>
defineEmits(['create', 'import'])
</script>

<style scoped>
.simulation-empty {
  display: grid;
  gap: 22px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.035), rgba(255, 255, 255, 0.018)),
    rgba(23, 20, 17, 0.92);
  box-shadow: 0 26px 60px rgba(0, 0, 0, 0.34);
}

.simulation-empty__header {
  display: grid;
  gap: 14px;
}

.simulation-empty__media {
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 127, 50, 0.28);
  background: rgba(255, 127, 50, 0.08);
  color: var(--accent);
}

.simulation-empty__media svg {
  width: 28px;
  height: 28px;
}

.simulation-empty__title {
  margin: 0;
  color: var(--text-strong);
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: clamp(2rem, 4vw, 2.5rem);
  line-height: 0.98;
}

.simulation-empty__description {
  margin: 0;
  color: var(--text-body);
  font-size: 1rem;
  line-height: 1.8;
}

.simulation-empty__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.simulation-empty__button {
  min-height: 52px;
  padding: 0 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition: background 160ms ease, border-color 160ms ease, color 160ms ease;
}

.simulation-empty__button--primary {
  background: var(--accent);
  border-color: rgba(255, 127, 50, 0.72);
  color: #21120a;
}

.simulation-empty__button--primary:hover {
  background: #ff9153;
}

.simulation-empty__button--secondary {
  background: rgba(255, 255, 255, 0.02);
  color: var(--text-strong);
}

.simulation-empty__button--secondary:hover {
  border-color: var(--accent-line);
  color: var(--accent);
}

.simulation-empty__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.86rem;
}

.simulation-empty__link svg {
  width: 15px;
  height: 15px;
}

.simulation-empty__link:hover,
.simulation-empty__link:focus-visible {
  color: var(--text-strong);
}

.simulation-empty__button:focus-visible,
.simulation-empty__link:focus-visible {
  outline: 1px solid rgba(255, 127, 50, 0.72);
  outline-offset: 4px;
}

@media (max-width: 760px) {
  .simulation-empty {
    padding: 22px;
  }

  .simulation-empty__actions {
    flex-direction: column;
  }

  .simulation-empty__button {
    width: 100%;
  }
}
</style>
