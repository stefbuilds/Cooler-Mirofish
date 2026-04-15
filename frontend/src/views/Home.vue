<template>
  <div class="home-page" id="top">
    <div class="top-rule"></div>

    <NavbarComponent01
      :navigation-data="navigationItems"
      brand-href="#top"
      search-href="#archive"
      :source-href="sourceArchiveHref"
    />

    <main class="site-main">
      <section class="hero-section">
        <div class="hero-copy">
          <h1 class="hero-title">
            Mock juries start at $15,000.
            <span>Deliberate starts at $299.</span>
          </h1>

          <p class="hero-description">
            Plaintiff-side trial lawyers should not have to choose between a
            five-figure focus group and flying blind. Deliberate runs a full
            simulated jury in about ninety minutes so counsel can test
            settlement posture, opening themes, holdouts, and damages framing
            before the real room is seated.
          </p>

          <div class="hero-actions">
            <a class="primary-link" href="#pricing">Review pricing math</a>
            <a class="secondary-link" href="#strategy">See the GTM brief</a>
          </div>

          <div class="hero-ledger" aria-label="Platform summary">
            <article v-for="item in facts" :key="item.value" class="ledger-item">
              <span class="ledger-value">{{ item.value }}</span>
              <span class="ledger-label">{{ item.label }}</span>
            </article>
          </div>
        </div>

        <aside class="intake-column" id="intake">
          <SimulationLaunchEmpty @create="openLaunchWindow('create')" @import="openLaunchWindow('import')" />
        </aside>
      </section>

      <section class="ticker-band" aria-label="Use cases">
        <div class="ticker-track">
          <span v-for="item in tickerItems" :key="item" class="ticker-item">{{ item }}</span>
        </div>
      </section>

      <section class="proof-strip" aria-label="Deliberation proof points">
        <JurorSignalChart />
        <JurorDiscussionOrbit :show-copy="false" compact />
      </section>

      <section class="editorial-section navigator-section">
        <div class="section-column section-column-meta">
          <RollingNumber value="001" aria-label="Section 001" />
          <span class="section-kicker">Case outline</span>
        </div>

        <div class="section-column section-column-main">
          <div class="section-intro">
            <h2>Navigate the matter like a live chamber file.</h2>
          </div>

          <div class="navigator-layout">
            <div class="navigator-copy">
              <p class="lead-copy">
                This outline is keyboard navigable and built to feel like a
                serious internal litigation tool, not a generic marketing
                widget. Use search, arrow keys, and expand-collapse behavior to
                move through the case structure.
              </p>

              <div class="navigator-notes">
                <span>Arrow right expands or enters a branch.</span>
                <span>Arrow left collapses or returns to the parent.</span>
                <span>Up and down move through the visible outline.</span>
              </div>
            </div>

            <InteractiveSidebarTree />
          </div>
        </div>
      </section>

      <section id="about" class="manifesto-section">
        <div class="section-column section-column-meta">
          <RollingNumber value="002" aria-label="Section 002" />
          <span class="section-kicker">Why it exists</span>
        </div>

        <div class="section-column section-column-main">
          <div class="section-intro">
            <h2>Built for litigation teams that need more than a static mock-jury memo.</h2>
          </div>

          <div class="manifesto-grid">
            <p class="lead-copy">
              Deliberate is designed for lawyers preparing to stand up in court,
              not operators collecting generic prediction scores. The platform
              shows where reasonable doubt forms, which jurors hold the line,
              and which arguments actually survive contact with the room.
            </p>

            <div class="manifesto-note">
              <span class="note-label">Bench note</span>
              <p>
                The goal is not spectacle. It is strategic visibility into how
                juror personas process facts, evidence, credibility, and each
                other in motion.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="capabilities" class="editorial-section trial-prep-section">
        <div class="section-column section-column-meta">
          <RollingNumber value="003" aria-label="Section 003" />
          <span class="section-kicker">Trial preparation</span>
        </div>

        <div class="section-column section-column-main">
          <div class="section-intro">
            <h2>Everything counsel needs to test before walking into court.</h2>
            <p class="section-summary">
              A tighter view of what Deliberate surfaces: argument traction,
              holdout behavior, workflow, and the core questions the homepage
              must answer immediately.
            </p>
          </div>

          <div class="capability-list capability-list-compact">
            <article
              v-for="capability in capabilities"
              :key="capability.title"
              class="capability-row"
            >
              <RollingNumber
                class="capability-index"
                :value="capability.number"
                :aria-label="`Capability ${capability.number}`"
                compact
              />
              <div class="capability-body">
                <h3>{{ capability.title }}</h3>
                <p>{{ capability.description }}</p>
              </div>
              <ul class="capability-points">
                <li v-for="point in capability.points" :key="point">{{ point }}</li>
              </ul>
            </article>
          </div>

          <div class="trial-prep-grid">
            <div id="process" class="trial-prep-block">
              <div class="trial-prep-block-head">
                <span class="trial-prep-label">Process</span>
                <h3>How the matter moves from intake to verdict report.</h3>
              </div>

              <div class="timeline-shell timeline-shell-compact">
                <article v-for="step in steps" :key="step.title" class="timeline-row">
                  <RollingNumber
                    class="timeline-number"
                    :value="step.number"
                    :aria-label="`Step ${step.number}`"
                    compact
                  />
                  <div class="timeline-copy">
                    <h4>{{ step.title }}</h4>
                    <p>{{ step.description }}</p>
                  </div>
                </article>
              </div>
            </div>

            <div class="trial-prep-block trial-prep-block-faq">
              <div class="trial-prep-block-head">
                <span class="trial-prep-label">Counsel questions</span>
                <h3>What the homepage should answer in under a minute.</h3>
              </div>

              <div class="faq-copy faq-copy-compact">
                <p>
                  Deliberate should read as a serious trial-preparation
                  instrument from the first screen, not a generic AI shell.
                </p>
              </div>

              <div class="faq-list">
                <article
                  v-for="item in faqs"
                  :key="item.id"
                  class="faq-item"
                  :class="{ open: openFaq === item.id }"
                >
                  <button class="faq-trigger" @click="toggleFaq(item.id)">
                    <span>{{ item.question }}</span>
                    <span class="faq-icon">{{ openFaq === item.id ? 'Close' : 'Open' }}</span>
                  </button>
                  <div v-if="openFaq === item.id" class="faq-answer">
                    {{ item.answer }}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" class="editorial-section pricing-section">
        <div class="section-column section-column-meta">
          <RollingNumber value="004" aria-label="Section 004" />
          <span class="section-kicker">Pricing</span>
        </div>

        <div class="section-column section-column-main">
          <div class="section-intro">
            <h2>Priced against the cost of walking in blind.</h2>
            <p class="section-summary">
              A real mock jury runs $15,000 to $50,000 and takes six weeks to
              schedule. Deliberate runs in ninety minutes at a rate that fits
              inside one hour of counsel's billing.
            </p>
          </div>

          <PricingTiers />
        </div>
      </section>

      <section id="strategy" class="editorial-section strategy-section">
        <div class="section-column section-column-meta">
          <RollingNumber value="005" aria-label="Section 005" />
          <span class="section-kicker">Go-to-market</span>
        </div>

        <div class="section-column section-column-main">
          <div class="section-intro">
            <h2>Position the product for plaintiff-side PI, then sell Chambers as the center.</h2>
            <p class="section-summary">
              The pricing ladder pulls buyers upward, the public reports prove
              output quality, and outbound should focus on solos plus small
              firms already paying for pre-trial intelligence.
            </p>
          </div>

          <GoToMarketStrategy />
        </div>
      </section>

      <section id="archive" class="archive-section">
        <div class="archive-head">
          <span class="section-kicker">Matter archive</span>
          <h2>Return to prior deliberations, case maps, and verdict reports.</h2>
        </div>
        <HistoryDatabase />
      </section>
    </main>

    <SimulationIntakeWindow
      :open="launchWindowOpen"
      :mode="launchWindowMode"
      :files="uploadFiles"
      :is-drag-over="isDragOver"
      :loading="loading"
      :can-submit="canSubmit"
      :model-value="formData.simulationRequirement"
      @close="closeLaunchWindow"
      @select="handleFileSelect"
      @dragover="handleDragOver"
      @dragleave="handleDragLeave"
      @drop="handleDrop"
      @delete="removeFile"
      @retry="retryFile"
      @update:modelValue="formData.simulationRequirement = $event"
      @start="startSimulation"
    />
  </div>
