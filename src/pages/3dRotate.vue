<template>
  <div class="container">
    <!-- @demo-code 3dRotate 10 vue 沿圆周排列卡片 -->
    <div class="box">
      <div
        class="item"
        v-for="_ in 10"
        :key="_"
        :style="{transform: `rotateY(${_ * 36}deg) translateZ(var(--depth))`, backgroundColor: getColor(_)}"
      ></div>
    </div>
    <!-- @end-demo-code -->
  </div>
</template>
<script setup lang="ts">
const colors = ['#735bd7', '#446ed0', '#166e84', '#6374bc', '#9d4b91']
const getColor = (index: number) => colors[index % colors.length]
</script>
<style lang="less" scoped>
// @demo-code 3dRotate 20 less 驱动旋转动画
@keyframes rotate {
  0% {
    transform: rotateX(-8deg) rotateY(0deg);
  }
  100% {
    transform: rotateX(-8deg) rotateY(360deg);
  }
}
// @end-demo-code
.container {
  --depth: clamp(90px, 23vw, 195px);
  width: min(550px, 100%);
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 12px;
  background: radial-gradient(ellipse, #ede7ff, var(--surface-soft));
  perspective: 800px;
}
.box {
  width: 120px;
  height: 90px;
  position: relative;
  transform-style: preserve-3d;
  animation: rotate 15s linear infinite;
  .item {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    backface-visibility: visible;
    border-radius: 10px;
    opacity: .83;
  }
}
</style>
