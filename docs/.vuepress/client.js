import { defineSearchConfig } from '@vuepress/plugin-slimsearch/client';
import { defineClientConfig } from 'vuepress/client';
import WindHome from './theme/WindHome.vue';
import WindEffect from './theme/WindEffect.vue';
import './theme/wind-theme.less';

// 中文短语会拆成多个词，要求同时命中，减少只匹配其中一个词的结果。
defineSearchConfig({ combineWith: 'AND' });

export default defineClientConfig({
    layouts: { WindHome },
    enhance({ app }) {
        app.component('WindEffect', WindEffect);
    },
});