</template>

<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import NavbarComponent01 from '../components/shadcn-studio/blocks/navbar-component-01/navbar-component-01.vue'
import HistoryDatabase from '../components/HistoryDatabase.vue'
import InteractiveSidebarTree from '../components/InteractiveSidebarTree.vue'
import JurorDiscussionOrbit from '../components/JurorDiscussionOrbit.vue'
import JurorSignalChart from '../components/JurorSignalChart.vue'
import GoToMarketStrategy from '../components/GoToMarketStrategy.vue'
import RollingNumber from '../components/RollingNumber.vue'
import PricingTiers from '../components/PricingTiers.vue'
import SimulationIntakeWindow from '../components/SimulationIntakeWindow.vue'
import SimulationLaunchEmpty from '../components/SimulationLaunchEmpty.vue'

const router = useRouter()

const sourceArchiveHref = 'https://github.com/stefbuilds/Cooler-Mirofish'

const navigationItems = [
  { title: 'Home', href: '#top' },
  { title: 'Products', href: '#capabilities' },
  { title: 'About Us', href: '#about' },
  { title: 'Contacts', href: '#archive' },
]

const tickerItems = [
  'Pre-Mediation Pressure Testing',
  'Settlement Demand Anchoring',
  'Voir Dire Preparation',
  'Liability Testing',
  'Damages Framing',
  'Holdout Identification',
  'Theme Pressure Testing',
]

