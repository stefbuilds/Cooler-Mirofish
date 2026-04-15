<template>
  <div class="file-upload-root">
    <div
      class="file-upload-drop-zone"
      :class="{
        dragging: isDragOver,
        disabled: isDisabled,
      }"
      @dragover.prevent="$emit('dragover')"
      @dragleave.prevent="$emit('dragleave')"
      @drop.prevent="$emit('drop', $event)"
      @click="handleSurfaceClick"
    >
      <div class="file-upload-window">
        <div class="file-upload-lights" aria-hidden="true">
          <span class="file-upload-light file-upload-light-red"></span>
          <span class="file-upload-light file-upload-light-yellow"></span>
          <span class="file-upload-light file-upload-light-green"></span>
        </div>
        <p class="file-upload-shell-label">file-upload</p>
      </div>

      <input
        ref="fileInput"
        class="file-upload-native-input"
        type="file"
        multiple
        accept=".pdf,.md,.txt"
        :disabled="isDisabled"
        @change="handleInputChange"
      />

      <div class="file-upload-content">
        <p class="file-upload-command">$ add case materials</p>
        <strong class="file-upload-title">Drop your case brief and supporting documents.</strong>
        <p class="file-upload-copy">
          Upload pleadings, exhibits, witness summaries, timelines, and internal
          framing memos into a single intake package.
        </p>
        <p class="file-upload-meta">Accepted formats: PDF, MD, TXT</p>
      </div>
    </div>

    <ul v-if="files.length" class="file-upload-list">
      <li
        v-for="file in files"
        :key="file.id"
        class="file-upload-item"
        :class="{ failed: file.failed, complete: file.progress >= 100 }"
      >
        <div class="file-upload-item-head">
          <div class="file-upload-file">
            <span class="file-upload-type">{{ getFileType(file.name, file.type) }}</span>
            <div class="file-upload-copy-block">
              <p class="file-upload-name">{{ file.name }}</p>
              <p class="file-upload-meta-line">
                <span>{{ getReadableFileSize(file.size) }}</span>
                <span v-if="file.failed">Upload failed</span>
                <span v-else-if="file.progress >= 100">Filed to intake</span>
                <span v-else>Uploading to intake</span>
              </p>
            </div>
          </div>

          <div class="file-upload-actions">
            <button
              v-if="file.failed"
              type="button"
              class="file-upload-action"
              @click.stop="$emit('retry', file.id)"
            >
              Retry
            </button>
            <button
              type="button"
              class="file-upload-action"
              @click.stop="$emit('delete', file.id)"
            >
              Delete
            </button>
          </div>
        </div>

        <div class="file-upload-progress-row">
          <div class="file-upload-progress-track">
            <span class="file-upload-progress-fill" :style="{ width: `${file.progress}%` }"></span>
          </div>
          <span class="file-upload-progress-value">{{ file.progress }}%</span>
        </div>
      </li>
    </ul>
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

const emit = defineEmits(['select', 'dragover', 'dragleave', 'drop', 'delete', 'retry'])

const fileInput = ref(null)

const handleSurfaceClick = () => {
  if (!fileInput.value?.disabled) fileInput.value?.click()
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

const getFileType = (name, type) => {
  if (type) {
    const normalized = type.split('/').pop()
    if (normalized) return normalized.toUpperCase()
  }

  return name.split('.').pop()?.toUpperCase() || 'FILE'
}
</script>

<style scoped>
.file-upload-root {
  display: grid;
  gap: 14px;
}

.file-upload-drop-zone {
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(9, 9, 9, 0.97);
  cursor: pointer;
  transition:
    border-color 160ms ease,
    background 160ms ease,
    transform 160ms ease;
}

.file-upload-drop-zone:hover,
.file-upload-drop-zone.dragging {
  border-color: rgba(255, 127, 50, 0.35);
  background: rgba(12, 12, 12, 0.98);
  transform: translateY(-1px);
}

.file-upload-drop-zone.disabled {
  cursor: not-allowed;
  opacity: 0.68;
}

.file-upload-drop-zone:focus-within {
  border-color: rgba(255, 127, 50, 0.42);
  box-shadow: 0 0 0 1px rgba(255, 127, 50, 0.12);
}

.file-upload-window {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 44px;
  padding: 0 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.035);
}

