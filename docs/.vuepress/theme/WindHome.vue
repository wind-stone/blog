<script setup>
import { ref } from 'vue';
import { Content, RouteLink, useRouter } from 'vuepress/client';
import Layout from '@theme-hope/layouts/base/Layout';
import WindLandscape from './WindLandscape.vue';

const topics = [
    [
        {
            title: '前端基础',
            text: '浏览器原理',
            path: '/frontend-fundamentals/browser-env/browser/how-browsers-work.html',
        },
        { title: 'Vue 源码', text: '深入 Vue 2.x', path: '/vue/source-study/' },
        { title: '全栈开发', text: 'NestJS 入门', path: '/full-stack/backend/nestjs/ioc-and-di.html' },
        { title: '大模型', text: '从原理到应用', path: '/llm/knowledge/rag/' },
    ],
    [
        {
            title: 'CSS 动画',
            text: '动效实验',
            path: '/frontend-fundamentals/animation-effects/complicated-animations-with-animation-delay.html',
        },
        { title: '面试笔记', text: '排序算法对比', path: '/interview/algorithm/sorting-algorithm/' },
        { title: '生活随记', text: '旅途中的足迹', path: '/wander/outdoor/' },
        {
            title: 'WebGL',
            text: '图形编程实例',
            path: '/webgl-programming-guide/examples/ch04/rotating-triangle-with-button.html',
        },
    ],
];

const articles = [
    { tag: 'Vue', title: 'Vue 是如何收集依赖的？', path: '/vue/source-study/observer/dep-collection.html' },
    { tag: '大模型', title: '流式响应的中断与重连', path: '/llm/frontend/stream-response-and-abort.html' },
    {
        tag: 'JavaScript',
        title: '事件循环与定时器',
        path: '/frontend-fundamentals/js/execution-mechanism/event-loop.html',
    },
    { tag: 'CSS', title: '实现渐变阴影', path: '/frontend-fundamentals/animation-effects/gradient-shadows.html' },
    { tag: '面试', title: '防抖和节流', path: '/interview/javascript/performance-optimization/debounce-throttle/' },
    { tag: 'Vue', title: '读懂 nextTick 的实现', path: '/vue/source-study/util/next-tick.html' },
];

const group = ref(0);
const router = useRouter();
const readingList = [...topics.flat(), ...articles];

function randomArticle() {
    router.push(readingList[Math.floor(Math.random() * readingList.length)].path);
}
</script>

<template>
    <Layout>
        <main id="main-content" class="vp-page" aria-labelledby="main-title" lang="zh-CN">
            <header class="landscape">
                <WindLandscape />
                <div class="inscription">
                    <h1 id="main-title">
                        <span class="sr-only">风动之石的博客</span>
                        <img class="calligraphy" src="/images/home/title.webp" alt="" width="1096" height="312" />
                        <img class="seal" src="/images/home/seal.webp" alt="" width="144" height="264" />
                    </h1>
                    <p>记录工作，记录生活</p>
                    <div class="reading-actions">
                        <a href="#reading">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                    d="M12 6C9 4 5 4 2 4.5V19c3-.5 7-.5 10 1.5 3-2 7-2 10-1.5V4.5C19 4 15 4 12 6Zm0 0v14"
                                />
                            </svg>
                            开始阅读
                        </a>
                        <button type="button" @click="randomArticle">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                    d="M3 6h2c2 0 3.5 1.4 4.5 3M14.5 15c1 1.6 2.5 3 4.5 3h2m-3-3 3 3-3 3M3 18h2c6 0 8-12 14-12h2m-3-3 3 3-3 3"
                                />
                            </svg>
                            随机一篇
                        </button>
                    </div>
                </div>
            </header>

            <div id="reading" class="bookshelf" tabindex="-1">
                <section aria-labelledby="topics-title">
                    <div class="section-heading">
                        <h2 id="topics-title">
                            <svg class="peaks" viewBox="0 0 40 32" aria-hidden="true">
                                <circle cx="28" cy="9" r="5" fill="#de6141" stroke="none" />
                                <path
                                    d="M1 26c5-4 8-16 14-19 3 1 8 14 13 17M19 19c5-2 5-5 8-4 3 1 6 8 12 10M7 26l7-12-2 9m6 2 2-5 5 6"
                                />
                            </svg>
                            探索专题
                        </h2>
                        <button type="button" @click="group = (group + 1) % topics.length">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M21 4v6h-6M3 20v-6h6M4 9a8.5 8.5 0 0 1 15-2l2 3M3 14l2 3a8.5 8.5 0 0 0 15-2" />
                            </svg>
                            换一组
                        </button>
                    </div>
                    <div class="topics" aria-live="polite">
                        <RouteLink v-for="topic in topics[group]" :key="topic.path" class="topic" :to="topic.path">
                            <strong>{{ topic.title }}</strong>
                            <span>{{ topic.text }}</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-6-6 6 6-6 6" /></svg>
                        </RouteLink>
                    </div>
                </section>
                <section class="articles" aria-labelledby="articles-title">
                    <h2 id="articles-title">
                        <svg viewBox="0 0 28 28" aria-hidden="true">
                            <path d="m3 25 11-12m-6 7C7 8 14 4 26 2c-2 7-3 9-6 11l-4 1 2 1c-2 4-6 5-10 5Z" />
                        </svg>
                        精选文章
                    </h2>
                    <RouteLink v-for="article in articles" :key="article.path" :to="article.path">
                        <span>{{ article.tag }}</span>
                        {{ article.title }}
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-6-6 6 6-6 6" /></svg>
                    </RouteLink>
                </section>
                <Content id="markdown-content" />
            </div>
        </main>
    </Layout>
