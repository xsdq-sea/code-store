<template>
  <div class="full-screen" ref="fullEl">
    <div class="tool">
      <el-button type="primary" @click="full">
        {{ isFullScreen ? '退出全屏' : '全屏' }}
      </el-button>
    </div>
  </div>
</template>
<script setup lang="ts">
import {fullScreen} from '@/utils/fullscreen'

const fullEl = ref<HTMLElement>()
const isFullScreen = ref(false)
const full = () => {
  fullScreen(fullEl.value!, (e: boolean) => {
    isFullScreen.value = e
  })
}
</script>
<style lang="less" scoped>
.full-screen {
  background: radial-gradient(circle at 70% 0%, #cbc0fc, transparent 70%), #ebe8fc;
  width: min(540px, 100%);
  height: 300px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 12px;
  position: relative;
  &:fullscreen { border-radius: 0; }
  .tool {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    text-align: right;
    padding: 9px 12px;
    background: #21194833;
  }
}
</style>
