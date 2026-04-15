<template>
  <div class="pricing-tiers">
    <div class="pricing-anchor">
      <div class="anchor-copy">
        <p class="anchor-line">
          Mock juries start at <span class="strike">$15,000</span>.
          Deliberate starts at <span class="accent">$299</span>.
        </p>
        <p class="anchor-sub">
          The difference is not the price. It is whether you run one at all.
        </p>
      </div>

      <div class="anchor-math">
        <span class="math-label">Subscription trigger</span>
        <strong>Three simulations a month? You are already paying for Counselor.</strong>
        <p>Counselor saves $198 against paying $299 each time.</p>
      </div>
    </div>

    <div class="tier-grid">
      <article
        v-for="tier in tiers"
        :key="tier.id"
        class="tier-card"
        :class="{ featured: tier.featured }"
      >
        <header class="tier-head">
          <span class="tier-tag">{{ tier.tag }}</span>
          <span v-if="tier.badge" class="tier-badge">{{ tier.badge }}</span>
        </header>

        <div class="tier-topline">
          <h3 class="tier-name">{{ tier.name }}</h3>
          <span class="tier-target">{{ tier.target }}</span>
        </div>

        <p class="tier-lede">{{ tier.lede }}</p>

        <div class="tier-price">
          <span class="price-value">{{ tier.price }}</span>
          <span class="price-unit">{{ tier.unit }}</span>
        </div>

        <p v-if="tier.priceNote" class="price-note">{{ tier.priceNote }}</p>

        <div class="tier-rule"></div>

        <ul class="tier-features">
          <li v-for="feature in tier.features" :key="feature">
            <span class="feature-mark" aria-hidden="true">[+]</span>
            <span>{{ feature }}</span>
          </li>
        </ul>

        <button class="tier-cta" :class="{ 'cta-primary': tier.featured }">
          <span>{{ tier.cta }}</span>
          <span class="cta-arrow">&rarr;</span>
        </button>
      </article>
    </div>

    <div class="pricing-footnote" role="note">
      <span class="footnote-item">
        <span class="footnote-mark">[01]</span> Money-back on the first simulation
      </span>
      <span class="footnote-item">
        <span class="footnote-mark">[02]</span> Public sample reports replace the free trial
      </span>
      <span class="footnote-item">
        <span class="footnote-mark">[03]</span> Overage pricing stays fixed and knowable
      </span>
    </div>
  </div>
</template>

<script setup>
const tiers = [
  {
    id: 'per-sim',
    tag: 'T01 / Entry',
    badge: null,
    name: 'Per-Simulation',
    target: 'Curious first-timers and occasional solos',
    lede: 'Single simulation, full report, one seat.',
    price: '$299',
    unit: '/ simulation',
    priceNote: 'The demo is the product. Run one matter before you commit.',
    features: [
      'One full simulation and verdict report',
      'One attorney seat',
      'Ideal for mediation prep or a single trial decision',
    ],
    cta: 'Run first simulation',
    featured: false,
  },
  {
    id: 'counselor',
    tag: 'T02 / Solo',
    badge: 'Pull-up tier',
    name: 'Counselor',
    target: 'Active solo trial attorney',
    lede: 'Built for recurring pre-trial use without budget ambiguity.',
    price: '$699',
    unit: '/ month',
    priceNote: '3 simulations included. Overage stays fixed at $199 per additional simulation.',
    features: [
      '3 simulations per month',
      'One attorney seat',
      'Priority simulation queue',
      'The clean trigger when monthly usage reaches three matters',
    ],
    cta: 'Choose Counselor',
    featured: true,
  },
  {
    id: 'chambers',
    tag: 'T03 / Firm',
    badge: 'Flagship',
    name: 'Chambers',
    target: 'Small litigation firm',
    lede: 'Monthly access for the firm that wants shared workflow and room to scale.',
    price: '$1,799',
    unit: '/ month',
    priceNote: '10 simulations included. Overage set at $149 each with five pooled seats.',
    features: [
      '10 simulations per month',
      '5 attorney seats',
      'Shared case library',
      'Knowable overage pricing and firm-ready workflow',
    ],
    cta: 'Start Chambers',
    featured: false,
  },
  {
    id: 'chambers-annual',
    tag: 'T04 / Annual',
    badge: 'Budget line',
    name: 'Chambers Annual',
    target: 'Firms with a predictable trial calendar',
    lede: 'Positioned as one PO and one year of trial preparation.',
    price: '$17,988',
    unit: '/ year',
    priceNote: '120 pooled simulations annually. About $1,499 per month effective, 17% below monthly Chambers.',
    features: [
      '120 pooled simulations per year',
      '5 attorney seats',
      'Dedicated onboarding session',
      'Trial-week priority support for the team',
    ],
    cta: 'Request annual rollout',
    featured: false,
  },
]
</script>

