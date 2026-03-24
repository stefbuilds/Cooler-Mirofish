<template>
  <div class="graph-panel">
    <div class="panel-header">
      <span class="panel-title">Graph Relationship Visualization</span>
      <div class="header-tools">
        <button class="tool-btn" @click="$emit('refresh')" :disabled="loading" title="Refresh graph">
          <span class="icon-refresh" :class="{ 'spinning': loading }">&#x21BB;</span>
          <span class="btn-text">Refresh</span>
        </button>
        <button class="tool-btn" @click="resetCamera" title="Reset camera">
          <span>&#x2316;</span>
          <span class="btn-text">Reset View</span>
        </button>
        <button class="tool-btn" @click="$emit('toggle-maximize')" title="Maximize / Restore">
          <span class="icon-maximize">&#x26F6;</span>
        </button>
      </div>
    </div>

    <div class="graph-container" ref="graphContainer">
      <!-- 3D Graph -->
      <div v-if="graphData" class="graph-view" ref="graphMount"></div>

      <!-- Building / Simulating hint -->
      <div v-if="graphData && (currentPhase === 1 || isSimulating)" class="graph-building-hint">
        <div class="memory-icon-wrapper">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="memory-icon">
            <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-4.04z" />
            <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-4.04z" />
          </svg>
        </div>
        {{ isSimulating ? 'GraphRAG memory updating in real time' : 'Updating in real time...' }}
      </div>

      <!-- Simulation finished hint -->
      <div v-if="graphData && showSimulationFinishedHint" class="graph-building-hint finished-hint">
        <div class="hint-icon-wrapper">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="hint-icon">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
        </div>
        <span class="hint-text">Some content is still processing. Consider refreshing the graph shortly.</span>
        <button class="hint-close-btn" @click="dismissFinishedHint" title="Dismiss">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <!-- Node / Edge detail panel -->
      <div v-if="selectedItem" class="detail-panel">
        <div class="detail-panel-header">
          <span class="detail-title">{{ selectedItem.type === 'node' ? 'Node Details' : 'Relationship' }}</span>
          <span v-if="selectedItem.type === 'node'" class="detail-type-badge" :style="{ background: selectedItem.color, color: '#fff' }">
            {{ selectedItem.entityType }}
          </span>
          <button class="detail-close" @click="closeDetailPanel">&times;</button>
        </div>

        <!-- Node details -->
        <div v-if="selectedItem.type === 'node'" class="detail-content">
          <div class="detail-row">
            <span class="detail-label">Name:</span>
            <span class="detail-value">{{ selectedItem.data.name }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">UUID:</span>
            <span class="detail-value uuid-text">{{ selectedItem.data.uuid }}</span>
          </div>
          <div class="detail-row" v-if="selectedItem.data.created_at">
            <span class="detail-label">Created:</span>
            <span class="detail-value">{{ formatDateTime(selectedItem.data.created_at) }}</span>
          </div>

          <div class="detail-section" v-if="selectedItem.data.attributes && Object.keys(selectedItem.data.attributes).length > 0">
            <div class="section-title">Properties:</div>
            <div class="properties-list">
              <div v-for="(value, key) in selectedItem.data.attributes" :key="key" class="property-item">
                <span class="property-key">{{ key }}:</span>
                <span class="property-value">{{ value || 'None' }}</span>
              </div>
            </div>
          </div>

          <div class="detail-section" v-if="selectedItem.data.summary">
            <div class="section-title">Summary:</div>
            <div class="summary-text">{{ selectedItem.data.summary }}</div>
          </div>

          <div class="detail-section" v-if="selectedItem.data.labels && selectedItem.data.labels.length > 0">
            <div class="section-title">Labels:</div>
            <div class="labels-list">
              <span v-for="label in selectedItem.data.labels" :key="label" class="label-tag">
                {{ label }}
              </span>
            </div>
          </div>
        </div>

        <!-- Edge details -->
        <div v-else class="detail-content">
          <template v-if="selectedItem.data.isSelfLoopGroup">
            <div class="edge-relation-header self-loop-header">
              {{ selectedItem.data.source_name }} &mdash; Self Relations
              <span class="self-loop-count">{{ selectedItem.data.selfLoopCount }} items</span>
            </div>

            <div class="self-loop-list">
              <div
                v-for="(loop, idx) in selectedItem.data.selfLoopEdges"
                :key="loop.uuid || idx"
                class="self-loop-item"
                :class="{ expanded: expandedSelfLoops.has(loop.uuid || idx) }"
              >
                <div
                  class="self-loop-item-header"
                  @click="toggleSelfLoop(loop.uuid || idx)"
                >
                  <span class="self-loop-index">#{{ idx + 1 }}</span>
                  <span class="self-loop-name">{{ loop.name || loop.fact_type || 'RELATED' }}</span>
                  <span class="self-loop-toggle">{{ expandedSelfLoops.has(loop.uuid || idx) ? '&minus;' : '+' }}</span>
                </div>

                <div class="self-loop-item-content" v-show="expandedSelfLoops.has(loop.uuid || idx)">
                  <div class="detail-row" v-if="loop.uuid">
                    <span class="detail-label">UUID:</span>
                    <span class="detail-value uuid-text">{{ loop.uuid }}</span>
                  </div>
                  <div class="detail-row" v-if="loop.fact">
                    <span class="detail-label">Fact:</span>
                    <span class="detail-value fact-text">{{ loop.fact }}</span>
                  </div>
                  <div class="detail-row" v-if="loop.fact_type">
                    <span class="detail-label">Type:</span>
                    <span class="detail-value">{{ loop.fact_type }}</span>
                  </div>
                  <div class="detail-row" v-if="loop.created_at">
                    <span class="detail-label">Created:</span>
                    <span class="detail-value">{{ formatDateTime(loop.created_at) }}</span>
                  </div>
                  <div v-if="loop.episodes && loop.episodes.length > 0" class="self-loop-episodes">
                    <span class="detail-label">Episodes:</span>
                    <div class="episodes-list compact">
                      <span v-for="ep in loop.episodes" :key="ep" class="episode-tag small">{{ ep }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>

          <template v-else>
            <div class="edge-relation-header">
              {{ selectedItem.data.source_name }} &rarr; {{ selectedItem.data.name || 'RELATED_TO' }} &rarr; {{ selectedItem.data.target_name }}
            </div>

            <div class="detail-row">
              <span class="detail-label">UUID:</span>
              <span class="detail-value uuid-text">{{ selectedItem.data.uuid }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Label:</span>
              <span class="detail-value">{{ selectedItem.data.name || 'RELATED_TO' }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Type:</span>
              <span class="detail-value">{{ selectedItem.data.fact_type || 'Unknown' }}</span>
            </div>
            <div class="detail-row" v-if="selectedItem.data.fact">
              <span class="detail-label">Fact:</span>
              <span class="detail-value fact-text">{{ selectedItem.data.fact }}</span>
            </div>

            <div class="detail-section" v-if="selectedItem.data.episodes && selectedItem.data.episodes.length > 0">
              <div class="section-title">Episodes:</div>
              <div class="episodes-list">
                <span v-for="ep in selectedItem.data.episodes" :key="ep" class="episode-tag">
                  {{ ep }}
                </span>
              </div>
            </div>

            <div class="detail-row" v-if="selectedItem.data.created_at">
              <span class="detail-label">Created:</span>
              <span class="detail-value">{{ formatDateTime(selectedItem.data.created_at) }}</span>
            </div>
            <div class="detail-row" v-if="selectedItem.data.valid_at">
              <span class="detail-label">Valid From:</span>
              <span class="detail-value">{{ formatDateTime(selectedItem.data.valid_at) }}</span>
            </div>
          </template>
        </div>
      </div>

      <!-- Loading state -->
      <div v-if="!graphData && loading" class="graph-state">
        <div class="loading-spinner"></div>
        <p>Loading graph data...</p>
      </div>

      <!-- Empty state -->
      <div v-if="!graphData && !loading" class="graph-state">
        <div class="empty-icon">&#x2756;</div>
        <p class="empty-text">Awaiting ontology generation...</p>
      </div>
    </div>

    <!-- Legend -->
    <div v-if="graphData && entityTypes.length" class="graph-legend">
      <span class="legend-title">Entity Types</span>
      <div class="legend-items">
        <div class="legend-item" v-for="type in entityTypes" :key="type.name">
          <span class="legend-dot" :style="{ background: type.color }"></span>
          <span class="legend-label">{{ type.name }}</span>
        </div>
      </div>
    </div>

    <!-- Edge labels toggle -->
    <div v-if="graphData" class="edge-labels-toggle">
      <label class="toggle-switch">
        <input type="checkbox" v-model="showEdgeLabels" />
        <span class="slider"></span>
      </label>
      <span class="toggle-label">Show Edge Labels</span>
    </div>

    <!-- Camera controls -->
    <div v-if="graphData" class="camera-controls">
      <button class="cam-btn" @click="viewFromAngle('front')" title="Front view">Front</button>
      <button class="cam-btn" @click="viewFromAngle('top')" title="Top view">Top</button>
      <button class="cam-btn" @click="viewFromAngle('side')" title="Side view">Side</button>
      <button class="cam-btn" @click="viewFromAngle('iso')" title="Isometric view">Iso</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick, computed, shallowRef } from 'vue'
import ForceGraph3D from '3d-force-graph'
import * as THREE from 'three'

const props = defineProps({
  graphData: Object,
  loading: Boolean,
  currentPhase: Number,
  isSimulating: Boolean
})

const emit = defineEmits(['refresh', 'toggle-maximize'])

const graphContainer = ref(null)
const graphMount = ref(null)
const selectedItem = ref(null)
const showEdgeLabels = ref(true)
const expandedSelfLoops = ref(new Set())
const showSimulationFinishedHint = ref(false)
const wasSimulating = ref(false)

const graphInstance = shallowRef(null)

const dismissFinishedHint = () => {
  showSimulationFinishedHint.value = false
}

watch(() => props.isSimulating, (newValue) => {
  if (wasSimulating.value && !newValue) {
    showSimulationFinishedHint.value = true
  }
  wasSimulating.value = newValue
}, { immediate: true })

const toggleSelfLoop = (id) => {
  const newSet = new Set(expandedSelfLoops.value)
  if (newSet.has(id)) {
    newSet.delete(id)
  } else {
    newSet.add(id)
  }
  expandedSelfLoops.value = newSet
}

const colors = ['#FF6B35', '#004E89', '#7B2D8E', '#1A936F', '#C5283D', '#E9724C', '#3498db', '#9b59b6', '#27ae60', '#f39c12']

const entityTypes = computed(() => {
  if (!props.graphData?.nodes) return []
  const typeMap = {}

  props.graphData.nodes.forEach(node => {
    const type = node.labels?.find(l => l !== 'Entity') || 'Entity'
    if (!typeMap[type]) {
      typeMap[type] = { name: type, count: 0, color: colors[Object.keys(typeMap).length % colors.length] }
    }
    typeMap[type].count++
  })
  return Object.values(typeMap)
})

const formatDateTime = (dateStr) => {
  if (!dateStr) return ''
  try {
    const date = new Date(dateStr)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  } catch {
    return dateStr
  }
}

const closeDetailPanel = () => {
  selectedItem.value = null
  expandedSelfLoops.value = new Set()
}

const resetCamera = () => {
  if (!graphInstance.value) return
  const g = graphInstance.value
  const dist = 400
  g.cameraPosition({ x: dist, y: dist * 0.6, z: dist }, { x: 0, y: 0, z: 0 }, 1000)
}

const viewFromAngle = (angle) => {
  if (!graphInstance.value) return
  const g = graphInstance.value
  const dist = 400
  const positions = {
    front: { x: 0, y: 0, z: dist },
    top: { x: 0, y: dist, z: 0.01 },
    side: { x: dist, y: 0, z: 0 },
    iso: { x: dist * 0.7, y: dist * 0.5, z: dist * 0.7 }
  }
  g.cameraPosition(positions[angle] || positions.iso, { x: 0, y: 0, z: 0 }, 1000)
}

const renderGraph = () => {
  if (!graphMount.value || !props.graphData) return

  const container = graphContainer.value
  const width = container.clientWidth
  const height = container.clientHeight

  const nodesData = props.graphData.nodes || []
  const edgesData = props.graphData.edges || []

  if (nodesData.length === 0) return

  // Build color map
  const colorMap = {}
  entityTypes.value.forEach(t => colorMap[t.name] = t.color)
  const getColor = (type) => colorMap[type] || '#999'

  // Build node map
  const nodeMap = {}
  nodesData.forEach(n => nodeMap[n.uuid] = n)

  const nodes = nodesData.map(n => ({
    id: n.uuid,
    name: n.name || 'Unnamed',
    type: n.labels?.find(l => l !== 'Entity') || 'Entity',
    rawData: n
  }))

  const nodeIds = new Set(nodes.map(n => n.id))

  // Process edges - collect self-loops and regular edges
  const selfLoopEdges = {}
  const processedSelfLoopNodes = new Set()

  const tempEdges = edgesData.filter(e => nodeIds.has(e.source_node_uuid) && nodeIds.has(e.target_node_uuid))

  tempEdges.forEach(e => {
    if (e.source_node_uuid === e.target_node_uuid) {
      if (!selfLoopEdges[e.source_node_uuid]) {
        selfLoopEdges[e.source_node_uuid] = []
      }
      selfLoopEdges[e.source_node_uuid].push({
        ...e,
        source_name: nodeMap[e.source_node_uuid]?.name,
        target_name: nodeMap[e.target_node_uuid]?.name
      })
    }
  })

  const links = []

  tempEdges.forEach(e => {
    const isSelfLoop = e.source_node_uuid === e.target_node_uuid

    if (isSelfLoop) {
      if (processedSelfLoopNodes.has(e.source_node_uuid)) return
      processedSelfLoopNodes.add(e.source_node_uuid)

      const allSelfLoops = selfLoopEdges[e.source_node_uuid]
      const nodeName = nodeMap[e.source_node_uuid]?.name || 'Unknown'

      links.push({
        source: e.source_node_uuid,
        target: e.source_node_uuid,
        name: `Self (${allSelfLoops.length})`,
        isSelfLoop: true,
        rawData: {
          isSelfLoopGroup: true,
          source_name: nodeName,
          target_name: nodeName,
          selfLoopCount: allSelfLoops.length,
          selfLoopEdges: allSelfLoops
        }
      })
      return
    }

    links.push({
      source: e.source_node_uuid,
      target: e.target_node_uuid,
      name: e.name || e.fact_type || 'RELATED',
      isSelfLoop: false,
      rawData: {
        ...e,
        source_name: nodeMap[e.source_node_uuid]?.name,
        target_name: nodeMap[e.target_node_uuid]?.name
      }
    })
  })

  // Destroy previous instance
  if (graphInstance.value) {
    graphInstance.value._destructor && graphInstance.value._destructor()
    graphMount.value.innerHTML = ''
  }

  const Graph = ForceGraph3D()(graphMount.value)
    .width(width)
    .height(height)
    .backgroundColor('rgba(250, 250, 250, 0)')
    .graphData({ nodes, links })
    .nodeId('id')
    .nodeLabel(n => `${n.name} (${n.type})`)
    .nodeColor(n => getColor(n.type))
    .nodeOpacity(0.92)
    .nodeResolution(16)
    .nodeVal(n => 3)
    .linkSource('source')
    .linkTarget('target')
    .linkColor(() => 'rgba(160, 160, 160, 0.5)')
    .linkWidth(1.2)
    .linkOpacity(0.6)
    .linkDirectionalParticles(1)
    .linkDirectionalParticleWidth(1.5)
    .linkDirectionalParticleSpeed(0.005)
    .linkDirectionalParticleColor(() => 'rgba(120, 120, 120, 0.6)')
    .linkCurvature(d => d.isSelfLoop ? 0.5 : 0)
    .linkLabel(d => showEdgeLabels.value ? d.name : '')
    .onNodeClick((node, event) => {
      selectedItem.value = {
        type: 'node',
        data: node.rawData,
        entityType: node.type,
        color: getColor(node.type)
      }
      // Focus on clicked node
      const distance = 120
      const distRatio = 1 + distance / Math.hypot(node.x, node.y, node.z)
      Graph.cameraPosition(
        { x: node.x * distRatio, y: node.y * distRatio, z: node.z * distRatio },
        node,
        1000
      )
    })
    .onLinkClick((link) => {
      selectedItem.value = {
        type: 'edge',
        data: link.rawData
      }
    })
    .onBackgroundClick(() => {
      selectedItem.value = null
    })

  // Configure forces - 3d-force-graph sets up d3-force-3d internally
  Graph.d3Force('charge').strength(-120)
  Graph.d3Force('link').distance(80)

  // Custom node rendering with Three.js spheres
  Graph.nodeThreeObject(node => {
    const color = getColor(node.type)
    const geometry = new THREE.SphereGeometry(5, 16, 16)
    const material = new THREE.MeshPhongMaterial({
      color: color,
      transparent: true,
      opacity: 0.92,
      shininess: 80,
      specular: 0x444444
    })
    const sphere = new THREE.Mesh(geometry, material)

    // Add a text sprite for the node label
    if (showEdgeLabels.value) {
      const sprite = makeTextSprite(node.name.length > 12 ? node.name.substring(0, 12) + '...' : node.name, color)
      sprite.position.set(0, 8, 0)
      sphere.add(sprite)
    }

    return sphere
  })

  // Set initial camera position (isometric-ish)
  const dist = 400
  Graph.cameraPosition({ x: dist, y: dist * 0.6, z: dist })

  graphInstance.value = Graph
}

function makeTextSprite(text, color) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  const fontSize = 48
  canvas.width = 512
  canvas.height = 128

  ctx.font = `${fontSize}px "Palatino Linotype", Palatino, Georgia, serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // Background
  const metrics = ctx.measureText(text)
  const textWidth = metrics.width
  const padding = 20
  const bgX = (canvas.width - textWidth) / 2 - padding
  const bgW = textWidth + padding * 2

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'
  ctx.beginPath()
  ctx.roundRect(bgX, 20, bgW, canvas.height - 40, 12)
  ctx.fill()

  // Text
  ctx.fillStyle = '#333'
  ctx.fillText(text, canvas.width / 2, canvas.height / 2)

  const texture = new THREE.CanvasTexture(canvas)
  texture.minFilter = THREE.LinearFilter

  const spriteMaterial = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false
  })
  const sprite = new THREE.Sprite(spriteMaterial)
  sprite.scale.set(30, 7.5, 1)
  return sprite
}

watch(() => props.graphData, () => {
  nextTick(renderGraph)
}, { deep: true })

watch(showEdgeLabels, () => {
  // Re-render to update labels
  nextTick(renderGraph)
})

const handleResize = () => {
  if (graphInstance.value && graphContainer.value) {
    graphInstance.value.width(graphContainer.value.clientWidth)
    graphInstance.value.height(graphContainer.value.clientHeight)
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  if (graphInstance.value) {
    graphInstance.value._destructor && graphInstance.value._destructor()
  }
})
</script>

<style scoped>
.graph-panel {
  position: relative;
  width: 100%;
  height: 100%;
  background-color: #FAFAFA;
  background-image: radial-gradient(#D0D0D0 1.5px, transparent 1.5px);
  background-size: 24px 24px;
  overflow: hidden;
  font-family: 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif;
}

.panel-header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 16px 20px;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(to bottom, rgba(255,255,255,0.95), rgba(255,255,255,0));
  pointer-events: none;
}

.panel-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  pointer-events: auto;
}

.header-tools {
  pointer-events: auto;
  display: flex;
  gap: 10px;
  align-items: center;
}

.tool-btn {
  height: 32px;
  padding: 0 12px;
  border: 1px solid #E0E0E0;
  background: #FFF;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  color: #666;
  transition: all 0.2s;
  box-shadow: 0 2px 4px rgba(0,0,0,0.02);
  font-size: 13px;
  font-family: 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif;
}

.tool-btn:hover {
  background: #F5F5F5;
  color: #000;
  border-color: #CCC;
}

.tool-btn .btn-text {
  font-size: 12px;
}

.icon-refresh.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

.graph-container {
  width: 100%;
  height: 100%;
}

.graph-view {
  width: 100%;
  height: 100%;
  display: block;
}

.graph-state {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: #999;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.2;
}

/* Entity Types Legend */
.graph-legend {
  position: absolute;
  bottom: 24px;
  left: 24px;
  background: rgba(255,255,255,0.95);
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #EAEAEA;
  box-shadow: 0 4px 16px rgba(0,0,0,0.06);
  z-index: 10;
}

.legend-title {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: #E91E63;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.legend-items {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  max-width: 320px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #555;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-label {
  white-space: nowrap;
}

/* Edge Labels Toggle */
.edge-labels-toggle {
  position: absolute;
  top: 60px;
  right: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #FFF;
  padding: 8px 14px;
  border-radius: 20px;
  border: 1px solid #E0E0E0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  z-index: 10;
}

.toggle-switch {
  position: relative;
  display: inline-block;
  width: 40px;
  height: 22px;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #E0E0E0;
  border-radius: 22px;
  transition: 0.3s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 16px;
  width: 16px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  border-radius: 50%;
  transition: 0.3s;
}

input:checked + .slider {
  background-color: #7B2D8E;
}

input:checked + .slider:before {
  transform: translateX(18px);
}

.toggle-label {
  font-size: 12px;
  color: #666;
}

/* Camera controls */
.camera-controls {
  position: absolute;
  bottom: 24px;
  right: 24px;
  display: flex;
  gap: 6px;
  z-index: 10;
}

.cam-btn {
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid #E0E0E0;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  color: #555;
  cursor: pointer;
  transition: all 0.2s;
  font-family: 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}

.cam-btn:hover {
  background: #000;
  color: #fff;
  border-color: #000;
}

/* Detail Panel */
.detail-panel {
  position: absolute;
  top: 60px;
  right: 20px;
  width: 320px;
  max-height: calc(100% - 100px);
  background: #FFF;
  border: 1px solid #EAEAEA;
  border-radius: 10px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
  overflow: hidden;
  font-family: 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif;
  font-size: 13px;
  z-index: 20;
  display: flex;
  flex-direction: column;
}

.detail-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  background: #FAFAFA;
  border-bottom: 1px solid #EEE;
  flex-shrink: 0;
}

.detail-title {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.detail-type-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
  margin-left: auto;
  margin-right: 12px;
}

.detail-close {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #999;
  line-height: 1;
  padding: 0;
  transition: color 0.2s;
}

.detail-close:hover {
  color: #333;
}

.detail-content {
  padding: 16px;
  overflow-y: auto;
  flex: 1;
}

.detail-row {
  margin-bottom: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.detail-label {
  color: #888;
  font-size: 12px;
  font-weight: 500;
  min-width: 80px;
}

.detail-value {
  color: #333;
  flex: 1;
  word-break: break-word;
}

.detail-value.uuid-text {
  font-family: 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif;
  font-size: 11px;
  color: #666;
}

.detail-value.fact-text {
  line-height: 1.5;
  color: #444;
}

.detail-section {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid #F0F0F0;
}

.section-title {
  font-size: 12px;
  font-weight: 600;
  color: #666;
  margin-bottom: 10px;
}

.properties-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.property-item {
  display: flex;
  gap: 8px;
}

.property-key {
  color: #888;
  font-weight: 500;
  min-width: 90px;
}

.property-value {
  color: #333;
  flex: 1;
}

.summary-text {
  line-height: 1.6;
  color: #444;
  font-size: 12px;
}

.labels-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.label-tag {
  display: inline-block;
  padding: 4px 12px;
  background: #F5F5F5;
  border: 1px solid #E0E0E0;
  border-radius: 16px;
  font-size: 11px;
  color: #555;
}

.episodes-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.episode-tag {
  display: inline-block;
  padding: 6px 10px;
  background: #F8F8F8;
  border: 1px solid #E8E8E8;
  border-radius: 6px;
  font-family: 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif;
  font-size: 10px;
  color: #666;
  word-break: break-all;
}

.edge-relation-header {
  background: #F8F8F8;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 16px;
  font-size: 13px;
  font-weight: 500;
  color: #333;
  line-height: 1.5;
  word-break: break-word;
}

/* Building hint */
.graph-building-hint {
  position: absolute;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(8px);
  color: #fff;
  padding: 10px 20px;
  border-radius: 30px;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-weight: 500;
  letter-spacing: 0.5px;
  z-index: 100;
}

.memory-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  animation: breathe 2s ease-in-out infinite;
}

.memory-icon {
  width: 18px;
  height: 18px;
  color: #4CAF50;
}

@keyframes breathe {
  0%, 100% { opacity: 0.7; transform: scale(1); filter: drop-shadow(0 0 2px rgba(76, 175, 80, 0.3)); }
  50% { opacity: 1; transform: scale(1.15); filter: drop-shadow(0 0 8px rgba(76, 175, 80, 0.6)); }
}

.graph-building-hint.finished-hint {
  background: rgba(0, 0, 0, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.finished-hint .hint-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}

.finished-hint .hint-icon {
  width: 18px;
  height: 18px;
  color: #FFF;
}

.finished-hint .hint-text {
  flex: 1;
  white-space: nowrap;
}

.hint-close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  color: #FFF;
  transition: all 0.2s;
  margin-left: 8px;
  flex-shrink: 0;
}

.hint-close-btn:hover {
  background: rgba(255, 255, 255, 0.35);
  transform: scale(1.1);
}

/* Loading spinner */
.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #E0E0E0;
  border-top-color: #7B2D8E;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

/* Self-loop styles */
.self-loop-header {
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #E8F5E9 0%, #F1F8E9 100%);
  border: 1px solid #C8E6C9;
}

.self-loop-count {
  margin-left: auto;
  font-size: 11px;
  color: #666;
  background: rgba(255,255,255,0.8);
  padding: 2px 8px;
  border-radius: 10px;
}

.self-loop-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.self-loop-item {
  background: #FAFAFA;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
}

.self-loop-item-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  background: #F5F5F5;
  cursor: pointer;
  transition: background 0.2s;
}

.self-loop-item-header:hover {
  background: #EEEEEE;
}

.self-loop-item.expanded .self-loop-item-header {
  background: #E8E8E8;
}

.self-loop-index {
  font-size: 10px;
  font-weight: 600;
  color: #888;
  background: #E0E0E0;
  padding: 2px 6px;
  border-radius: 4px;
}

.self-loop-name {
  font-size: 12px;
  font-weight: 500;
  color: #333;
  flex: 1;
}

.self-loop-toggle {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: #888;
  background: #E0E0E0;
  border-radius: 4px;
  transition: all 0.2s;
}

.self-loop-item.expanded .self-loop-toggle {
  background: #D0D0D0;
  color: #666;
}

.self-loop-item-content {
  padding: 12px;
  border-top: 1px solid #EAEAEA;
}

.self-loop-item-content .detail-row {
  margin-bottom: 8px;
}

.self-loop-item-content .detail-label {
  font-size: 11px;
  min-width: 60px;
}

.self-loop-item-content .detail-value {
  font-size: 12px;
}

.self-loop-episodes {
  margin-top: 8px;
}

.episodes-list.compact {
  flex-direction: row;
  flex-wrap: wrap;
  gap: 4px;
}

.episode-tag.small {
  padding: 3px 6px;
  font-size: 9px;
}
</style>