const facts = [
  { value: '$299', label: 'First simulation price point' },
  { value: '~90 min', label: 'Typical turn from upload to jury-room output' },
  { value: 'Refunded', label: 'If the first run changes nothing for trial prep' },
]

const capabilities = [
  {
    number: '01',
    title: 'Settlement leverage',
    description:
      'Use simulated verdict posture and juror language to pressure-test mediation demands before trial prep becomes irreversible.',
    points: [
      'Surface the facts jurors repeat back to one another',
      'Anchor negotiation strategy with simulated room dynamics',
      'Spot where liability or damages framing breaks down',
    ],
  },
  {
    number: '02',
    title: 'Holdout analysis',
    description:
      'Identify the jurors least likely to move, understand why they resist, and see which themes create or reduce friction.',
    points: [
      'Spot the first durable dissenters',
      'See what evidence changes stubborn positions',
      'Understand where doubt hardens',
    ],
  },
  {
    number: '03',
    title: 'Trial-week readiness',
    description:
      'Generate a structured report showing where opening themes land, which jurors stay skeptical, and what to sharpen before voir dire.',
    points: [
      'Review likely verdict direction and room temperature',
      'Map theme strength and failure points',
      'Turn output into bench-ready preparation notes',
    ],
  },
]

const steps = [
  {
    number: '01',
    title: 'Case brief ingestion',
    description:
      'Upload briefs, motions, exhibits, and internal theory memos into a single matter workspace.',
  },
  {
    number: '02',
    title: 'Question framing',
    description:
      'Define the exact issue the jury must resolve, from conviction to liability to damages.',
  },
  {
    number: '03',
    title: 'Juror assembly',
    description:
      'Generate distinct jurors with different backgrounds, experiences, and predispositions.',
  },
  {
    number: '04',
    title: 'Live deliberation',
    description:
      'Watch the room evolve through the Jury Room and Court Record as arguments move or fail.',
  },
  {
    number: '05',
    title: 'Verdict reporting',
    description:
      'Review a bench-ready synthesis of holdouts, argument movement, and likely outcome.',
  },
]

