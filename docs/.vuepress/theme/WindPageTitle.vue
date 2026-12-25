<script setup>
import { useFrontmatter } from 'vuepress/client';
import PageTitle from 'vuepress-theme-hope/components/base/PageTitle';
import WindLandscape from './WindLandscape.vue';

const frontmatter = useFrontmatter();
</script>

<template>
    <header class="wind-heading">
        <PageTitle />
        <div v-if="!frontmatter.cover" class="chapter-art">
            <WindLandscape />
        </div>
    </header>
</template>

<style lang="less">
@media screen {
    .theme-container:not(.wind-home) {
        .vp-page {
            position: relative;
            --scene-height: clamp(12rem, 15.4vw, 15.25rem);
        }

        .vp-breadcrumb {
            padding-top: 1.8rem;
            overflow-wrap: anywhere;
            font-size: 0.85rem;

            li,
            a {
                max-width: 100%;
            }
            [data-theme='dark'] & a:not(:hover) {
                color: var(--vp-c-text-mute);
            }
            a:hover {
                text-decoration: underline;
            }
            .is-active {
                display: none;
            }
        }

        .vp-page-title {
            padding-block: 1.25rem 1.4rem;

            h1 {
                font-size: clamp(1.75rem, 2.4vw, 2.4rem);
                text-wrap: pretty;
                overflow-wrap: anywhere;
            }

            hr {
                margin: 1.6rem 0 0;
                height: 1px;
                border: none;
                background: linear-gradient(to right, var(--sun) 2rem, var(--rule) 2rem, transparent 78%);
            }
        }

        .wind-heading:has(.chapter-art) {
            min-height: calc(var(--scene-height) - 3rem);
        }

        // 桌面端从导航栏下缘铺到右侧目录上方，窄屏改为随标题高度自然下移。
        .chapter-art {
            position: absolute;
            inset: var(--navbar-height) 0 auto;
            height: var(--scene-height);
            overflow: hidden;
            pointer-events: none;

            .panorama {
                right: 0;
                mask-image: linear-gradient(to right, transparent 12%, black 58%);
            }
        }

        @media (min-width: 960px) and (max-width: 1439px) {
            .vp-breadcrumb ol,
            .vp-page-title h1 {
                max-width: calc(100% - 14rem);
            }

            .chapter-art .panorama {
                mask-image: linear-gradient(to right, transparent 28%, black 59%);
            }
        }

        @media (max-width: 959px) {
            .vp-breadcrumb {
                padding-top: 1.25rem;
                font-size: 0.8rem;
            }

            .vp-breadcrumb li a {
                padding-inline: 0.25em;
            }

            .vp-breadcrumb li:first-child a {
                padding-inline-start: 0;
            }

            .vp-page-title {
                padding-block: 0.85rem 1.5rem;

                h1 {
                    font-size: clamp(1.4rem, 6.8vw, 1.85rem);
                }

                hr {
                    display: none;
                }
            }

            .chapter-art {
                position: relative;
                inset: auto;
                height: auto;
                aspect-ratio: 1600 / 620;
                margin: -1.8rem 0 0.5rem;
                mask-image: linear-gradient(transparent, black 32%);

                .panorama {
                    mask-image: none;
                }
            }
        }
    }
}
@media print {
    .chapter-art {
        display: none;
    }
}
</style>