</template>

<style lang="less" scoped>
main {
    svg {
        flex: none;
        width: 1.2em;
        height: 1.2em;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.7;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    button {
        border: 0;
        background: none;
        cursor: pointer;
        font: inherit;
    }

    a,
    button {
        color: inherit;
        text-decoration: none;
        transition:
            color 0.2s,
            background 0.2s,
            transform 0.25s,
            box-shadow 0.25s;
        &:focus-visible {
            outline: 3px solid var(--sun);
            outline-offset: 4px;
        }
    }
}

.landscape {
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    max-width: 128rem;
    min-height: clamp(24rem, 38.75vw, 49.6rem);
    margin-inline: auto;

    @media (min-width: 128rem) {
        mask-image: linear-gradient(to right, transparent, black 9%, black 91%, transparent);
    }
}

.panorama {
    left: 50%;
    transform: translateX(-50%);
}

.inscription {
    position: relative;
    width: min(37vw, 42rem);
    margin-inline-start: max(8%, calc(50% - 46rem));
    padding-block: 2rem 5.5rem;
    text-align: center;

    h1 {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 2.4%;
        margin: 0;
    }

    img {
        height: auto;
    }

    .calligraphy {
        width: 86%;
        [data-theme='dark'] & {
            filter: brightness(0) invert(0.96);
        }
    }

    .seal {
        width: 6.3%;
        transform: translateY(-12%);
    }

    p {
        margin: 1rem 0 2.1rem;
        color: var(--ink);
        font: 600 clamp(1.1rem, 1.55vw, 1.65rem)/1.6 var(--serif);
        letter-spacing: 0.26em;
        text-indent: 0.26em;
    }
}

.reading-actions {
    display: flex;
    justify-content: center;
    gap: 1.1rem;

    a,
    button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.6rem;
        min-height: 2.875rem;
        padding-inline: 1.6rem;
        border-radius: 2rem;
        border: 1px solid var(--jade);
        font-weight: 500;
        letter-spacing: 0.04em;
        line-height: 1.4;
        box-sizing: border-box;
        background: color-mix(in srgb, var(--paper) 85%, transparent);
        color: var(--jade);

        &:hover {
            box-shadow: 0 6px 16px rgb(27 74 74 / 16%);
            transform: translateY(-3px);
        }
    }

    a {
        background: var(--jade);
        color: var(--paper);
    }
}

.bookshelf {
    width: min(84%, 74rem);
    margin: 0 auto;
    padding: 1.3rem 0 4rem;
    scroll-margin-top: var(--navbar-height);
    outline: none;

    h2 {
        display: flex;
        gap: 0.65rem;
        align-items: center;
        margin: 0;
        border: 0;
        padding: 0;
        color: var(--ink);
        font: 800 1.65rem/1.4 var(--serif);
        letter-spacing: 0.06em;
    }

    .peaks {
        width: 2.35rem;
        height: 2rem;
    }
}

.section-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.3rem;

    button {
        display: inline-flex;
        gap: 0.4rem;
        padding: 0.6rem 0.25rem;
        align-items: center;
        color: var(--muted);
        font-size: 0.9rem;

        &:hover {
            color: var(--sun);
        }
    }
}