const faqs = [
  {
    id: 'brief',
    question: 'What should I include in the case brief?',
    answer:
      'Upload the same materials you would rely on in a trial strategy meeting: pleadings, witness summaries, timelines, exhibits, motions, and your present framing of the case.',
  },
  {
    id: 'signals',
    question: 'Why is there no free trial?',
    answer:
      'A watered-down simulation teaches buyers the wrong lesson. Deliberate uses public sample reports plus a first-simulation refund so the first interaction still feels like the real product.',
  },
  {
    id: 'difference',
    question: 'What does Deliberate reveal after a run?',
    answer:
      'You can inspect likely verdict direction, argument effectiveness, holdout behavior, vote movement, and the reasoning patterns that caused jurors to shift or stay fixed.',
  },
  {
    id: 'annual',
    question: 'Who should buy Chambers Annual instead of monthly?',
    answer:
      'Firms with a predictable trial calendar and annual tech budgets. It behaves like one purchase order, one onboarding motion, and a pooled bank of simulations for the year.',
  },
]

const formData = ref({ simulationRequirement: '' })
const files = ref([])
const loading = ref(false)
const isDragOver = ref(false)
const openFaq = ref('brief')
const launchWindowOpen = ref(false)
const launchWindowMode = ref('create')
const uploadTimers = new Map()

const uploadFiles = computed(() =>
  files.value.map((entry) => ({
    id: entry.id,
    name: entry.file.name,
    size: entry.file.size,
    type: entry.file.type,
    progress: entry.progress,
    failed: entry.failed,
  }))
)

const canSubmit = computed(
  () => formData.value.simulationRequirement.trim() !== '' && files.value.length > 0
)

const openLaunchWindow = (mode = 'create') => {
  launchWindowMode.value = mode
  launchWindowOpen.value = true
}

const closeLaunchWindow = () => {
  launchWindowOpen.value = false
}

const handleFileSelect = (event) => {
  addFiles(Array.from(event.target.files || []))
}

const handleDragOver = () => {
  if (!loading.value) isDragOver.value = true
}

const handleDragLeave = () => {
  isDragOver.value = false
}

const handleDrop = (e) => {
  isDragOver.value = false
  if (loading.value) return
  addFiles(Array.from(e.dataTransfer.files || []))
}

const createFileId = (file) => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }

  return `${file.name}-${file.lastModified}-${file.size}-${Math.random().toString(36).slice(2)}`
}

const startUploadProgress = (id) => {
  let progress = 0

  const timer = window.setInterval(() => {
    progress = Math.min(progress + Math.ceil(Math.random() * 18), 100)

    const target = files.value.find((entry) => entry.id === id)
    if (!target) {
      window.clearInterval(timer)
      uploadTimers.delete(id)
      return
    }

    target.progress = progress
    target.failed = false

    if (progress >= 100) {
      window.clearInterval(timer)
      uploadTimers.delete(id)
    }
  }, 90)

  uploadTimers.set(id, timer)
}

const addFiles = (newFiles) => {
  const validFiles = newFiles.filter((file) => {
    const ext = file.name.split('.').pop()?.toLowerCase()
    return ['pdf', 'md', 'txt'].includes(ext)
  })

  const entries = validFiles.map((file) => ({
    id: createFileId(file),
    file,
    progress: 0,
    failed: false,
  }))

  files.value.push(...entries)
  entries.forEach((entry) => startUploadProgress(entry.id))
}

const removeFile = (id) => {
  const timer = uploadTimers.get(id)
  if (timer) {
    window.clearInterval(timer)
    uploadTimers.delete(id)
  }

  files.value = files.value.filter((entry) => entry.id !== id)
}

const retryFile = (id) => {
  const target = files.value.find((entry) => entry.id === id)
  if (!target) return

  const timer = uploadTimers.get(id)
  if (timer) {
    window.clearInterval(timer)
    uploadTimers.delete(id)
  }

  target.progress = 0
  target.failed = false
  startUploadProgress(id)
}

const toggleFaq = (id) => {
  openFaq.value = openFaq.value === id ? null : id
}

const startSimulation = () => {
  if (!canSubmit.value || loading.value) return

  import('../store/pendingUpload.js').then(({ setPendingUpload }) => {
    setPendingUpload(
      files.value.map((entry) => entry.file),
      formData.value.simulationRequirement
    )
    closeLaunchWindow()
    router.push({
      name: 'Process',
      params: { projectId: 'new' },
    })
  })
}

