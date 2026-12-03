<template>
  <div class="demo-actions">
    <form :action="downloadUrl" method="get">
      <el-button native-type="submit" type="primary">使用表单下载</el-button>
    </form>
    <el-button tag="a" :href="downloadUrl" download>使用链接下载</el-button>
  </div>
</template>

<script setup lang="ts">
const downloadUrl = '/api/demo/export'
</script>
