<template>
  <div class="outer" tabindex="0" aria-label="3D 翻转卡片">
    <div class="box">
      <div class="front">我是前面的内容</div>
      <div class="back">我是后面的内容</div>
    </div>
  </div>
</template>
<script setup lang="ts"></script>
<style lang="less" scoped>
.outer {
  width: min(300px, 100%);
  height: 310px;
  // @demo-code 3dOverturn 10 less 悬停和聚焦时翻转
  perspective: 1200px;
  &:hover .box, &:focus-visible .box {
    transform: rotateY(180deg);
  }
  // @end-demo-code
  .box {
    position: relative;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.5s ease-in-out;
    .front,
    .back {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      backface-visibility: hidden;
      display: grid;
      place-items: center;
      color: white;
      padding: 16px;
      border-radius: 14px;
      font-size: 18px;
      font-weight: 650;
    }
    .front {
      background: linear-gradient(145deg, #5843b8, #3a2a79);
    }
    // @demo-code 3dOverturn 20 less 设置卡片背面的初始方向
    .back {
      background: linear-gradient(145deg, #285e94, #233768);
      transform: rotateY(180deg);
    }
    // @end-demo-code
  }
}
</style>
