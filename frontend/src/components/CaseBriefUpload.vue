<template>
  <div
    class="upload-shell"
    :class="{
      dragging: isDragOver,
      filled: files.length > 0,
      disabled: isDisabled,
    }"
    @dragover.prevent="$emit('dragover')"
    @dragleave.prevent="$emit('dragleave')"
    @drop.prevent="$emit('drop', $event)"
    @click="handleSurfaceClick"
  >
    <div class="upload-topbar">
      <div class="upload-lights" aria-hidden="true">
        <span class="upload-light upload-light-red"></span>
        <span class="upload-light upload-light-yellow"></span>
        <span class="upload-light upload-light-green"></span>
      </div>
      <p class="upload-topbar-label">case-brief.intake</p>
    </div>

    <input
      ref="fileInput"
      class="upload-native-input"
      type="file"
      multiple
      accept=".pdf,.md,.txt"
      :disabled="isDisabled"
      @change="handleInputChange"
    />

    <div class="upload-body">
      <template v-if="files.length === 0">
        <p class="upload-command">$ stage case brief materials</p>
        <strong class="upload-heading">Drop the matter record here.</strong>
        <p class="upload-copy">
          Pleadings, witness summaries, exhibits, and strategy notes all move
          into the same intake lane.
        </p>

        <div class="upload-meta">
          <span>accepted: PDF / MD / TXT</span>
          <span>multiple files supported</span>
        </div>

        <button
          class="upload-trigger"
          type="button"
          :disabled="isDisabled"
          @click.stop="triggerInput"
        >
          Select documents
        </button>
      </template>

      <template v-else>
        <div class="upload-summary">
          <p class="upload-command">$ reviewing intake package</p>
          <span>{{ files.length }} file{{ files.length === 1 ? '' : 's' }} in record</span>
        </div>

        <ul class="upload-list">
          <li
            v-for="file in files"
            :key="file.id"
            class="upload-item"
            :class="{ complete: file.progress >= 100 }"
          >
            <div class="upload-item-head">
              <div class="upload-file">
                <span class="upload-file-type">{{ getFileType(file.name) }}</span>
                <div class="upload-file-copy">
                  <p class="upload-file-name">{{ file.name }}</p>
                  <p class="upload-file-meta">
                    <span>{{ getReadableFileSize(file.size) }}</span>
                    <span>{{ file.progress >= 100 ? 'Filed' : 'Uploading' }}</span>
                  </p>
                </div>
              </div>

              <button
                class="upload-remove"
                type="button"
                @click.stop="$emit('remove', file.id)"
              >
                Remove
              </button>
            </div>

            <div class="upload-progress">
              <div class="upload-progress-track">
                <span class="upload-progress-fill" :style="{ width: `${file.progress}%` }"></span>
              </div>
              <span class="upload-progress-value">{{ file.progress }}%</span>
            </div>
          </li>
        </ul>

        <button
          class="upload-trigger upload-trigger-secondary"
          type="button"
          :disabled="isDisabled"
          @click.stop="triggerInput"
        >
          Add more documents
        </button>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  files: {
    type: Array,
    default: () => [],
  },
  isDragOver: {
    type: Boolean,
    default: false,
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['select', 'dragover', 'dragleave', 'drop', 'remove'])

const fileInput = ref(null)

const triggerInput = () => {
  fileInput.value?.click()
}

const handleSurfaceClick = () => {
  triggerInput()
}

const handleInputChange = (event) => {
  emit('select', event)
  event.target.value = ''
}

const getReadableFileSize = (size) => {
  if (!Number.isFinite(size)) return '0 B'
  if (size < 1024) return `${size} B`
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
  return `${(size / (1024 * 1024)).toFixed(1)} MB`
}

const getFileType = (name) => {
  return name.split('.').pop()?.toUpperCase() || 'FILE'
}
</script>

<style scoped>
.upload-shell {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 280px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(6, 6, 6, 0.97);
  transition:
    border-color 160ms ease,
    transform 160ms ease,
    background 160ms ease;
  cursor: pointer;
}