onUnmounted(() => {
  uploadTimers.forEach((timer) => window.clearInterval(timer))
  uploadTimers.clear()
})
</script>

<style scoped>
.home-page {
  --page-bg: #0b0a09;
  --page-bg-soft: #13110f;
  --panel-bg: #171411;
  --panel-border: rgba(255, 255, 255, 0.08);
  --text-strong: #f2e8da;
  --text-body: #d6cab9;
  --text-muted: #9d907f;
  --accent: #ff7f32;
  --accent-soft: rgba(255, 127, 50, 0.14);
  --accent-line: rgba(255, 127, 50, 0.38);
  --nav-rail-offset: 0px;
  min-height: 100vh;
  color: var(--text-strong);
  background:
    linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
    radial-gradient(circle at 50% 0%, rgba(255, 127, 50, 0.1), transparent 22%),
    linear-gradient(180deg, #080707 0%, #0b0a09 52%, #0d0b0a 100%);
  background-size: 32px 32px, 32px 32px, auto, auto;
}

#about,
#capabilities,
#process,
#pricing,
#strategy,
#archive {
  scroll-margin-top: 112px;
}

.top-rule {
  height: 2px;
  width: calc(100% - var(--nav-rail-offset));
  margin-left: var(--nav-rail-offset);
  background: linear-gradient(90deg, rgba(255, 127, 50, 0.82), rgba(255, 127, 50, 0.16));
}

.site-header,
.site-main {
  width: min(1400px, calc(100% - 48px));
  margin: 0 auto;
}

.site-header {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 24px;
  padding: 10px 0 6px;
}

.site-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: inherit;
  text-decoration: none;
}

.brand-mark {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  border: 1px solid var(--accent-line);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 1.1rem;
}

.brand-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.brand-name {
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: 1.28rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.brand-tagline {
  color: var(--text-muted);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.site-nav {
  display: flex;
  justify-content: center;
  gap: 22px;
}

.site-nav a,
.header-link {
  color: var(--text-body);
  text-decoration: none;
  font-size: 0.8rem;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  transition: color 160ms ease;
}

.site-nav a:hover,
.header-link:hover {
  color: var(--accent);
}

.site-nav a:focus-visible,
.header-link:focus-visible,
.primary-link:focus-visible,
.secondary-link:focus-visible,
.cta-button:focus-visible,
.faq-trigger:focus-visible {
  outline: 1px solid rgba(255, 127, 50, 0.72);
  outline-offset: 4px;
}

.site-main {
  padding-bottom: 72px;
}

.hero-section {
  display: grid;
  grid-template-columns: minmax(0, 1.14fr) minmax(360px, 470px);
  gap: clamp(2rem, 4vw, 4.5rem);
  align-items: start;
  padding: 0 0 clamp(1.3rem, 3vw, 2.2rem);
}

.hero-copy {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  padding-top: 0;
}

.panel-label,
.panel-chip,
.section-kicker,
.file-ext,
.note-label,
.question-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  min-height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--panel-border);
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-body);
  font-size: 0.71rem;
  font-weight: 600;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.hero-title,
.panel-title,
.section-intro h2,
.capability-body h3,
.timeline-copy h3,
.archive-head h2 {
  margin: 0;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-kerning: normal;
}

.hero-title {
  max-width: 12ch;
  font-size: clamp(4.2rem, 8.5vw, 8.25rem);
  line-height: 0.89;
  letter-spacing: -0.055em;
  text-wrap: balance;
  margin-top: -8px;
}

.hero-title span {
  display: block;
  color: #f8b37f;
  font-style: italic;
  font-weight: 400;
}

.hero-description,
.lead-copy,
.section-summary,
.timeline-copy p,
.capability-body p,
.faq-copy p,
.faq-answer,
.manifesto-note p,
.footnote-value,
.drop-empty span {
  margin: 0;
  max-width: 62ch;
  color: var(--text-body);
  font-size: 1.02rem;
  line-height: 1.85;
}

