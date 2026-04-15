<template>
  <div class="gtm-board">
    <section class="proof-deck">
      <div class="proof-copy">
        <span class="proof-label">Proof before the pitch</span>
        <h3>Public sample reports do the job a free trial cannot.</h3>
        <p>
          Let the first impression be full-quality output. Show counsel what a
          complete jury-room transcript, verdict posture, and negotiation angle
          look like before asking for a credit card.
        </p>
      </div>

      <div class="sample-grid">
        <article v-for="report in sampleReports" :key="report.caseName" class="sample-card">
          <span class="sample-type">{{ report.type }}</span>
          <h4>{{ report.caseName }}</h4>
          <p>{{ report.summary }}</p>
          <span class="sample-angle">{{ report.angle }}</span>
        </article>
      </div>

      <aside class="guarantee-panel">
        <span class="panel-label">First-simulation policy</span>
        <h4>If the first run does not change preparation, refund it.</h4>
        <p>
          No limited-output trial. No demo gate. The $299 simulation is the
          demo, and the guarantee makes that confidence visible.
        </p>
        <ul>
          <li>Money-back on the first simulation</li>
          <li>No usage surprises on overages</li>
          <li>Turnaround positioned around a 90-minute run</li>
        </ul>
      </aside>
    </section>

    <section class="strategy-grid">
      <article class="strategy-card focus-card">
        <span class="card-kicker">Practice area</span>
        <h4>Plaintiff-side personal injury first.</h4>
        <ul>
          <li v-for="reason in focusReasons" :key="reason">{{ reason }}</li>
        </ul>
      </article>

      <article class="strategy-card channel-card">
        <span class="card-kicker">Channels ranked</span>
        <ol>
          <li v-for="channel in channels" :key="channel.title">
            <strong>{{ channel.title }}</strong>
            <span>{{ channel.note }}</span>
          </li>
        </ol>
      </article>

      <article class="strategy-card outreach-card">
        <span class="card-kicker">Outbound sequence</span>
        <div class="sequence-list">
          <div v-for="touch in sequence" :key="touch.day" class="sequence-row">
            <span class="sequence-day">{{ touch.day }}</span>
            <div>
              <strong>{{ touch.title }}</strong>
              <p>{{ touch.note }}</p>
            </div>
          </div>
        </div>
      </article>

      <article class="strategy-card objections-card">
        <span class="card-kicker">Objections</span>
        <div class="objection-list">
          <div v-for="objection in objections" :key="objection.title" class="objection-item">
            <strong>{{ objection.title }}</strong>
            <p>{{ objection.rebuttal }}</p>
          </div>
        </div>
      </article>
    </section>

    <section class="execution-row">
      <article class="execution-card">
        <span class="card-kicker">First 30 days</span>
        <div class="week-grid">
          <div v-for="week in rollout" :key="week.label" class="week-card">
            <span class="week-label">{{ week.label }}</span>
            <strong>{{ week.title }}</strong>
            <p>{{ week.note }}</p>
          </div>
        </div>
      </article>

      <article class="execution-card expansion-card">
        <span class="card-kicker">Revenue expansion</span>
        <div class="expansion-list">
          <div v-for="item in expansion" :key="item.title" class="expansion-item">
            <strong>{{ item.title }}</strong>
            <p>{{ item.note }}</p>
          </div>
        </div>
      </article>
    </section>
  </div>
</template>

<script setup>
const sampleReports = [
  {
    type: 'Sample report 01',
    caseName: 'Depp v. Heard',
    summary:
      'A familiar public record used to show how credibility fractures, repetition lands, and holdouts frame doubt out loud.',
    angle: 'High-profile credibility stress test',
  },
  {
    type: 'Sample report 02',
    caseName: 'Liebeck v. McDonald\'s',
    summary:
      'A plaintiff-side damages story that demonstrates how jurors weigh negligence, proportionality, and anger in the same room.',
    angle: 'Damages framing and sympathy',
  },
  {
    type: 'Sample report 03',
    caseName: 'Grimshaw v. Ford',
    summary:
      'A landmark civil matter that showcases punitive exposure, corporate conduct, and the language jurors use when outrage compounds.',
    angle: 'Liability and punitive pressure',
  },
]

