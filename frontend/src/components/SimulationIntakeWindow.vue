<template>
  <Teleport to="body">
    <Transition name="simulation-window-fade">
      <div v-if="open" class="simulation-window">
        <button
          type="button"
          class="simulation-window__backdrop"
          aria-label="Close intake window"
          @click="$emit('close')"
        ></button>

        <div
          ref="dialog"
          class="simulation-window__dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="simulation-window-title"
          tabindex="-1"
        >
          <header class="simulation-window__header">
            <div class="simulation-window__heading">
              <span class="simulation-window__eyebrow">
                {{ mode === 'import' ? 'Import brief' : 'New simulation' }}
              </span>
              <h2 id="simulation-window-title">
                {{
                  mode === 'import'
                    ? 'Bring a case brief into the room.'
                    : 'Open a focused intake window.'
                }}
              </h2>
              <p>
                Upload the matter materials, frame the exact question you want
                the jury to resolve, and move directly into the live process
                when the intake is ready.
              </p>
            </div>

            <button
              type="button"
              class="simulation-window__close"
              aria-label="Close intake window"
              @click="$emit('close')"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </header>

          <div class="simulation-window__body">
            <section class="simulation-window__section">
              <div class="simulation-window__section-head">
                <span>Case brief</span>
                <span class="simulation-window__meta">PDF / MD / TXT</span>
              </div>

              <FileUploadProgressBar
                :files="files"
                :is-drag-over="isDragOver"
                :is-disabled="loading"
                @select="$emit('select', $event)"
                @dragover="$emit('dragover')"
                @dragleave="$emit('dragleave')"
                @drop="$emit('drop', $event)"
                @delete="$emit('delete', $event)"
                @retry="$emit('retry', $event)"
              />
            </section>

            <section class="simulation-window__section">
              <div class="simulation-window__section-head">
                <span>Deliberation question</span>
                <span class="simulation-window__meta">Chat prompt</span>
              </div>

              <div class="simulation-window__chat">
                <div class="simulation-window__chat-line">
                  <span class="simulation-window__chat-role">System</span>
                  <p>Tell Deliberate what the room must decide.</p>
                </div>

                <TextArea
                  :model-value="modelValue"
                  label="Question framing"
                  hint="Frame the exact issue you want the jury room to resolve, including the factual pressure point you need to test."
                  placeholder="Example: Will the jury convict on Count I given the timeline conflict and the alibi testimony?"
                  :rows="6"
                  is-required
                  :disabled="loading"
                  @update:modelValue="$emit('update:modelValue', $event)"
                />
              </div>
            </section>
          </div>

          <footer class="simulation-window__footer">
            <div class="simulation-window__footnote">
              <span class="simulation-window__eyebrow">Outputs</span>
              <p>Bench view, jury room, court record, verdict report.</p>
            </div>

            <div class="simulation-window__actions">
              <button
                type="button"
                class="simulation-window__button simulation-window__button--ghost"
                @click="$emit('close')"
              >
                Cancel
              </button>
              <button
                type="button"
                class="simulation-window__button simulation-window__button--primary"
                :disabled="!canSubmit || loading"
                @click="$emit('start')"
              >
                <span>{{
                  loading ? 'Court is coming to order...' : 'Commence deliberation'
                }}</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { nextTick, onUnmounted, ref, watch } from 'vue'
import FileUploadProgressBar from './application/file-upload/FileUploadProgressBar.vue'
import TextArea from './base/textarea/TextArea.vue'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  mode: {
    type: String,
    default: 'create',
  },
  files: {
    type: Array,
    default: () => [],
  },
  isDragOver: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  canSubmit: {
    type: Boolean,
    default: false,
  },
  modelValue: {
    type: String,
    default: '',
  },
})

const emit = defineEmits([
  'close',
  'select',
  'dragover',
  'dragleave',
  'drop',
  'delete',
  'retry',
  'update:modelValue',
  'start',
])

