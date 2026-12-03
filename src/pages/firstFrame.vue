<template>
  <div>
    <video ref="video" controls muted></video>
    <br />
    <img :src="imgUrl" />
  </div>
</template>
<script setup lang="ts">
// @demo-code firstFrame 10 typescript 将视频画面绘制到 Canvas
const getVideoFirstFrame = (videoUrl: string) => {
  return new Promise(resolve => {
    const video = document.createElement('video')
    video.src = videoUrl
    video.currentTime = 0.016
    video.setAttribute('preload', 'auto')
    video.setAttribute('crossOrigin', 'anonymous')
    video.addEventListener('canplay', () => {
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      canvas.getContext('2d')!.drawImage(video, 0, 0, canvas.width, canvas.height)
      // resolve(canvas.toDataURL())
      canvas.toBlob(b => resolve(URL.createObjectURL(b!)))
    })
  })
}
// @end-demo-code

const imgUrl = ref('')
const video = ref<HTMLVideoElement | null>(null)
onMounted(() => {
  const videoUrl = `${import.meta.env.BASE_URL}video.mp4`
  video.value!.src = videoUrl
  getVideoFirstFrame(videoUrl).then(url => {
    imgUrl.value = url as string
  })
})
</script>
<style lang="less" scoped>
img,
video {
  display: block;
  width: min(480px, 100%);
  border-radius: 10px;
}
canvas {
  display: block;
  width: min(480px, 100%);
  border-radius: 10px;
}
</style>
