<template>
  <div class="global-config">
    <section class="visits" aria-label="访问量统计">
      <!-- 不蒜子直接写入 DOM，保留独立节点，避免与 Vue 的渲染互相覆盖。 -->
      <span id="busuanzi_value_site_pv" ref="counter" hidden></span>
      <div class="total" aria-live="polite">
        本站总访问量
        <template v-if="current !== null">
          <strong>{{ format(historyPV + current) }}</strong> 次
        </template>
        <span v-else class="status">{{ unavailable ? '暂不可用' : '统计中…' }}</span>
      </div>
      <div class="branches">
        <div class="source">
          <span>原域名</span>
          <span class="domain">blog.windstone.cc</span>
          <div><b>{{ format(historyPV) }}</b> 次</div>
        </div>
        <div class="source active">
          <span>当前域名</span>
          <span class="domain">blog.windstone.work</span>
          <div v-if="current !== null"><b>{{ format(current) }}</b> 次</div>
          <div v-else class="status">{{ unavailable ? '暂不可用' : '统计中…' }}</div>
        </div>
      </div>
    </section>
    <Giscus
      id="comments"
      repo="wind-stone/blog"
      repo-id="MDEwOlJlcG9zaXRvcnk4MzIwNDgwMw=="
      category="Announcements"
      category-id="DIC_kwDOBPWaw84Ciupj"
      mapping="pathname"
      strict="0"
      reactions-enabled="1"
      emit-metadata="0"
      input-position="bottom"
      theme="preferred_color_scheme"
      lang="zh-CN"
    />
  </div>
</template>
<script lang="ts" setup>
import { onMounted, onUnmounted, ref } from 'vue';
import Giscus from '@giscus/vue';

// 2026-12-23 从 blog.windstone.cc 的不蒜子 site_pv 读取的历史快照。
const historyPV = 104640;
const format = new Intl.NumberFormat('zh-CN').format;
const current = ref<number | null>(null);
const unavailable = ref(false);
const counter = ref<HTMLElement | null>(null);
let dispose: (() => void) | undefined;

onMounted(() => {
    const target = counter.value;
    if (!target) return;

    // 脚本加载后才发起 JSONP 请求，实际数值可能比 onload 晚到。
    const observer = new MutationObserver(() => {
        const raw = target.textContent?.trim() ?? '';
        if (!/^\d+$/.test(raw) || !Number.isSafeInteger(Number(raw))) return;
        current.value = Number(raw);
        window.clearTimeout(timer);
    });
    observer.observe(target, { childList: true, characterData: true, subtree: true });

    const onError = () => { unavailable.value = true; };
    const timer = window.setTimeout(onError, 10000);
    const script = document.createElement('script');
    script.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
    script.onerror = onError;
    document.body.appendChild(script);

    dispose = () => {
        observer.disconnect();
        window.clearTimeout(timer);
        script.onerror = null;
        script.remove();
    };
});

onUnmounted(() => dispose?.());
</script>

<style lang="less" scoped>
.visits {
    --branch: var(--vp-c-divider, #ccd6d2);
    max-width: 31rem;
    margin: 3rem auto;
    text-align: center;
    color: var(--vp-c-text-mute, inherit);
    font-size: 0.875rem;
    line-height: 1.6;
    font-variant-numeric: tabular-nums;
}

.total {
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 0.45rem;
    min-height: 2.75rem;

    strong {
        color: var(--vp-c-accent);
        font-size: clamp(1.65rem, 5vw, 2rem);
        line-height: 1.2;
    }
}

.branches {
    position: relative;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding-top: 2rem;

    &::before, &::after {
        content: '';
        position: absolute;
        left: 50%;
        height: 0.875rem;
        border-left: 1px solid var(--branch);
    }

    &::before { top: 0; }

    &::after {
        top: 0.875rem;
        left: 25%;
        right: 25%;
        border-top: 1px solid var(--branch);
        border-right: 1px solid var(--branch);
        border-radius: 0.6rem 0.6rem 0 0;
    }
}

.source {
    &::before {
        content: '';
        display: block;
        width: 0.5rem;
        height: 0.5rem;
        margin: -0.25rem auto 0.35rem;
        border-radius: 50%;
        background: var(--vp-c-text-subtle, #82918c);
    }

    b {
        font-size: 1.25rem;
        color: var(--vp-c-text);
    }
}

.active::before { background: var(--vp-c-accent); }
.domain {
    display: block;
    font: 0.8125rem/1.8 ui-monospace, monospace;
    overflow-wrap: anywhere;
}
.status { align-self: center; }

@media (max-width: 480px) {
    .branches {
        display: block;
        padding: 0;
        margin: 0.75rem 0 0 0.35rem;
        border-left: 1px solid var(--branch);
        &::before, &::after { display: none; }
    }

    .source {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        text-align: left;
        padding: 0.4rem 0 0.4rem 1rem;
        &::before {
            position: absolute;
            left: calc(-0.25rem - 0.5px);
            top: 50%;
        }
        div { grid-area: 1 / 2 / 3 / 3; }
    }
}
</style>
