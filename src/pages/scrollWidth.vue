<template>
  <div class="outer" ref="outer">
    <div class="inner" ref="inner">滚动条宽度为：{{ scrollWidth }}</div>
  </div>
</template>
<script setup lang="ts">
const outer = ref<HTMLElement | null>(null)
const inner = ref<HTMLElement | null>(null)
const scrollWidth = ref(0)

// @demo-code scrollWidth 10 typescript 比较出现滚动条前后的宽度
onMounted(() => {
  const innerWidth = inner.value!.offsetWidth
  outer.value!.style.overflowY = 'scroll'
  nextTick(() => {
    scrollWidth.value = innerWidth - inner.value!.offsetWidth
  })
})
// @end-demo-code
</script>
<style lang="less" scoped>
.outer {
  width: min(500px, 100%);
  height: 330px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 10px;
  .inner {
    height: 600px;
    padding: 16px;
    background: linear-gradient(var(--accent-soft), var(--surface-soft));
    color: var(--accent-strong);
  }
}
</style>
