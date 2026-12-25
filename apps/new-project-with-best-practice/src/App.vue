
<template>
  <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" />
  </header>
  <!-- <RouterView /> -->
</template>

<script setup lang="ts">
import request from '@/libs/request'

// 模拟接口只由 Vite 开发服务器提供。
if (import.meta.env.DEV) {
  const logFailure = (err: unknown) => console.log('+++ 请求失败', err)
  request.get('/api/a').then(res => console.log('+++ 请求成功：', res), logFailure)
  request.post('/api/b').catch(logFailure)
}
</script>

<style lang="less" scoped>
header {
  > img {
    // PostCSS 会将大于等于 2px 的尺寸转成 rem
    width: 207px;
    height: 207px;


    // 直接使用 mixin 里函数，postcss 会自动在每个 less 文件上方添加 @import "@/styles/mixins";
    .one-line-ellipsis()
  }
}
</style>
