<template>
    <div class="panorama" aria-hidden="true" />
</template>

<style lang="less" scoped>
// 小舟和湖面共用 1600 × 620 的画幅，裁切时保持水线对齐。
.panorama {
    position: absolute;
    bottom: 0;
    height: 100%;
    aspect-ratio: 1600 / 620;
    background: var(--painting) center / cover;

    &::after {
        content: '';
        position: absolute;
        left: 49.625%;
        top: 72.58%;
        width: 13%;
        aspect-ratio: 208 / 88;
        background: url('/images/home/boat.webp') center / contain no-repeat;
        animation:
            float-boat 5s ease-in-out infinite alternate,
            cross-lake 32s ease-in-out infinite alternate;
        animation-play-state: paused;
    }

    .theme-container:has(.wind-toggle[aria-pressed='true']) &::after {
        animation-play-state: running;
    }
}

@keyframes float-boat {
    0% {
        transform: translateY(-1%) rotate(-1deg);
    }
    60% {
        transform: translateY(1.5%) rotate(0.8deg);
    }
    100% {
        transform: rotate(-0.4deg);
    }
}

@keyframes cross-lake {
    from {
        translate: -12% 0;
    }
    to {
        translate: 45% 0;
    }
}
</style>
