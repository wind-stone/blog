import path from 'path';
import { defineUserConfig } from 'vuepress';
import { viteBundler } from '@vuepress/bundler-vite';
import { registerComponentsPlugin } from '@vuepress/plugin-register-components';
import { hopeTheme } from 'vuepress-theme-hope';
import navbar from './navbar';
import sidebar from './sidebar';

const componentsDir = path.resolve(__dirname, './components');

export default defineUserConfig({
    title: '风动之石的博客', // 网站的标题
    description: '记录工作，记录生活', // 网站的描述
    head: [
        // 额外的需要被注入到当前页面的 HTML <head> 中的标签
        [
            'link',
            {
                rel: 'icon',
                href: '/images/logo.png',
            },
        ],
    ],

    theme: hopeTheme(
        {
            hostname: 'https://blog.windstone.work',
            logo: '/images/logo.png',
            navbar,
            navbarLayout: {
                start: ['Brand'],
                center: ['Links'],
                end: ['Language', 'Repo', 'WindEffect', 'Outlook', 'Search'],
            },
            sidebar,
            locales: {
                '/': { metaLocales: { toc: '本篇目录', prev: '上一篇', next: '下一篇', print: '打印' } },
            },
            lastUpdated: false,
            contributors: false,
            markdown: {
                highlighter: {
                    type: 'shiki',
                    // Vue 示例内嵌的 Less 需要提前加载语法，避免高亮结果依赖文章的处理顺序。
                    langs: ['less'],
                    langAlias: { wxml: 'html' },
                },
                codeTabs: true,
                figure: true,
                imgLazyload: true,
                imgMark: false,
                imgSize: true,
                math: { type: 'mathjax' },
            },
            plugins: {
                icon: false, // 未使用图标插件，避免每页从 CDN 加载 Iconify
                slimsearch: {
                    indexContent: true,
                    suggestion: false,
                    locales: {
                        '/': {
                            placeholder: '搜索全文',
                            search: '搜索',
                            clear: '清空搜索框',
                            remove: '删除记录',
                            searching: '搜索中…',
                            cancel: '取消',
                            defaultTitle: '文章',
                            select: '选择',
                            navigate: '切换',
                            autocomplete: '自动补全',
                            exit: '关闭',
                            queryHistory: '搜索历史',
                            resultHistory: '最近访问',
                            emptyHistory: '暂无搜索历史',
                            emptyResult: '未找到相关内容',
                            loading: '正在加载搜索索引…',
                        },
                    },
                },
                watermark: {
                    enabled: true,
                    watermarkOptions: {
                        content: '风动之石的博客',
                        globalAlpha: 0.1,
                    },
                },
                photoSwipe: true,
                copyright: {
                    global: true,
                    author: '风动之石',
                    triggerLength: 10,
                },
                copyCode: true,
            },
        },
        { custom: true }
    ),

    alias: {
        '@theme-hope/components/base/PageTitle': path.resolve(__dirname, './theme/WindPageTitle.vue'),
        '@theme-hope/components/info/DateInfo': path.resolve(__dirname, './theme/DateInfo.vue'),
        '@theme-hope/components/appearance/ColorModeSwitch': path.resolve(__dirname, './theme/SiteColorMode.vue'),
    },

    // 开发配置项
    host: '127.0.0.1',
    debug: true, // 是否启用 Debug 模式
    open: true, // 是否在开发服务器启动后打开浏览器

    // markdown 配置
    markdown: {
        toc: {
            // 控制 [[TOC]] 默认行为
            level: [2, 3, 4, 5], // 决定哪些级别的标题会被显示在目录中，默认值为 [2, 3]
        },

        importCode: {
            handleImportPath: str => str.replace(/^@components/, componentsDir),
        },
    },

    plugins: [registerComponentsPlugin({ componentsDir })],

    templateDev: path.resolve(__dirname, './templates/index.dev.html'),
    templateBuild: path.resolve(__dirname, './templates/index.build.html'),

    bundler: viteBundler(),
    // 核心配置在这里
    // bundler: viteBundler({
    //     viteOptions: {
    //         resolve: {
    //             alias: {
    //             // 配置路径别名，与 tsconfig.json 保持一致
    //             '@source': path.resolve(__dirname, '../src'),
    //             '@components': path.resolve(__dirname, '../src/components')
    //             }
    //         },
    //         // 优化依赖预构建，确保 TS 文件被正确处理
    //         optimizeDeps: {
    //             include: ['vue']
    //         }
    //     }
    // }),
});
