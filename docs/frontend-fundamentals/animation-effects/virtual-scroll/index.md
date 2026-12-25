# 虚拟滚动

## 参考文档

- [别再抱怨后端一次性传给你 1w 条数据了，几行代码教会你虚拟滚动！](https://juejin.cn/post/7301911743487590452)，简单版
- [花三个小时，完全掌握分片渲染和虚拟列表～](https://juejin.cn/post/7121551701731409934?searchId=2025091714474992EE8ABA620737BFC942)，完整版
- 长列表优化方案，[两行CSS让页面提升了近7倍渲染性能！](https://juejin.cn/post/7168629736838463525)
    - `content-visibility: auto`
    - `contain-intrinsic-size`

## 实现效果

### 元素高度相同且固定

<animation-effects-virtual-scroll-item-fixed-height-example></animation-effects-virtual-scroll-item-fixed-height-example>

<!-- 保留原源码小标题的锚点，兼容已分享的链接。 -->
<span id="父组件源码"></span><span id="高度固定虚拟滚动组件"></span>

::: code-tabs

@tab 父组件用法

@[code vue](@components/animation-effects/virtual-scroll/item-fixed-height-example.vue)

@tab 虚拟滚动组件

@[code vue](@components/animation-effects/virtual-scroll/item-fixed-height.vue)

:::

### 元素动态高度

<animation-effects-virtual-scroll-item-dynamic-height-example></animation-effects-virtual-scroll-item-dynamic-height-example>

<span id="父组件源码-1"></span><span id="动态高度虚拟滚动组件"></span>

::: code-tabs

@tab 父组件用法

@[code vue](@components/animation-effects/virtual-scroll/item-dynamic-height-example.vue)

@tab 虚拟滚动组件

@[code vue](@components/animation-effects/virtual-scroll/item-dynamic-height.vue)

:::

## 参考文档里的效果

[别再抱怨后端一次性传给你 1w 条数据了，几行代码教会你虚拟滚动！](https://juejin.cn/post/7301911743487590452)，这篇文档里的简版效果是这样的：

<animation-effects-virtual-scroll-simple></animation-effects-virtual-scroll-simple>