.file-upload-lights {
  display: inline-flex;
  gap: 8px;
}

.file-upload-light {
  width: 10px;
  height: 10px;
  border-radius: 999px;
}

.file-upload-light-red {
  background: #ef4444;
}

.file-upload-light-yellow {
  background: #eab308;
}

.file-upload-light-green {
  background: #22c55e;
}

.file-upload-shell-label,
.file-upload-command,
.file-upload-meta,
.file-upload-name,
.file-upload-meta-line,
.file-upload-progress-value,
.file-upload-action {
  font-family:
    'SFMono-Regular',
    'Consolas',
    'Liberation Mono',
    'Menlo',
    monospace;
}

.file-upload-shell-label {
  margin: 0;
  color: rgba(232, 230, 225, 0.74);
  font-size: 0.76rem;
  letter-spacing: 0.04em;
}

.file-upload-native-input {
  display: none;
}

.file-upload-content {
  display: grid;
  gap: 10px;
  padding: 18px;
}

.file-upload-command {
  margin: 0;
  color: #75f59f;
  font-size: 0.82rem;
}

.file-upload-title {
  color: #f2e8da;
  font-size: 1.02rem;
  font-weight: 600;
}

.file-upload-copy {
  margin: 0;
  color: rgba(214, 202, 185, 0.88);
  font-size: 0.94rem;
  line-height: 1.7;
}

.file-upload-meta {
  margin: 0;
  color: rgba(157, 144, 127, 0.92);
  font-size: 0.74rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.file-upload-list {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.file-upload-item {
  display: grid;
  gap: 12px;
  padding: 14px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.025);
}

.file-upload-item.complete {
  border-color: rgba(255, 127, 50, 0.18);
}

.file-upload-item.failed {
  border-color: rgba(139, 32, 32, 0.48);
}

.file-upload-item-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.file-upload-file {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 12px;
  align-items: start;
  min-width: 0;
}

.file-upload-type {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 54px;
  min-height: 30px;
  padding: 0 10px;
  border: 1px solid rgba(255, 127, 50, 0.18);
  background: rgba(255, 127, 50, 0.08);
  color: #ff7f32;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.file-upload-copy-block {
  display: grid;
  gap: 6px;
  min-width: 0;
}

.file-upload-name {
  margin: 0;
  color: #f2e8da;
  font-size: 0.8rem;
  line-height: 1.5;
  word-break: break-word;
}

.file-upload-meta-line {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin: 0;
  color: rgba(157, 144, 127, 0.92);
  font-size: 0.7rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.file-upload-actions {
  display: inline-flex;
  gap: 10px;
}

.file-upload-action {
  border: none;
  background: transparent;
  color: rgba(157, 144, 127, 0.92);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.file-upload-action:hover {
  color: #ff7f32;
}

.file-upload-action:focus-visible {
  outline: 1px solid rgba(255, 127, 50, 0.72);
  outline-offset: 3px;
}

.file-upload-progress-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
}

.file-upload-progress-track {
  position: relative;
  height: 6px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.08);
}

.file-upload-progress-fill {
  position: absolute;
  inset: 0 auto 0 0;
  background: linear-gradient(90deg, rgba(255, 127, 50, 0.52), #ff7f32);
}

.file-upload-progress-value {
  color: rgba(232, 230, 225, 0.82);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
}

@media (prefers-reduced-motion: reduce) {
  .file-upload-drop-zone {
    transition: none;
  }
}

@media (max-width: 760px) {
  .file-upload-item-head {
    flex-direction: column;
  }

  .file-upload-progress-row {
    grid-template-columns: 1fr;
  }
}
</style>
