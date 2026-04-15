<template>
  <label class="textarea-field" :class="{ disabled: disabled }">
    <div class="textarea-head">
      <span class="textarea-label">
        {{ label }}
        <span v-if="isRequired" class="textarea-required">*</span>
      </span>
      <span v-if="hint" class="textarea-hint">{{ hint }}</span>
    </div>

    <div class="textarea-shell">
      <textarea
        :value="modelValue"
        class="textarea-control"
        :placeholder="placeholder"
        :rows="rows"
        :required="isRequired"
        :disabled="disabled"
        @input="$emit('update:modelValue', $event.target.value)"
      ></textarea>
    </div>
  </label>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: 'Description',
  },
  hint: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  rows: {
    type: Number,
    default: 5,
  },
  isRequired: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.textarea-field {
  display: grid;
  gap: 10px;
}

.textarea-field.disabled {
  opacity: 0.7;
}

.textarea-head {
  display: grid;
  gap: 6px;
}

.textarea-label,
.textarea-hint {
  font-family:
    'SFMono-Regular',
    'Consolas',
    'Liberation Mono',
    'Menlo',
    monospace;
  letter-spacing: 0.04em;
}

.textarea-label {
  color: #f2e8da;
  font-size: 0.78rem;
  text-transform: uppercase;
}

.textarea-required {
  color: #ff7f32;
}

.textarea-hint {
  color: rgba(157, 144, 127, 0.92);
  font-size: 0.76rem;
  line-height: 1.6;
}

.textarea-shell {
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(9, 9, 9, 0.97);
  box-shadow: inset 3px 0 0 rgba(255, 127, 50, 0.72);
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;
}

.textarea-field:focus-within .textarea-shell {
  border-color: rgba(255, 127, 50, 0.32);
  box-shadow:
    inset 3px 0 0 rgba(255, 127, 50, 0.92),
    0 0 0 1px rgba(255, 127, 50, 0.12);
  background: rgba(12, 12, 12, 0.98);
}

.textarea-control {
  width: 100%;
  min-height: 152px;
  padding: 16px 18px;
  border: none;
  resize: vertical;
  background: transparent;
  color: #f2e8da;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: 1rem;
  line-height: 1.8;
  outline: none;
}

.textarea-control::placeholder {
  color: rgba(157, 144, 127, 0.92);
}

.textarea-control:disabled {
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .textarea-shell {
    transition: none;
  }
}
</style>
