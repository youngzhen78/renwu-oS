# Execution OS｜超级 Prompt 补充意见

> 本文档是对原始"超级 Prompt"的补充，结合 PRD 评审与 UI Demo 阶段发现的问题，直接追加到超级 Prompt 末尾使用。

---

## 1. 业务逻辑补充

### 1.1 重复事项生成时机

原 PRD 说明"下一次事项单独生成"，但未定义触发时机。请按以下规则实现：

- 在 `refreshOverdueItems()` 函数中，同时检测今天是否已存在对应的 recurring item
- 若当天不存在，则自动生成一条新事项（`date` 为今天，`status` 为 `pending`）
- 生成逻辑放在 `lib/item-utils.ts` 中，命名为 `generateRecurringItems(items: Item[]): Item[]`

### 1.2 删除任务时的事项处理

执行 `deleteTask(taskId)` 时：

- **不删除**属于该任务的事项
- 将这些事项的 `taskId` 置为 `undefined`，使其成为独立事项
- 避免数据丢失

### 1.3 overdue 刷新时机

`refreshOverdueItems()` 只在根 `layout.tsx` 的 `useEffect` 中执行一次，不在每个子页面重复调用，避免多次触发。

```ts
// app/layout.tsx
useEffect(() => {
  useAppStore.getState().refreshOverdueItems()
  useAppStore.getState().generateRecurringItems()
}, [])
```

### 1.4 提示语补全

`generateDailyInsight()` 补充缺失的场景：今天所有事项均已完成时，返回：

```ts
if (activeItems.length === 0 && items.length > 0) {
  return "今天的事都搞定了，好好休息。"
}
```

---

## 2. Today 页面：日历交互设计

这是与原 PRD 差异最大的部分，需重点实现。

### 2.1 日历区域结构

Today 页面顶部增加月视图日历，支持收起/展开：

- **展开状态**：显示完整月份网格（6行 × 7列）
- **收起状态**：只显示当前选中日期所在的那一周（周视图条）
- 切换方式：点击日历底部的拖动把手（handle bar）

### 2.2 日历组件层次

```
TodayPage
  └── CalendarPanel          ← 新增组件
        ├── CalendarHeader   （月份标题 + 翻月按钮 + "今天"按钮）
        ├── WeekdayRow       （日一二三四五六）
        ├── MonthGrid        （展开时显示）
        ├── WeekStrip        （收起时显示）
        └── CollapseHandle   （底部把手，点击触发收起/展开）
  └── ItemsArea              （日历下方，随选中日期动态渲染）
```

### 2.3 收起/展开逻辑

```ts
const MONTH_HEIGHT = 310  // px，含 header + weekday + 6行网格 + handle
const WEEK_HEIGHT = 100   // px，含 header + weekday + 1行周视图 + handle

// 用 CSS transition 做高度动画
transition: height 0.35s cubic-bezier(0.4, 0, 0.2, 1)
```

- 收起时，日历区域高度从 `MONTH_HEIGHT` 过渡到 `WEEK_HEIGHT`
- `CalendarPanel` 用 `overflow: hidden` 裁切内容

### 2.4 "今天"按钮行为

日历 Header 右侧放置"今天"按钮：

- 点击后：`selectedDate` 重置为今天，月份跳回今天所在月，日历重新渲染
- 按钮样式：小号边框按钮，蓝色描边，不填充背景

### 2.5 日期格子上的事项指示点

每个有事项的日期格子下方显示最多 3 个小圆点：

| 点的颜色 | 含义 |
|---|---|
| 蓝色 `#378ADD` | 待完成事项 |
| 浅绿 `#9FE1CB` | 已完成事项 |
| 红色 `#E24B4A` | 逾期事项 |

### 2.6 点击日期后的行为

- `selectedDate` 更新为点击的日期
- 日历下方的事项列表（`ItemsArea`）立即切换，无需跳页
- 今天以外的日期，隐藏提示语卡片（`DailyInsightCard`）

### 2.7 周视图切换日期

收起状态下，点击周视图中的日期：

- 更新 `selectedDate`
- 若点击的是其他周的日期（从展开月视图带入），周视图跳到对应周

---

## 3. UI 细节补充

### 3.1 日历把手样式

```css
.cal-handle {
  width: 36px;
  height: 4px;
  border-radius: 4px;
  background: var(--color-border-secondary);
  margin: 4px auto 6px;
  cursor: pointer;
}
```

### 3.2 日期格子尺寸建议

- 每格高度约 `42px`，宽度自动均分（7列）
- 日期数字居中，直径 `30px` 圆形背景（today/selected 状态）
- 今天：蓝色实心圆 `#378ADD`，白色文字
- 选中（非今天）：浅蓝填充 `#E6F1FB`，深蓝文字 `#185FA5`

### 3.3 周末颜色

- 周日列：红色 `#E24B4A`（今天/选中状态颜色优先）
- 周六列：蓝色 `#378ADD`

### 3.4 逾期事项样式

ItemRow 中逾期事项不使用刺眼红色背景，仅在 meta 信息区加弱提示：

```
meta 文字：已逾期（灰色）
```

不改变行背景色，不加红色边框。

---

## 4. 日期选择器实现

ItemEditorModal 中的日期字段，当前阶段使用 HTML 原生 `<input type="date">`，不引入第三方日历组件。

```tsx
<input
  type="date"
  value={date}
  onChange={e => setDate(e.target.value)}
  className="w-full bg-gray-100 rounded-xl px-3 py-2.5 text-sm"
/>
```

后续如需美化，可替换为自定义组件，接口保持一致。

---

## 5. 开发优先级调整建议

在原 PRD Phase 1 基础上，调整如下：

| 优先级 | 内容 | 说明 |
|---|---|---|
| P0 | CalendarPanel 组件（含收起/展开） | Today 页面核心交互，优先完成 |
| P0 | refreshOverdueItems + generateRecurringItems | 数据正确性基础 |
| P1 | ItemEditorModal 日期选择器 | 用原生 input，快速完成 |
| P1 | deleteTask 时 taskId 置 undefined | 数据安全 |
| P2 | 提示语补全（全部完成场景） | 体验细节 |

---

## 6. 验收补充标准

在原 PRD 第 21 节验收标准基础上，补充：

- [ ] Today 页面日历可正常收起与展开，动画流畅
- [ ] 收起后显示当前选中日期所在周
- [ ] 点击"今天"按钮可跳回今天，月份同步重置
- [ ] 日期格子上的指示点颜色正确区分待完成/完成/逾期
- [ ] 点击不同日期，下方事项列表正确切换，不跳页
- [ ] 删除任务后，原属事项的 taskId 变为空，事项本身保留
- [ ] 重复事项在当天未生成时，进入页面自动创建
- [ ] 今天所有事项完成后，提示语正确显示"好好休息"

---

*文档生成时间：2026年4月4日*
*基于 PRD 评审 + UI Demo 阶段讨论汇总*
