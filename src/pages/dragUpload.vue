<template>
  <div class="box" @dragover="dragover" @drop="dropHandler">
    <p>请将图片拖拽至此</p>
  </div>
</template>
<script setup lang="ts">
// @demo-code dragUpload 10 typescript 从拖放事件读取并预览图片
const dragover = (event: DragEvent) => {
  event.preventDefault()
}

const dropHandler = (event: DragEvent) => {
  event.preventDefault()
  let file = event.dataTransfer!.files[0]
  if (file.type.startsWith('image')) {
    let img = document.createElement('img')
    img.src = URL.createObjectURL(file)
    const box = document.querySelector('.box')!
    box.appendChild(img)
  }
}
// @end-demo-code
</script>
<style lang="less" scoped>
.box {
  position: relative;
  display: grid;
  place-items: center;
  width: min(560px, 100%);
  height: 260px;
  border: 2px dashed #c3b7f0;
  border-radius: 12px;
  background: #f7f4ff;
  color: var(--accent-strong);
  p {
    position: absolute;
    inset-inline: 12px;
    margin: 0;
    text-align: center;
  }
  :deep(img) {
    max-height: 240px;
    object-fit: contain;
    position: relative;
    z-index: 1;
  }
}
</style>