.topics {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: clamp(0.8rem, 1.5vw, 1.5rem);
}

.topic {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    box-sizing: border-box;
    padding: clamp(1.15rem, 1.8vw, 1.65rem);
    aspect-ratio: 1.73;
    border-radius: 1rem;
    background: var(--vp-c-bg-soft);

    &:nth-child(1) {
        --scene: url('/images/home/bamboo.webp');
        --tone: #18594e;
    }
    &:nth-child(2) {
        --scene: url('/images/home/tower.webp');
        --tone: #214f71;
    }
    &:nth-child(3) {
        --scene: url('/images/home/maple.webp');
        --tone: #883f24;
    }
    &:nth-child(4) {
        --scene: url('/images/home/moon.webp');
        --tone: #544878;
    }

    &::before {
        content: '';
        position: absolute;
        z-index: -1;
        inset: 0;
        background: var(--scene) center / cover;
        transition: transform 0.5s;
    }

    strong {
        font: 800 clamp(1.25rem, 1.65vw, 1.6rem)/1.4 var(--serif);
        color: var(--tone);
    }

    span {
        margin: 0.45rem 0 1rem;
        font-size: 0.875rem;
        color: #354445;
    }

    svg {
        width: 1.5rem;
        height: 1.5rem;
        color: var(--tone);
        margin-top: auto;
        transition: transform 0.3s;
    }

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 24px rgb(34 51 51 / 12%);
        &::before {
            transform: scale(1.055);
        }
        svg {
            transform: translateX(6px);
        }
    }

    [data-theme='dark'] & {
        &::before {
            background-image:
                linear-gradient(105deg, var(--tone), rgb(12 31 41 / 76%) 44%, rgb(12 31 41 / 25%)), var(--scene);
        }
        strong,
        span,
        svg {
            color: var(--ink);
        }
    }
}

.articles {
    margin-block: 3rem;

    h2 {
        margin-bottom: 0.75rem;
    }

    a {
        display: flex;
        gap: 1rem;
        padding: 1.1rem 0;
        align-items: center;
        border-bottom: 1px solid var(--rule);

        &:hover {
            color: var(--sun);
        }
    }

    span {
        flex: 0 0 7rem;
        font-size: 0.9rem;
        color: var(--muted);
    }

    svg {
        margin-inline-start: auto;
    }
    h2 svg {
        margin: 0;
    }
}

@media (max-width: 1050px) {
    .inscription {
        width: 42%;
        margin-inline-start: 4%;
    }
    .topics {
        grid-template-columns: repeat(2, 1fr);
    }
    .topic {
        aspect-ratio: 2;
    }
    .reading-actions {
        gap: 0.75rem;
        a,
        button {
            padding-inline: 1rem;
        }
    }
}

@media (max-width: 760px) {
    .landscape {
        --scene-height: clamp(18rem, 62vw, 25rem);
        align-items: flex-start;
        min-height: 0;
        padding-bottom: calc(var(--scene-height) * 0.94);
    }

    .panorama {
        height: var(--scene-height);
        left: 83%;
        transform: translateX(-83%);
        mask-image: linear-gradient(transparent, black 18%);
    }

    .inscription {
        width: min(84%, 25rem);
        margin: 0 auto;
        padding: 2.3rem 0 0;
        p {
            margin: 0.5rem 0 1.35rem;
        }
    }

    .reading-actions {
        a,
        button {
            font-size: 0.9rem;
            min-height: 2.65rem;
        }
    }

    .bookshelf {
        width: 91%;
        padding-top: 0.5rem;
        h2 {
            font-size: 1.35rem;
        }
    }

    .section-heading {
        margin-bottom: 0.75rem;
    }

    .topic {
        min-height: clamp(8.25rem, 24vw, 10rem);
        aspect-ratio: auto;
        padding: 1rem 0.8rem;
        border-radius: 0.75rem;
        strong {
            font-size: 1.1rem;
        }
        span {
            font-size: 0.75rem;
        }
        &::before {
            background-position: 60% center;
        }
    }

    .articles {
        margin: 2rem auto;
        a {
            gap: 0.5rem;
            font-size: 0.92rem;
        }
        span {
            flex-basis: 5rem;
            font-size: 0.75rem;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    main * {
        transition: none !important;
    }
    .topic::before {
        transition: none;
    }
}
</style>
