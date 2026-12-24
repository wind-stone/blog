# Skills

## 推荐文章

- [面试官皱眉：“Claude Code 你用了半年，你懂 Skills 吗？”我反问：“不就是写了步骤的 markdown 吗”，他：今天就到这吧](https://mp.weixin.qq.com/s/CIPa2c-JVB-mSI0YDEB7AA)
- [Claude Code 官方文档：Skills](https://code.claude.com/docs/en/skills)

## 目录结构

以部署服务的 Skill 为例，只有 `SKILL.md` 是必需的，其他文件可以按需添加。

```shell
deploy-service/
├── SKILL.md               # 唯一必需：何时用我 + 操作指引 + 坑点清单
├── references/            # （可选）参考资料，正文放不下的细节放这里
│   ├── api.md             # 部署平台 API 的详细参数和示例
│   └── troubleshooting.md # 部署失败时的排查手册
├── scripts/               # （可选）现成的可执行脚本
│   ├── smoke_test.sh      # 冒烟测试
│   └── rollback.sh        # 一键回滚
└── assets/                # （可选）输出模板等静态资源
    └── release_note.md    # 发布报告的固定格式
```

## 加载时机和内容

在普通会话中，Claude Code 默认会把可用 Skill 的名称和描述放进上下文。Claude 可以根据你的请求和这份清单选择合适的 Skill，你也可以直接输入 `/deploy-service` 来调用它。调用时，Claude Code 才会加载 `SKILL.md` 正文。

如果你希望自己决定什么时候部署，可以在 `SKILL.md` 顶部的 YAML 配置中设置 `disable-model-invocation: true`。这样 Claude Code 会从清单中隐藏这个 Skill 的描述，Claude 也不会自动调用它。

### Skill 清单占用多少上下文？

Claude Code 默认按模型上下文窗口的 **1%** 计算 Skill 清单的字符预算。如果装的 Skill 太多，清单里放不下所有描述，会发生什么？

![Skill 清单从宽松到爆满的三种状态](./images/skills-size-in-context.webp)

::: tip 原图与官方文档的差异

图中的 1% 与默认设置一致。根据 [Claude Code 官方文档](https://code.claude.com/docs/en/skills#skill-descriptions-are-cut-short)，清单超出预算时，系统会**优先保留常用 Skill 的描述**。

| 场景 | 原图中的处理方式          | 当前官方规则                                    |
| ---- | ------------------------- | ----------------------------------------------- |
| 宽松 | 每个 Skill 都显示完整描述 | 与原图一致，单条描述仍有长度上限                |
| 拥挤 | 按比例缩短所有描述        | 从调用次数最少的 Skill 开始，逐条省略描述       |
| 爆满 | 所有 Skill 都只剩名称     | 保留所有名称，预算允许时仍显示常用 Skill 的描述 |

**单条描述**另有长度限制。`description` 和 `when_to_use` 合计默认最多 **1,536 个字符**，超出的部分会被截去。

:::

假设你经常用 `review`，很少用 `rollback`，而清单的预算只够放下其中一条描述。Claude Code 会保留 `review` 的描述，`rollback` 则只显示名称。

可以用 `/context` 查看清单实际占用的上下文。需要调整时，`skillListingMaxDescChars` 控制单条描述的字符上限，`skillListingBudgetFraction` 控制整张清单的预算比例。

### 全文加载时序

这种按需加载的方式叫作**渐进式披露（Progressive Disclosure）**。以默认配置下的 `deploy-service` 为例，加载过程可以分成三步。

1. 会话开始时，Claude 先看到清单中的名称和描述。
2. 调用 `deploy-service` 时，Claude 读到 `SKILL.md` 里的部署步骤。
3. 如果部署失败，Claude 可以再按需读取 `references/troubleshooting.md` 排查原因。

![调用 Skill 后读取正文和参考文件的时序](./images/skill-load-sequence.webp)
![渐进式披露的三个层次](./images/skill-load-sequence2.webp)

写 `description` 时，把最常见的使用场景放在开头。比如，写成“部署服务到测试环境并执行冒烟测试”，比只写“部署工具”更容易让 Claude 判断何时该用它。
