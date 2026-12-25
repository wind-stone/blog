# 198. 打家劫舍[中等]

- 题目：[198. 打家劫舍](https://leetcode.cn/problems/house-robber/description/)
- 题解：[打家劫舍](https://leetcode.cn/problems/house-robber/solutions/263856/da-jia-jie-she-by-leetcode-solution/)
- 系列题目：
    - [213. 打家劫舍 II](/interview/algorithm/leetcode/213-house-robber-ii.md)

## AC 代码

动态规划版用数组记录每间房屋对应的最高总金额。由于每一步只依赖前两间房屋的结果，空间优化版只保留这两个值。

::: code-tabs

@tab 动态规划

```js
/**
 * @param {number[]} nums
 * @return {number}
 */

var rob = function (nums) {
    if (!nums || !nums.length) {
        return 0;
    }

    const len = nums.length;
    if (len === 1) {
        return nums[0];
    }

    const dp = [];

    dp[0] = nums[0];
    dp[1] = Math.max(nums[0], nums[1]);

    for (let i = 2; i < len; i++) {
        dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i]);
    }

    return dp[len - 1];
};
```

@tab 空间优化

```js
var rob = function (nums) {
    if (!nums || !nums.length) {
        return 0;
    }

    const len = nums.length;
    if (len === 1) {
        return nums[0];
    }

    const dp = [];

    let first = nums[0];
    let second = Math.max(nums[0], nums[1]);

    for (let i = 2; i < len; i++) {
        const res = Math.max(second, first + nums[i]);
        first = second;
        second = res;
    }

    return second;
};
```

:::

复杂度分析

- 时间复杂度：O(n)，其中 n 是数组长度。只需要对数组遍历一次。
- 空间复杂度取决于保存的状态。动态规划版使用 O(n) 的数组，空间优化版只需 O(1) 的额外空间。