.upload-shell:hover,
.upload-shell.dragging {
  border-color: rgba(255, 127, 50, 0.45);
  background: rgba(10, 10, 10, 0.98);
  transform: translateY(-1px);
}

.upload-shell.disabled {
  cursor: not-allowed;
  opacity: 0.72;
}

.upload-shell.filled {
  min-height: 0;
}

.upload-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 46px;
  padding: 0 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
}

.upload-lights {
  display: inline-flex;
  gap: 8px;
}

.upload-light {
  width: 10px;
  height: 10px;
  border-radius: 999px;
}

.upload-light-red {
  background: #ef4444;
}

.upload-light-yellow {
  background: #eab308;
}

.upload-light-green {
  background: #22c55e;
}

.upload-topbar-label,
.upload-command,
.upload-trigger,
.upload-file-name,
.upload-file-meta,
.upload-progress-value,
.upload-remove {
  font-family:
    'SFMono-Regular',
    'Consolas',
    'Liberation Mono',
    'Menlo',
    monospace;
}

.upload-topbar-label {
  margin: 0;
  color: rgba(232, 230, 225, 0.74);
  font-size: 0.78rem;
  letter-spacing: 0.04em;
}

.upload-native-input {
  display: none;
}

.upload-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 18px;
  padding: 20px 18px 18px;
}

.upload-command {
  margin: 0;
  color: #75f59f;
  font-size: 0.82rem;
}

.upload-heading {
  color: #f2e8da;
  font-size: 1.06rem;
  font-weight: 600;
}

.upload-copy {
  margin: 0;
  max-width: 38ch;
  color: rgba(214, 202, 185, 0.88);
  font-size: 0.94rem;
  line-height: 1.75;
}

.upload-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  color: rgba(157, 144, 127, 0.92);
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.upload-trigger {
  width: fit-content;
  min-height: 42px;
  padding: 0 16px;
  border: 1px solid rgba(255, 127, 50, 0.28);
  background: rgba(255, 127, 50, 0.08);
  color: #f2e8da;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.upload-trigger:hover {
  border-color: rgba(255, 127, 50, 0.48);
  background: rgba(255, 127, 50, 0.13);
}

.upload-trigger-secondary {
  margin-top: 4px;
}

.upload-summary {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.upload-summary span {
  color: rgba(214, 202, 185, 0.82);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.upload-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.upload-item {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.025);
}

.upload-item.complete {
  border-color: rgba(255, 127, 50, 0.18);
}

.upload-item-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.upload-file {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 12px;
  align-items: start;
  min-width: 0;
}

.upload-file-type {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 54px;
  min-height: 30px;
  padding: 0 10px;
  border: 1px solid rgba(255, 127, 50, 0.18);
  background: rgba(255, 127, 50, 0.08);
  color: #ff7f32;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.upload-file-copy {
  display: grid;
  gap: 6px;
  min-width: 0;
}

.upload-file-name {
  margin: 0;
  color: #f2e8da;
  font-size: 0.82rem;
  line-height: 1.5;
  word-break: break-word;
}

.upload-file-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin: 0;
  color: rgba(157, 144, 127, 0.92);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.upload-remove {
  border: none;
  background: transparent;
  color: rgba(157, 144, 127, 0.92);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.upload-remove:hover {
  color: #ff7f32;
}

.upload-progress {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
}

.upload-progress-track {
  position: relative;
  height: 6px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.08);
}

.upload-progress-fill {
  position: absolute;
  inset: 0 auto 0 0;
  background: linear-gradient(90deg, rgba(255, 127, 50, 0.52), #ff7f32);
}

.upload-progress-value {
  color: rgba(232, 230, 225, 0.82);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
}

@media (max-width: 760px) {
  .upload-item-head {
    flex-direction: column;
  }

  .upload-progress {
    grid-template-columns: 1fr;
  }
}
</style>
