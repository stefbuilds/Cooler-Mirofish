<template>
  <div ref="host" class="shadcn-sidebar-host"></div>
</template>

<script setup>
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { onMounted, onUnmounted, ref, watch } from 'vue'

import ShadcnSidebarNavbar from '@/react/ShadcnSidebarNavbar'

const props = defineProps({
  navigationData: {
    type: Array,
    default: () => [],
  },
  brandHref: {
    type: String,
    default: '#top',
  },
  searchHref: {
    type: String,
    default: '#archive',
  },
  sourceHref: {
    type: String,
    default: '',
  },
})

const host = ref(null)
let root = null

const renderSidebar = () => {
  if (!root) return

  root.render(
    createElement(ShadcnSidebarNavbar, {
      navigationData: props.navigationData,
      brandHref: props.brandHref,
      searchHref: props.searchHref,
      sourceHref: props.sourceHref,
    })
  )
}

onMounted(() => {
  if (!host.value) return

  root = createRoot(host.value)
  renderSidebar()
})

watch(
  () => [props.navigationData, props.brandHref, props.searchHref, props.sourceHref],
  () => {
    renderSidebar()
  },
  { deep: true }
)

onUnmounted(() => {
  root?.unmount()
  root = null
})
</script>

<style scoped>
.shadcn-sidebar-host {
  display: block;
  width: 100%;
}
</style>
