<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useFrontmatter } from 'vuepress/client';

const frontmatter = useFrontmatter();
const layer = ref(null);
const enabled = ref(false);
const storageKey = 'windstone-motion';

let media;
function syncPreference() {
    enabled.value = !media.matches;
    try {
        if (localStorage.getItem(storageKey) === 'off') enabled.value = false;
    } catch {
        // 禁止存储时仍可在当前页切换。
    }
}

function toggle() {
    enabled.value = !enabled.value;
    try {
        localStorage.setItem(storageKey, enabled.value ? 'on' : 'off');
    } catch {
        // 隐私模式下保留内存中的设置。
    }
}

onMounted(() => {
    media = window.matchMedia('(prefers-reduced-motion: reduce)');
    syncPreference();
    media.addEventListener('change', syncPreference);
});
onUnmounted(() => media?.removeEventListener('change', syncPreference));

const home = computed(() => frontmatter.value.home);
const random = (low, high) => low + Math.random() * (high - low);

// 每片叶子只改变 transform 和 opacity。预先生成轨迹，运行时不逐帧计算。
const maxLeaves = 32;
const gustSize = 10;

function animateLeaf(leaf, { duration, loop = false, progress = 0 }, position) {
    const spin = random(-180, 180);
    const frames = Array.from({ length: 17 }, (_, i) => {
        const t = i / 16;
        const [x, y] = position(t);
        const angle = spin + t * 270;
        return {
            transform: `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) rotateX(${angle * 2}deg)`,
            opacity: Math.min(1, t * 6, (1 - t) * 5) * (loop ? 0.72 : 0.95),
        };
    });
    leaf.animate(frames, {
        duration,
        iterations: loop ? Infinity : 1,
        delay: -progress * duration,
        easing: loop ? 'linear' : 'ease-out',
    });
}

function breeze(leaf, index, count) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    // 将初始进度分段随机化，避免刚打开页面时叶子挤在一处。
    const progress = (index + Math.random()) / count;
    if (home.value) {
        const start = random(0, height * 0.55);
        const lift = random(32, 78);
        animateLeaf(leaf, { duration: random(14000, 28000), loop: true, progress }, t => [
            width + 24 - (width + 48) * t,
            start + t * height * 0.46 - lift * Math.sin(t * Math.PI * 4),
        ]);
    } else {
        // 正文页只沿两边飘落，窄屏时缩小摆幅。
        const margin = Math.min(width * 0.05, 72);
        const phase = random(0, 2 * Math.PI);
        // 相邻两片是一枫一竹，成对分配到左右两侧。
        const left = index % 4 < 2;
        animateLeaf(leaf, { duration: random(13500, 22000), loop: true, progress }, t => {
            const offset = margin * (0.7 + 0.6 * Math.sin(t * 12 + phase));
            return [left ? offset - 8 : width - offset - 8, height * t];
        });
    }
}

watch([layer, home], ([container], _, cleanup) => {
    if (!container) return;
    const leaves = [...container.children];
    const cancel = leaf => leaf.getAnimations().forEach(animation => animation.cancel());

    function scatter(event) {
        if (!event.detail || event.defaultPrevented || !event.target.isConnected) return;
        if (event.target.closest('a, button, input, textarea, select, pre, [contenteditable]')) return;
        if (!window.getSelection()?.isCollapsed) return;

        // 连续点击复用同一批叶子。
        const direction = event.clientX < innerWidth * 0.5 ? 1 : -1;
        for (const leaf of leaves.slice(maxLeaves)) {
            cancel(leaf);
            const distance = direction * random(65, 240);
            const lift = random(40, 120);
            animateLeaf(leaf, { duration: random(1150, 2300) }, t => [
                event.clientX + distance * t,
                event.clientY + 70 * t - lift * Math.sin(t * Math.PI),
            ]);
        }
    }

    function start() {
        leaves.forEach(cancel);
        const homeCount = innerWidth < 720 ? 16 : maxLeaves;
        const articleCount = innerWidth < 720 ? 12 : 20;
        const count = home.value ? homeCount : articleCount;
        leaves.slice(0, count).forEach((leaf, index) => breeze(leaf, index, count));
    }

    start();
    window.addEventListener('click', scatter);
    window.addEventListener('resize', start);
    cleanup(() => {
        leaves.forEach(cancel);
        window.removeEventListener('click', scatter);
        window.removeEventListener('resize', start);
    });
});
</script>

<template>
    <button
        type="button"
        class="wind-toggle"
        aria-label="风吹落叶动效"
        :aria-pressed="enabled"
        :title="enabled ? '关闭风吹落叶' : '开启风吹落叶'"
        @click="toggle"
    >
        <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            aria-hidden="true"
        >
            <path d="M2 8h9a3 3 0 1 0-3-3M3 12h16a3 3 0 1 0-3-3M5 16h9a3 3 0 1 1-3 3" />
            <path v-if="!enabled" d="M3 3l18 18" />
        </svg>
    </button>
    <Teleport v-if="enabled" to="body">
        <div ref="layer" class="wind-layer" :class="{ 'over-paper': !home }" aria-hidden="true">
            <i v-for="index in maxLeaves + gustSize" :key="index" />
        </div>
    </Teleport>
</template>

<style scoped>
.wind-toggle {
    display: inline-flex;
    border: none;
    background: none;
    color: var(--vp-c-text-mute);
    padding: 6px;
    cursor: pointer;
}

.wind-toggle:hover {
    color: var(--vp-c-accent);
}

.wind-layer {
    position: fixed;
    inset: 0;
    z-index: 1;
    overflow: hidden;
    pointer-events: none;
    mask-image: linear-gradient(to bottom, transparent var(--navbar-height), black 14%, black 55%, transparent 85%);
}

.over-paper {
    opacity: 0.38;
    mask-image: none;
}

i {
    position: absolute;
    width: 16px;
    height: 14px;
    top: 0;
    left: 0;
    opacity: 0;
    background: linear-gradient(110deg, #c04119 35%, #f28a33 70%);
    clip-path: polygon(
        46% 78%,
        9% 70%,
        20% 61%,
        0 39%,
        23% 44%,
        26% 31%,
        39% 45%,
        38% 20%,
        45% 24%,
        51% 0,
        57% 25%,
        65% 18%,
        61% 47%,
        76% 32%,
        78% 43%,
        100% 37%,
        83% 58%,
        90% 68%,
        53% 78%,
        51% 100%,
        47% 100%
    );
}

i:nth-child(even) {
    width: 14px;
    height: 7px;
    border-radius: 100% 0;
    clip-path: none;
    background: linear-gradient(25deg, #2e7670, #91aea3);
}

i:nth-child(3n) {
    width: 11px;
    height: 9px;
}

@media print {
    .wind-layer {
        display: none;
    }
}
</style>