const dialog = ref(null)

const handleEscape = (event) => {
  if (event.key === 'Escape') {
    emit('close')
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      await nextTick()
      dialog.value?.focus()
      return
    }

    document.removeEventListener('keydown', handleEscape)
  }
)

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape)
})
</script>

<style scoped>
.simulation-window {
  position: fixed;
  inset: 0;
  z-index: 70;
  display: grid;
  place-items: center;
  padding: 24px;
}

.simulation-window__backdrop {
  position: absolute;
  inset: 0;
  border: none;
  background: rgba(7, 7, 7, 0.76);
  backdrop-filter: blur(8px);
}

.simulation-window__dialog {
  position: relative;
  z-index: 1;
  width: min(960px, 100%);
  max-height: calc(100vh - 48px);
  display: grid;
  gap: 22px;
  padding: 28px;
  overflow: auto;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.035), rgba(255, 255, 255, 0.02)),
    rgba(11, 10, 9, 0.97);
  box-shadow: 0 28px 72px rgba(0, 0, 0, 0.42);
  outline: none;
}

.simulation-window__header,
.simulation-window__footer {
  display: flex;
  justify-content: space-between;
  gap: 18px;
}

.simulation-window__heading {
  display: grid;
  gap: 10px;
}

.simulation-window__eyebrow,
.simulation-window__section-head,
.simulation-window__chat-role {
  color: var(--text-muted);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.simulation-window__heading h2 {
  margin: 0;
  color: var(--text-strong);
  font-family: 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif;
  font-size: clamp(2rem, 4vw, 2.8rem);
  line-height: 0.98;
}

.simulation-window__heading p,
.simulation-window__footnote p,
.simulation-window__chat-line p {
  margin: 0;
  color: var(--text-body);
  font-size: 0.98rem;
  line-height: 1.75;
}

.simulation-window__close {
  width: 44px;
  height: 44px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-strong);
  font-size: 1.4rem;
  line-height: 1;
}

.simulation-window__close:hover {
  border-color: var(--accent-line);
  color: var(--accent);
}

.simulation-window__body {
  display: grid;
  gap: 18px;
}

.simulation-window__section {
  display: grid;
  gap: 14px;
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.02);
}

.simulation-window__section-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.simulation-window__meta {
  color: var(--text-muted);
}

.simulation-window__chat {
  display: grid;
  gap: 16px;
}

.simulation-window__chat-line {
  display: grid;
  gap: 8px;
  padding: 14px 16px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.015);
}

.simulation-window__footnote {
  display: grid;
  gap: 8px;
  max-width: 24rem;
}

.simulation-window__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
}

.simulation-window__button {
  min-height: 52px;
  padding: 0 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.simulation-window__button--ghost {
  background: rgba(255, 255, 255, 0.02);
  color: var(--text-strong);
}

.simulation-window__button--ghost:hover {
  border-color: var(--accent-line);
  color: var(--accent);
}

.simulation-window__button--primary {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: var(--accent);
  border-color: rgba(255, 127, 50, 0.72);
  color: #21120a;
}

.simulation-window__button--primary:hover:not(:disabled) {
  background: #ff9153;
}

.simulation-window__button--primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.simulation-window__close:focus-visible,
.simulation-window__button:focus-visible {
  outline: 1px solid rgba(255, 127, 50, 0.72);
  outline-offset: 4px;
}

.simulation-window-fade-enter-active,
.simulation-window-fade-leave-active {
  transition: opacity 180ms ease;
}

.simulation-window-fade-enter-from,
.simulation-window-fade-leave-to {
  opacity: 0;
}

@media (max-width: 760px) {
  .simulation-window {
    padding: 16px;
  }

  .simulation-window__dialog {
    padding: 20px;
  }

  .simulation-window__header,
  .simulation-window__footer,
  .simulation-window__actions {
    flex-direction: column;
    align-items: stretch;
  }

  .simulation-window__section-head {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
