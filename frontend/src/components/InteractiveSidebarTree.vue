<template>
  <div class="tree-showcase">
    <div class="tree-canvas">
      <div class="canvas-badge">
        <span class="canvas-dot"></span>
        <span>Case navigator</span>
      </div>

      <div class="canvas-filter">county</div>

      <section class="tree-panel" aria-label="Case outline navigator">
        <header class="tree-panel-header">
          <div>
            <span class="tree-panel-kicker">the state v. ortiz</span>
            <h3>Interactive case outline</h3>
          </div>
          <span class="tree-panel-status">live</span>
        </header>

        <label class="tree-search">
          <span class="sr-only">Search case outline</span>
          <input
            v-model="query"
            type="text"
            placeholder="Search outline..."
            @input="handleFilterChange"
          />
        </label>

        <div class="tree-root" role="tree" aria-label="Case outline">
          <div
            v-for="item in visibleItems"
            :key="item.id"
            class="tree-row"
            :style="{ '--depth': item.depth }"
          >
            <button
              :ref="(el) => setItemRef(item.id, el)"
              class="tree-item"
              role="treeitem"
              :tabindex="focusedId === item.id ? 0 : -1"
              :aria-level="item.depth"
              :aria-selected="selectedId === item.id ? 'true' : 'false'"
              :aria-expanded="item.hasChildren ? String(isExpanded(item.id)) : undefined"
              @focus="focusedId = item.id"
              @click="handleItemClick(item)"
              @keydown="handleKeydown($event, item)"
            >
              <span class="tree-caret" :class="{ placeholder: !item.hasChildren }">
                {{ item.hasChildren ? (isExpanded(item.id) ? '−' : '+') : '' }}
              </span>
              <span class="tree-label">{{ item.label }}</span>
              <span v-if="item.meta" class="tree-meta">{{ item.meta }}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'

const treeData = [
  { id: 'overview', label: 'Home' },
  {
    id: 'brief',
    label: 'Case brief',
    children: [
      { id: 'theory', label: 'Theory of the case' },
      { id: 'timeline', label: 'Timeline conflicts' },
      { id: 'injury', label: 'Damages framing' },
    ],
  },
  {
    id: 'witnesses',
    label: 'Witnesses',
    children: [
      { id: 'complainant', label: 'Complainant' },
      { id: 'officer', label: 'Lead investigator' },
      { id: 'expert', label: 'Defense expert' },
    ],
  },
  {
    id: 'jury',
    label: 'Jury dynamics',
    children: [
      { id: 'holdouts', label: 'Holdouts', meta: '2' },
      { id: 'credibility', label: 'Credibility splits' },
      { id: 'reasonable-doubt', label: 'Reasonable doubt' },
    ],
  },
  {
    id: 'reporting',
    label: 'Verdict report',
    children: [
      { id: 'bench-view', label: 'Bench view' },
      { id: 'case-map', label: 'Case map' },
      { id: 'juror-notes', label: 'Juror notes' },
    ],
  },
]

const query = ref('')
const focusedId = ref('overview')
const selectedId = ref('overview')
const expandedIds = ref(new Set(['brief', 'witnesses', 'jury']))
const itemRefs = new Map()

const filteredTree = computed(() => filterNodes(treeData, query.value.trim().toLowerCase()))

const visibleItems = computed(() => flattenNodes(filteredTree.value, 1))

function filterNodes(nodes, filterText) {
  if (!filterText) return nodes

  return nodes.reduce((acc, node) => {
    const filteredChildren = node.children ? filterNodes(node.children, filterText) : []
    const matches =
      node.label.toLowerCase().includes(filterText) ||
      node.meta?.toLowerCase().includes(filterText)

    if (matches || filteredChildren.length) {
      acc.push({ ...node, children: filteredChildren })
    }

    return acc
  }, [])
}

function flattenNodes(nodes, depth, parentId = null) {
  return nodes.flatMap((node) => {
    const hasChildren = Boolean(node.children?.length)
    const current = {
      id: node.id,
      label: node.label,
      meta: node.meta,
      depth,
      parentId,
      hasChildren,
      children: node.children ?? [],
    }

    const shouldShowChildren = hasChildren && (query.value.trim() !== '' || isExpanded(node.id))

    return shouldShowChildren
      ? [current, ...flattenNodes(node.children, depth + 1, node.id)]
      : [current]
  })
}

function setItemRef(id, el) {
  if (el) itemRefs.set(id, el)
  else itemRefs.delete(id)
}

function isExpanded(id) {
  return expandedIds.value.has(id)
}

