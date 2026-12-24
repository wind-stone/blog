<template>
    <span
        v-if="date"
        class="page-date-info"
        :aria-label="`${metaLocale.date}${isPure ? '' : '📅'}`"
        :data-balloon-pos="isPure ? undefined : 'up'"
    >
        <CalendarIcon />
        <span>{{ formatter.format(date) }}</span>
        <meta property="datePublished" :content="date.toISOString()" />
    </span>
</template>

<script setup>
import { CalendarIcon } from '@theme-hope/components/info/icons';
import { useMetaLocale } from '@theme-hope/composables/info/useMetaLocale';

defineOptions({ inheritAttrs: false });
defineProps({
    date: { type: Date, default: null },
    isPure: Boolean,
});

const metaLocale = useMetaLocale();
// 沿用博客原来的英文长日期，避免读者所在时区改变文章的写作日期。
const formatter = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeZone: 'Asia/Shanghai',
});
</script>
