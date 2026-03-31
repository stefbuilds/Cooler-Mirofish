<template>
  <router-view />
</template>

<script setup>
// 使用 Vue Router 来管理页面
</script>

<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body,
#app {
  min-height: 100%;
}

#app {
  font-family: var(--dl-body, 'Inter', system-ui, sans-serif);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: var(--dl-text, #e8e6e1);
  background-color: var(--dl-bg, #0f1923);
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #101923;
}

::-webkit-scrollbar-thumb {
  background: #2a3a50;
}

::-webkit-scrollbar-thumb:hover {
  background: #c9a84c;
}

/* 全局按钮样式 */
button {
  font-family: inherit;
}
</style>
