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
  perspective: 1200px;
  &:hover .box, &:focus-visible .box {
    transform: rotateY(180deg);
  }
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
    .back {
      background: linear-gradient(145deg, #285e94, #233768);
      transform: rotateY(180deg);
    }
  }
}
</style>