<style scoped>
.pricing-tiers {
  display: grid;
  gap: clamp(1.5rem, 3vw, 2.25rem);
  color: #f2e8da;
}

.pricing-anchor {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.8fr);
  gap: 14px;
  padding: 22px 26px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background:
    linear-gradient(135deg, rgba(255, 127, 50, 0.05) 0%, transparent 45%),
    rgba(255, 255, 255, 0.02);
}

.anchor-copy,
.anchor-math {
  display: grid;
  gap: 10px;
}

.anchor-line {
  margin: 0;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: clamp(1.35rem, 2vw, 1.95rem);
  line-height: 1.12;
  letter-spacing: -0.02em;
  color: #f2e8da;
}

.anchor-sub,
.anchor-math p {
  margin: 0;
  color: #9d907f;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 0.78rem;
  letter-spacing: 0.04em;
  line-height: 1.65;
}

.math-label,
.tier-tag,
.tier-target,
.tier-badge,
.price-unit,
.price-note,
.footnote-item,
.footnote-mark {
  font-family: "JetBrains Mono", ui-monospace, monospace;
}

.math-label {
  color: #ff7f32;
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.anchor-math strong {
  color: #f2e8da;
  font-size: 1.05rem;
  line-height: 1.5;
  max-width: 24ch;
}

.strike {
  color: #9d907f;
  text-decoration: line-through;
  text-decoration-color: rgba(255, 127, 50, 0.85);
  text-decoration-thickness: 2px;
}

.accent {
  color: #ff7f32;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-weight: 600;
}

.tier-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  align-items: stretch;
}

.tier-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 24px 22px 22px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.02);
  transition:
    transform 500ms cubic-bezier(0.23, 1, 0.32, 1),
    border-color 250ms ease,
    background-color 250ms ease,
    box-shadow 250ms ease;
}

.tier-card:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.035);
  box-shadow: 0 24px 44px rgba(0, 0, 0, 0.4);
}

.tier-card.featured {
  border-color: rgba(255, 127, 50, 0.42);
  background:
    linear-gradient(180deg, rgba(255, 127, 50, 0.07), rgba(255, 127, 50, 0.01) 55%),
    rgba(255, 255, 255, 0.025);
}

.tier-card.featured::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 2px;
  background: linear-gradient(90deg, rgba(255, 127, 50, 0.85), rgba(255, 127, 50, 0.18));
}

.tier-head,
.tier-topline {
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: 10px;
}

.tier-tag,
.tier-target {
  color: #9d907f;
  font-size: 0.68rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.tier-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border: 1px solid rgba(255, 127, 50, 0.34);
  background: rgba(255, 127, 50, 0.1);
  color: #ff7f32;
  font-size: 0.6rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-weight: 600;
}

.tier-topline {
  flex-direction: column;
  align-items: start;
  gap: 6px;
}

.tier-name {
  margin: 0;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: clamp(1.45rem, 1.8vw, 1.85rem);
  line-height: 1.02;
  letter-spacing: -0.03em;
  color: #f2e8da;
}

.tier-lede {
  margin: 0;
  color: #d6cab9;
  font-size: 0.92rem;
  line-height: 1.65;
  min-height: 4.2em;
}

.tier-price {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.price-value {
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: clamp(2rem, 2.4vw, 2.45rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  color: #f2e8da;
  line-height: 1;
}

.price-unit {
  font-size: 0.78rem;
  color: #9d907f;
  letter-spacing: 0.02em;
}

.price-note {
  margin: 0;
  font-size: 0.66rem;
  letter-spacing: 0.04em;
  color: #9d907f;
  min-height: 3.6em;
  line-height: 1.7;
}

.tier-card.featured .price-note {
  color: #ffb17d;
}

.tier-rule {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.08), transparent 70%);
}

.tier-features {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tier-features li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 10px;
  align-items: start;
  color: #d6cab9;
  font-size: 0.89rem;
  line-height: 1.65;
}

.feature-mark {
  color: #ff7f32;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
}

.tier-cta {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 50px;
  width: 100%;
  padding: 0 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
  color: #f2e8da;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.72rem;
  font-weight: 700;
  transition:
    transform 160ms ease,
    border-color 160ms ease,
    background 160ms ease;
}

.tier-cta:hover {
  transform: translateY(-1px);
  border-color: rgba(255, 127, 50, 0.42);
}

.tier-cta.cta-primary {
  border-color: rgba(255, 127, 50, 0.72);
  background: #ff7f32;
  color: #21120a;
}

.pricing-footnote {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.footnote-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 38px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.02);
  color: #d6cab9;
  font-size: 0.7rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.footnote-mark {
  color: #ff7f32;
  font-size: 0.68rem;
}

@media (max-width: 1180px) {
  .pricing-anchor,
  .tier-grid {
    grid-template-columns: 1fr;
  }
}
</style>
