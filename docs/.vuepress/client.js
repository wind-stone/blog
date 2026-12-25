import { defineSearchConfig } from '@vuepress/plugin-slimsearch/client';
import { defineClientConfig } from 'vuepress/client';

// 中文短语会拆成多个词，要求同时命中，减少只匹配其中一个词的结果。
defineSearchConfig({ combineWith: 'AND' });

export default defineClientConfig({});