const focusReasons = [
  'Contingency-fee firms already buy pre-trial intelligence and understand the ROI math.',
  'A productive PI practice has enough active matters to turn occasional testing into subscription behavior.',
  'Simulated verdict posture strengthens mediation demands and settlement letters, not just trial prep.',
  'Referral velocity is real inside plaintiff-lawyer associations, listservs, and practice communities.',
]

const channels = [
  {
    title: 'Personalized email + LinkedIn',
    note: 'The first ten customers most likely come from direct outreach to solos and firms with 2 to 20 attorneys.',
  },
  {
    title: 'Plaintiff-side communities',
    note: 'Customer-led mentions in listservs and private groups beat self-promotion and turn into warm inbound.',
  },
  {
    title: 'CLE partnerships',
    note: 'Month two and three should turn AI simulation into an approved-credit education topic for state trial-lawyer chapters.',
  },
]

const sequence = [
  {
    day: 'Day 0',
    title: 'LinkedIn connect',
    note: 'Reference a specific verdict, mediation, or trial-prep post without pitching in the request.',
  },
  {
    day: 'Day 2',
    title: 'Email with sample output',
    note: 'Frame Deliberate against a $15K focus group and invite a redacted case for the first run.',
  },
  {
    day: 'Day 5',
    title: 'Practice-area follow-up',
    note: 'Drop one surprising juror-room observation from a similar matter plus a short Loom walkthrough.',
  },
  {
    day: 'Day 10',
    title: 'Value drop',
    note: 'Send a full public-case sample report and keep the CTA simple: $299, about 90 minutes, no gate.',
  },
]

const objections = [
  {
    title: 'AI cannot think like a real jury.',
    rebuttal:
      'The pitch is not perfect prediction. It is seeing where twelve strangers get stuck, persuaded, or suspicious before the real room does it to you.',
  },
  {
    title: 'My case is too unique for a simulation.',
    rebuttal:
      'Unique and contested matters are where misreading the room is expensive. Commodity cases settle without this kind of help.',
  },
  {
    title: '$299 is still expensive for AI output.',
    rebuttal:
      'It buys distance from your own office consensus. Twelve matched juror perspectives cost less than a transcript and can change settlement posture.',
  },
]

const rollout = [
  {
    label: 'Week 1',
    title: 'Launch the proof surface',
    note: 'Landing page, pricing, three public samples, a visible guarantee, and the first 200-name PI target list.',
  },
  {
    label: 'Week 2',
    title: 'Force first revenue',
    note: 'Run the second and third outbound batches, tighten subject lines, and diagnose friction fast if buyers still stall.',
  },
  {
    label: 'Week 3',
    title: 'Scale what responds',
    note: 'Close the first 200-name list, ask for one testimonial, and begin outreach to CLE organizers.',
  },
  {
    label: 'Week 4',
    title: 'Compound into referrals',
    note: 'Re-touch high-intent non-responders, publish a de-identified case study, and turn happy customers into whisper-network advocates.',
  },
]

const expansion = [
  {
    title: 'Keep Chambers as the flagship sale',
    note: 'Per-simulation and Counselor should remain easy entries, but small firms are the durable LTV center of gravity.',
  },
  {
    title: 'Reserve premium headroom',
    note: 'A future $899 premium simulation can add venue matching, editable juror profiles, and an expert review call without breaking the core ladder.',
  },
  {
    title: 'Open referral partnerships in month two',
    note: 'Trial graphics firms, jury consultants, and litigation-support vendors already sit inside the buyer workflow and can widen reach.',
  },
]
</script>

<style scoped>
.gtm-board {
  display: grid;
  gap: clamp(1.25rem, 3vw, 2rem);
}