.hero-description {
  max-width: 58ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  padding-top: 2px;
}

.primary-link,
.secondary-link,
.cta-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 54px;
  padding: 0 20px;
  border-radius: 999px;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.76rem;
  font-weight: 700;
  transition:
    transform 160ms ease,
    background 160ms ease,
    border-color 160ms ease,
    color 160ms ease;
}

.primary-link,
.cta-button {
  border: 1px solid rgba(255, 127, 50, 0.72);
  background: var(--accent);
  color: #21120a;
}

.primary-link:hover,
.cta-button:hover:not(:disabled) {
  transform: translateY(-1px);
  background: #ff9153;
}

.secondary-link {
  border: 1px solid var(--panel-border);
  color: var(--text-strong);
  background: rgba(255, 255, 255, 0.02);
}

.secondary-link:hover {
  transform: translateY(-1px);
  border-color: var(--accent-line);
  color: var(--accent);
}

.hero-ledger {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-top: 2px;
  padding-top: 16px;
  border-top: 1px solid var(--panel-border);
}

.ledger-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ledger-value {
  color: var(--text-strong);
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: clamp(1.35rem, 2vw, 1.8rem);
}

.ledger-label {
  color: var(--text-muted);
  font-size: 0.92rem;
  line-height: 1.7;
}

.intake-column {
  position: sticky;
  top: 28px;
}

.intake-panel {
  position: relative;
  padding: 24px;
  border-radius: 32px;
  border: 1px solid var(--panel-border);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.02)),
    rgba(23, 20, 17, 0.92);
  box-shadow: 0 26px 60px rgba(0, 0, 0, 0.34);
  overflow: hidden;
}

.intake-panel::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 1px;
  background: linear-gradient(90deg, rgba(255, 127, 50, 0.85), transparent 45%);
}

.panel-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.panel-title {
  font-size: clamp(2rem, 4vw, 2.4rem);
  line-height: 0.98;
}

.panel-chip {
  color: var(--accent);
  background: rgba(255, 127, 50, 0.08);
  border-color: rgba(255, 127, 50, 0.2);
}

.panel-divider,
.archive-section {
  border-top: 1px solid var(--panel-border);
}

.panel-divider {
  margin: 18px 0;
}

.panel-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  color: var(--text-body);
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.section-meta {
  color: var(--text-muted);
}

.drop-zone {
  display: flex;
  flex-direction: column;
  gap: 0;
  border-radius: 20px;
  border: 1px solid var(--panel-border);
  background: rgba(8, 8, 8, 0.94);
  overflow: hidden;
}

.drop-zone {
  min-height: 235px;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    background 160ms ease,
    transform 160ms ease;
}

.drop-zone:hover,
.drop-zone.dragging {
  border-color: var(--accent-line);
  background: rgba(10, 10, 10, 0.96);
  transform: translateY(-1px);
}

.drop-zone.filled {
  justify-content: flex-start;
}

.terminal-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 46px;
  padding: 0 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.035);
}

.terminal-dots {
  display: inline-flex;
  gap: 8px;
}

.terminal-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
}

.terminal-dot-red {
  background: #ef4444;
}

.terminal-dot-yellow {
  background: #eab308;
}

.terminal-dot-green {
  background: #22c55e;
}

.terminal-title,
.terminal-prompt,
.terminal-muted,
.file-name,
.file-remove,
.question-input {
  font-family:
    'SFMono-Regular',
    'Consolas',
    'Liberation Mono',
    'Menlo',
    monospace;
}

.terminal-title {
  color: var(--text-body);
  font-size: 0.78rem;
  letter-spacing: 0.04em;
}

.terminal-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 18px 20px;
}

.terminal-prompt {
  margin: 0;
  color: #75f59f;
  font-size: 0.88rem;
}

.terminal-muted {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.78rem;
  letter-spacing: 0.04em;
}

.drop-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  justify-content: center;
  min-height: 188px;
  text-align: left;
  align-items: flex-start;
}

.drop-empty strong {
  color: var(--text-strong);
  font-size: 1rem;
  font-weight: 600;
}

.drop-icon {
  display: none;
}

