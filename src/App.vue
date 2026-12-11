<template>
  <NConfigProvider
    :locale="zhCN"
    :date-locale="dateZhCN"
    :theme-overrides="themeOverrides"
  >
    <NGlobalStyle />
    <NDialogProvider>
      <NMessageProvider>
        <div class="app-shell">
          <AppTitleBar />
          <main class="app-content">
            <RouterView />
          </main>
        </div>
      </NMessageProvider>
    </NDialogProvider>
  </NConfigProvider>
</template>

<script setup lang="ts">
import {
  NConfigProvider,
  NDialogProvider,
  NGlobalStyle,
  NMessageProvider,
  dateZhCN,
  zhCN
} from 'naive-ui'
import { RouterView } from 'vue-router'
import AppTitleBar from './components/AppTitleBar.vue'
import { themeOverrides } from './theme'
</script>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  .app-content {
    flex: 1;
    min-width: 0;
  }
}
</style>