.proof-deck,
.execution-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

.proof-deck {
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background:
    linear-gradient(145deg, rgba(255, 127, 50, 0.07), transparent 42%),
    rgba(255, 255, 255, 0.02);
}

.proof-copy,
.guarantee-panel,
.strategy-card,
.execution-card,
.sample-card,
.week-card {
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.02);
}

.proof-copy,
.guarantee-panel,
.strategy-card,
.execution-card {
  padding: 18px;
}

.proof-copy {
  display: grid;
  gap: 10px;
}

.proof-label,
.card-kicker,
.sample-type,
.week-label,
.panel-label {
  color: #ff7f32;
  font-size: 0.68rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  font-weight: 700;
}

.proof-copy h3,
.guarantee-panel h4,
.strategy-card h4,
.execution-card strong,
.sample-card h4 {
  margin: 0;
  color: #f2e8da;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  letter-spacing: -0.03em;
}

.proof-copy h3 {
  font-size: clamp(1.9rem, 2.6vw, 2.7rem);
  line-height: 0.96;
  max-width: 15ch;
}

.proof-copy p,
.guarantee-panel p,
.sample-card p,
.strategy-card p,
.execution-card p,
.channel-card span,
.objection-item p,
.expansion-item p {
  margin: 0;
  color: #d6cab9;
  line-height: 1.75;
}

.sample-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.sample-card {
  display: grid;
  gap: 12px;
  padding: 18px;
  min-height: 220px;
}

.sample-card h4 {
  font-size: clamp(1.45rem, 2vw, 1.8rem);
  line-height: 1.02;
}

.sample-angle {
  color: #9d907f;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.guarantee-panel {
  display: grid;
  gap: 12px;
  background:
    linear-gradient(180deg, rgba(255, 127, 50, 0.05), transparent 65%),
    rgba(255, 255, 255, 0.02);
}

.guarantee-panel h4 {
  font-size: clamp(1.55rem, 2vw, 2rem);
  line-height: 1.03;
  max-width: 18ch;
}

.guarantee-panel ul,
.focus-card ul {
  margin: 0;
  padding-left: 18px;
  color: #d6cab9;
  line-height: 1.7;
}

.strategy-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.strategy-card {
  display: grid;
  gap: 14px;
}

.focus-card h4,
.channel-card strong,
.outreach-card strong,
.execution-card strong {
  font-size: clamp(1.35rem, 1.9vw, 1.7rem);
  line-height: 1.05;
}

.channel-card ol {
  display: grid;
  gap: 14px;
  margin: 0;
  padding-left: 18px;
}

.channel-card li {
  display: grid;
  gap: 4px;
  color: #f2e8da;
}

.sequence-list,
.objection-list,
.expansion-list {
  display: grid;
  gap: 12px;
}

.sequence-row,
.objection-item,
.expansion-item {
  display: grid;
  gap: 6px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}

.sequence-row:first-child,
.objection-item:first-child,
.expansion-item:first-child {
  padding-top: 0;
  border-top: none;
}

.sequence-row {
  grid-template-columns: auto minmax(0, 1fr);
  gap: 14px;
  align-items: start;
}

.sequence-day {
  display: inline-flex;
  min-width: 4.5rem;
  justify-content: center;
  padding: 6px 10px;
  border: 1px solid rgba(255, 127, 50, 0.24);
  background: rgba(255, 127, 50, 0.08);
  color: #ffb17d;
  font-size: 0.74rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.week-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-top: 4px;
}

.week-card {
  display: grid;
  gap: 10px;
  padding: 16px;
}

.expansion-card {
  background:
    linear-gradient(145deg, rgba(255, 127, 50, 0.04), transparent 35%),
    rgba(255, 255, 255, 0.02);
}

@media (max-width: 1180px) {
  .sample-grid,
  .strategy-grid,
  .week-grid {
    grid-template-columns: 1fr;
  }
}
</style>