.file-list {
  width: 100%;
  list-style: none;
  margin: 0;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.file-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 10px;
  align-items: center;
  padding: 12px 14px;
  border-radius: 18px;
  border: 1px solid var(--panel-border);
  background: rgba(255, 255, 255, 0.025);
}

.file-ext {
  background: rgba(255, 127, 50, 0.08);
  color: var(--accent);
  border-color: rgba(255, 127, 50, 0.18);
}

.file-name {
  min-width: 0;
  color: var(--text-body);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-remove {
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.file-remove:hover {
  color: var(--accent);
}

.question-stack {
  display: grid;
  gap: 10px;
}

.question-prompt {
  font-size: 0.82rem;
}

.cta-button {
  width: 100%;
  justify-content: space-between;
  margin-top: 18px;
}

.cta-button:disabled {
  opacity: 0.44;
  transform: none;
  cursor: not-allowed;
}

.panel-footnotes {
  display: grid;
  gap: 10px;
  margin-top: 16px;
}

.footnote {
  display: grid;
  gap: 6px;
  padding: 12px 14px;
  border-radius: 20px;
  border: 1px solid var(--panel-border);
  background: rgba(255, 255, 255, 0.025);
}

.footnote-label {
  color: var(--text-muted);
  font-size: 0.69rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.ticker-band {
  overflow: hidden;
  margin: clamp(1.1rem, 3vw, 1.8rem) 0;
  padding: 12px 0;
  border-top: 1px solid var(--panel-border);
  border-bottom: 1px solid var(--panel-border);
  background: rgba(255, 255, 255, 0.02);
}

.proof-strip {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
  align-items: stretch;
  margin: 0 0 clamp(1.4rem, 3vw, 2rem);
}

.ticker-track {
  display: flex;
  gap: 18px;
  min-width: max-content;
}

.ticker-item {
  color: var(--text-body);
  font-size: 0.77rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.ticker-item::after {
  content: "/";
  margin-left: 18px;
  color: var(--accent);
}

.manifesto-section,
.editorial-section {
  display: grid;
  grid-template-columns: 10rem minmax(0, 1fr);
  gap: clamp(1rem, 3vw, 2.2rem);
  padding: clamp(1.5rem, 3vw, 2.3rem) 0;
  border-top: 1px solid var(--panel-border);
}

.navigator-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
  gap: clamp(1.25rem, 3vw, 2.25rem);
  align-items: start;
}

.navigator-copy {
  display: grid;
  gap: 18px;
}

.navigator-notes {
  display: grid;
  gap: 10px;
}

.navigator-notes span {
  color: var(--text-muted);
  font-size: 0.92rem;
  line-height: 1.7;
}

.section-column-meta {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
}

.section-index {
  color: var(--accent);
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: clamp(2rem, 3vw, 2.8rem);
  line-height: 1;
}

.section-column-main {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.section-intro {
  display: grid;
  gap: 8px;
}

.section-intro h2,
.archive-head h2 {
  max-width: 14ch;
  font-size: clamp(2.3rem, 4vw, 4.1rem);
  line-height: 0.96;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.manifesto-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(270px, 0.75fr);
  gap: clamp(1.25rem, 3vw, 2rem);
  align-items: start;
}

.lead-copy {
  max-width: 54ch;
}

.manifesto-note {
  display: grid;
  gap: 12px;
  padding: 24px;
  border-radius: 28px;
  border: 1px solid var(--panel-border);
  background: rgba(255, 255, 255, 0.025);
}

.note-label {
  color: var(--accent);
  background: rgba(255, 127, 50, 0.08);
  border-color: rgba(255, 127, 50, 0.18);
}

.capability-list {
  display: flex;
  flex-direction: column;
}

.trial-prep-section .section-column-main {
  gap: 16px;
}

.capability-list-compact .capability-row {
  grid-template-columns: 4.4rem minmax(0, 1.05fr) minmax(220px, 0.8fr);
  gap: 14px;
  padding: 14px 0;
}

.capability-row {
  display: grid;
  grid-template-columns: 5rem minmax(0, 1fr) minmax(240px, 0.82fr);
  gap: 18px;
  padding: 18px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.capability-row:first-child {
  border-top: none;
  padding-top: 0;
}

.capability-index,
.timeline-number {
  color: var(--accent);
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: 1.8rem;
  line-height: 1;
}

.capability-body {
  display: grid;
  gap: 8px;
}

.capability-body h3,
.timeline-copy h3 {
  font-size: clamp(1.5rem, 2vw, 1.95rem);
  line-height: 1.02;
  letter-spacing: -0.03em;
}

.capability-points {
  margin: 0;
  padding-left: 18px;
  color: var(--text-body);
  line-height: 1.65;
}

.section-summary {
  max-width: 48ch;
}

.trial-prep-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 16px;
  align-items: start;
}

.trial-prep-block {
  display: grid;
  gap: 14px;
  padding: 18px 18px 16px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.02);
}

.trial-prep-block-head {
  display: grid;
  gap: 8px;
}

.trial-prep-label {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  min-height: 28px;
  padding: 0 11px;
  border: 1px solid rgba(255, 127, 50, 0.18);
  background: rgba(255, 127, 50, 0.08);
  color: var(--accent);
  font-size: 0.69rem;
  font-weight: 600;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.trial-prep-block-head h3,
.timeline-copy h4 {
  margin: 0;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  color: var(--text-strong);
}

.trial-prep-block-head h3 {
  font-size: clamp(1.5rem, 2.2vw, 2rem);
  line-height: 1.02;
  letter-spacing: -0.03em;
  max-width: 18ch;
}

.timeline-shell {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.timeline-shell-compact {
  gap: 0;
}

.timeline-row {
  display: grid;
  grid-template-columns: 5rem minmax(0, 1fr);
  gap: 16px;
  padding: 16px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.timeline-shell-compact .timeline-row {
  grid-template-columns: 4.2rem minmax(0, 1fr);
  gap: 12px;
  padding: 12px 0;
}

.timeline-copy {
  display: grid;
  gap: 8px;
}

.faq-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.faq-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.faq-trigger {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  border: none;
  background: transparent;
  color: var(--text-strong);
  text-align: left;
  cursor: pointer;
  font-size: 1rem;
}

.faq-icon {
  color: var(--accent);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.faq-answer {
  padding: 0 0 14px;
}

.faq-copy-compact p {
  max-width: 46ch;
  font-size: 0.95rem;
  line-height: 1.7;
}

.archive-section {
  margin-top: clamp(1.5rem, 3vw, 2.2rem);
  padding-top: clamp(1.5rem, 3vw, 2.2rem);
}

.archive-head {
  display: grid;
  gap: 12px;
  margin-bottom: 24px;
}

@media (max-width: 1180px) {
  .site-header,
  .hero-section,
  .manifesto-section,
  .editorial-section,
  .manifesto-grid,
  .trial-prep-grid,
  .capability-row,
  .navigator-layout {
    grid-template-columns: 1fr;
  }

  .site-header {
    justify-items: start;
  }

  .site-nav {
    flex-wrap: wrap;
    justify-content: flex-start;
  }

  .hero-ledger {
    grid-template-columns: 1fr;
  }

  .proof-strip {
    grid-template-columns: 1fr;
  }

  .intake-column {
    position: static;
  }

  .capability-list-compact .capability-row,
  .capability-row,
  .timeline-row {
    gap: 12px;
  }
}

@media (min-width: 1100px) {
  .home-page {
    --nav-rail-offset: 304px;
    padding-left: var(--nav-rail-offset);
  }

  .site-main {
    width: min(1320px, calc(100% - 64px));
  }
}

@media (max-width: 760px) {
  .site-header,
  .site-main {
    width: min(100%, calc(100% - 28px));
  }

  .hero-title,
  .section-intro h2,
  .archive-head h2 {
    max-width: none;
  }

  .hero-actions {
    flex-direction: column;
  }

  .primary-link,
  .secondary-link,
  .cta-button {
    width: 100%;
  }

  .panel-head,
  .section-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .ticker-band {
    padding: 12px 0;
  }
}
</style>