function toggleExpanded(id) {
  const next = new Set(expandedIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expandedIds.value = next
}

function focusItem(id) {
  if (!id) return
  focusedId.value = id
  nextTick(() => itemRefs.get(id)?.focus())
}

function getItemIndex(id) {
  return visibleItems.value.findIndex((item) => item.id === id)
}

function getFirstChildId(item) {
  return item.children?.[0]?.id ?? null
}

function handleFilterChange() {
  const firstVisible = visibleItems.value[0]
  if (firstVisible) {
    focusedId.value = firstVisible.id
    selectedId.value = firstVisible.id
  }
}

function handleItemClick(item) {
  selectedId.value = item.id
  focusedId.value = item.id
  if (item.hasChildren) toggleExpanded(item.id)
}

function handleRightArrow(item) {
  if (!item.hasChildren) return
  if (!isExpanded(item.id)) toggleExpanded(item.id)
  else focusItem(getFirstChildId(item))
}

function handleLeftArrow(item) {
  if (item.hasChildren && isExpanded(item.id)) {
    toggleExpanded(item.id)
    return
  }
  focusItem(item.parentId)
}

function handleKeydown(event, item) {
  const currentIndex = getItemIndex(item.id)

  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      focusItem(visibleItems.value[currentIndex + 1]?.id ?? item.id)
      break
    case 'ArrowUp':
      event.preventDefault()
      focusItem(visibleItems.value[currentIndex - 1]?.id ?? item.id)
      break
    case 'Home':
      event.preventDefault()
      focusItem(visibleItems.value[0]?.id)
      break
    case 'End':
      event.preventDefault()
      focusItem(visibleItems.value.at(-1)?.id)
      break
    case 'ArrowRight':
      event.preventDefault()
      handleRightArrow(item)
      break
    case 'ArrowLeft':
      event.preventDefault()
      handleLeftArrow(item)
      break
    case 'Enter':
    case ' ':
      event.preventDefault()
      handleItemClick(item)
      break
    default:
      break
  }
}
</script>

<style scoped>
.tree-showcase {
  position: relative;
  min-height: 34rem;
  border-radius: 32px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #0b0a09;
  overflow: hidden;
}

.tree-canvas {
  position: relative;
  min-height: 34rem;
  background:
    linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    radial-gradient(circle at 50% 18%, rgba(255, 127, 50, 0.12), transparent 24%),
    #0a0908;
  background-size: 28px 28px, 28px 28px, auto, auto;
}

.canvas-badge,
.canvas-filter {
  position: absolute;
  top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(16, 14, 12, 0.92);
  color: #d6cab9;
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.canvas-badge {
  left: 18px;
}

.canvas-filter {
  right: 18px;
}

.canvas-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #ff7f32;
  box-shadow: 0 0 0 3px rgba(255, 127, 50, 0.16);
}

.tree-panel {
  position: absolute;
  inset: 16% auto auto 50%;
  width: min(21rem, calc(100% - 3rem));
  transform: translateX(-50%);
  padding: 14px;
  border-radius: 22px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(20, 17, 15, 0.95);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.35);
}

.tree-panel-header {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 12px;
}

.tree-panel-kicker,
.tree-panel-status {
  font-size: 0.62rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #9d907f;
}

.tree-panel-header h3 {
  margin: 6px 0 0;
  color: #f2e8da;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: 1.35rem;
  line-height: 1.05;
}

.tree-search input {
  width: 100%;
  min-height: 2.75rem;
  padding: 0 0.9rem;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  color: #f2e8da;
}

.tree-root {
  display: grid;
  gap: 4px;
  margin-top: 12px;
}

.tree-item {
  width: 100%;
  display: grid;
  grid-template-columns: 1rem minmax(0, 1fr) auto;
  gap: 10px;
  align-items: center;
  min-height: 2.35rem;
  padding: 0 0.75rem 0 calc(0.7rem + (var(--depth) - 1) * 0.85rem);
  border: none;
  border-radius: 12px;
  background: transparent;
  color: #d6cab9;
  text-align: left;
  cursor: pointer;
}

.tree-item:hover,
.tree-item:focus-visible,
.tree-item[aria-selected='true'] {
  background: rgba(255, 127, 50, 0.12);
  color: #f2e8da;
  outline: none;
}

.tree-caret {
  color: #ff7f32;
  text-align: center;
}

.tree-caret.placeholder {
  color: transparent;
}

.tree-meta {
  color: #9d907f;
  font-size: 0.72rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 760px) {
  .tree-showcase,
  .tree-canvas {
    min-height: 28rem;
  }

  .tree-panel {
    inset: auto 14px 14px 14px;
    width: auto;
    transform: none;
  }
}
</style>
