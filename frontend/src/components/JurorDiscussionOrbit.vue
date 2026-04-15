<template>
  <section class="discussion-orbit" :class="{ compact }">
    <div v-if="showCopy" class="discussion-copy">
      <span class="discussion-kicker">Jury room in motion</span>
      <h3>Watch competing juror viewpoints circulate through the room.</h3>
      <p>
        Each card represents a distinct juror perspective: who is persuadable,
        who is resistant, and which argument is currently driving discussion.
      </p>
    </div>

    <div class="wrapper" aria-hidden="true">
      <div class="inner" :style="{ '--quantity': jurors.length }">
        <article
          v-for="(juror, index) in jurors"
          :key="juror.name"
          class="card"
          :style="{
            '--index': index,
            '--color-card': juror.color,
          }"
        >
          <div class="img">
            <div class="juror-card">
              <span class="juror-badge">{{ juror.role }}</span>
              <strong>{{ juror.name }}</strong>
              <p>{{ juror.signal }}</p>
              <span class="juror-foot">{{ juror.position }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  showCopy: {
    type: Boolean,
    default: true,
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const jurors = [
  {
    name: 'Juror 04',
    role: 'Nurse',
    signal: 'Keeps returning to whether the post-crash treatment timeline feels honest.',
    position: 'Damages skeptical',
    color: '255, 145, 83',
  },
  {
    name: 'Juror 11',
    role: 'Teacher',
    signal: 'Needs a cleaner explanation for why the defendant could have avoided the impact.',
    position: 'Undecided',
    color: '247, 210, 92',
  },
  {
    name: 'Juror 02',
    role: 'Accountant',
    signal: 'Repeats the lost-income math every time the room drifts away from damages.',
    position: 'Leaning plaintiff',
    color: '106, 196, 173',
  },
  {
    name: 'Juror 19',
    role: 'Veteran',
    signal: 'Pushes hard on whether the defense expert sounds paid to hedge.',
    position: 'Holdout risk',
    color: '118, 181, 255',
  },
  {
    name: 'Juror 08',
    role: 'Engineer',
    signal: 'Tests every liability step against the physical sequence of the collision.',
    position: 'Skeptical',
    color: '180, 136, 255',
  },
  {
    name: 'Juror 15',
    role: 'Small business owner',
    signal: 'Responds when the plaintiff story becomes concrete and practical instead of clinical.',
    position: 'Movable',
    color: '255, 122, 122',
  },
]
</script>

<style scoped>
.discussion-orbit {
  display: grid;
  grid-template-columns: minmax(280px, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: center;
}

.discussion-orbit.compact {
  grid-template-columns: 1fr;
}

.discussion-orbit.compact .wrapper {
  min-height: 22rem;
}

.discussion-orbit.compact .inner {
  --w: 118px;
  --h: 170px;
  top: 14%;
}

.discussion-copy {
  display: grid;
  gap: 12px;
}

.discussion-kicker {
  display: inline-flex;
  width: fit-content;
  min-height: 30px;
  align-items: center;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #d6cab9;
  font-size: 0.72rem;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.discussion-copy h3 {
  margin: 0;
  color: #f2e8da;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: clamp(1.8rem, 2.5vw, 2.6rem);
  line-height: 0.98;
  letter-spacing: -0.03em;
}

.discussion-copy p {
  margin: 0;
  color: #d6cab9;
  line-height: 1.8;
}

.wrapper {
  width: 100%;
  min-height: 30rem;
  position: relative;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.inner {
  --w: 130px;
  --h: 190px;
  --translateZ: calc((var(--w) + var(--h)) + 16px);
  --rotateX: -12deg;
  --perspective: 1200px;
  position: absolute;
  width: var(--w);
  height: var(--h);
  top: 18%;
  left: calc(50% - (var(--w) / 2));
  z-index: 2;
  transform-style: preserve-3d;
  transform: perspective(var(--perspective));
  animation: rotating 20s linear infinite;
}

@keyframes rotating {
  from {
    transform: perspective(var(--perspective)) rotateX(var(--rotateX)) rotateY(0);
  }

  to {
    transform: perspective(var(--perspective)) rotateX(var(--rotateX)) rotateY(1turn);
  }
}

.card {
  position: absolute;
  inset: 0;
  border: 1px solid rgba(var(--color-card), 0.92);
  border-radius: 18px;
  overflow: hidden;
  transform: rotateY(calc((360deg / var(--quantity)) * var(--index)))
    translateZ(var(--translateZ));
  box-shadow: 0 0 18px rgba(var(--color-card), 0.18);
}

.img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background:
    radial-gradient(circle at 50% 38%, rgba(255, 255, 255, 0.12), transparent 30%),
    radial-gradient(
      circle,
      rgba(var(--color-card), 0.16) 0%,
      rgba(var(--color-card), 0.38) 75%,
      rgba(var(--color-card), 0.58) 100%
    );
}

.juror-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  padding: 16px;
  background: linear-gradient(180deg, rgba(10, 10, 10, 0.05), rgba(10, 10, 10, 0.36));
  text-align: left;
}

.juror-badge,
.juror-foot {
  color: rgba(250, 244, 235, 0.84);
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.juror-card strong {
  color: #fff9ef;
  font-size: 1rem;
  font-weight: 600;
}

.juror-card p {
  margin: 0;
  color: rgba(255, 249, 239, 0.82);
  line-height: 1.55;
  font-size: 0.86rem;
}

@media (prefers-reduced-motion: reduce) {
  .inner {
    animation: none;
  }
}

@media (max-width: 980px) {
  .discussion-orbit {
    grid-template-columns: 1fr;
  }

  .wrapper {
    min-height: 26rem;
  }

  .inner {
    top: 14%;
  }
}
</style>
