<template>
  <div class="demo-actions">
    <color-picker v-model="color"></color-picker>
    <el-button @click="changeLocale">切换语言</el-button>
    <output>{{ $t('msg') }}</output>
  </div>
</template>

<script setup>
const color = ref('#f44336')
const {t, locale} = useI18n()
console.log(t('msg'))

const changeLocale = () => {
  locale.value = 'en'
  console.log(t('msg'))
}
</script>
