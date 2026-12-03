<template>
  <div>
    <input type="file" accept="image/*" aria-label="选择本地图片" @change="fileChange" />
    <div v-if="base64Img || imgUrl" class="image-previews">
      <figure>
        <figcaption>FileReader（Base64 Data URL）</figcaption>
        <img v-if="base64Img" :src="base64Img" alt="通过 FileReader 生成的图片预览" />
      </figure>
      <figure>
        <figcaption>URL.createObjectURL（Blob URL）</figcaption>
        <img v-if="imgUrl" :src="imgUrl" alt="通过 URL.createObjectURL 生成的图片预览" />
      </figure>
    </div>
  </div>
</template>
<script setup lang="ts">
import Toast from '@/components/toast'

const base64Img = ref('')
const imgUrl = ref('')
// @demo-code readImg 10 typescript 生成 Data URL 和对象 URL
const readFile = (file: File) => {
  return new Promise<string>(resolve => {
    const fileReader = new FileReader()
    fileReader.readAsDataURL(file)
    fileReader.onload = () => {
      resolve(fileReader.result as string)
    }
  })
}

const fileChange = (event: Event) => {
  let file = (event.target as HTMLInputElement)!.files![0]
  if (!file.type.startsWith('image')) return Toast('请选择图片')
  // 使用fileReader转成base64
  readFile(file).then(url => (base64Img.value = url))
  // 直接通过file/blob创建url
  imgUrl.value = URL.createObjectURL(file)
}
// @end-demo-code
</script>
<style scoped>
.image-previews {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
  gap: 16px;
  max-width: 636px;
  margin-top: 20px;
}
.image-previews figure {
  min-width: 0;
  margin: 0;
}
.image-previews figcaption {
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 650;
  overflow-wrap: anywhere;
}
.image-previews img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
}
</style>
