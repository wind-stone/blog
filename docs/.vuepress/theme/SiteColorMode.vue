<script setup>
import { onMounted, ref } from 'vue';
import ColorModeSwitch from 'vuepress-theme-hope/components/appearance/ColorModeSwitch';

// 静态生成时无法读取本机的明暗偏好，先留出按钮位置，挂载后再渲染主题原生开关。
const mounted = ref(false);
onMounted(() => {
    mounted.value = true;
});
</script>

<template>
    <ColorModeSwitch v-if="mounted" />
    <span v-else aria-hidden="true" class="mode-placeholder" />
</template>

<style scoped>
.mode-placeholder {
    display: inline-block;
    width: calc(1.25rem + 12px);
    vertical-align: middle;
}
</style>
