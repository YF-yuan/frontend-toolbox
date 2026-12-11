<template>
  <header class="app-title-bar">
    <div class="title-bar-content">
      <img
        class="app-mark"
        :src="appMark"
        alt=""
        draggable="false"
      />
      <span class="app-name">前端工具箱</span>
    </div>
  </header>
</template>

<script setup lang="ts">
import appMark from '@/assets/app-mark.svg'
</script>

<style scoped>
.app-title-bar {
  position: sticky;
  top: 0;
  z-index: 10;
  flex-shrink: 0;
  height: 44px;
  background: #fff;
  border-bottom: 1px solid #e6ebf2;
  user-select: none;
  -webkit-app-region: drag;

  .title-bar-content {
    display: flex;
    align-items: center;
    gap: 10px;
    width: env(titlebar-area-width, calc(100% - 138px));
    height: 100%;
    margin-left: env(titlebar-area-x, 0px);
    padding: 0 16px;
    overflow: hidden;
  }

  .app-mark {
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    -webkit-user-drag: none;
  }

  .app-name {
    overflow: hidden;
    color: #18243a;
    font-size: 13px;
    font-weight: 600;
    line-height: 20px;
    letter-spacing: 0.2px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
