# Execution OS｜AI 编码专用超结构 PRD + 超级 Prompt

## 0. 文档用途

这份文档不是给投资人看的，也不是普通 PRD。  
这是给 Codex / Cursor / Claude Code / GPT-5.4 Thinking 这类编码助手使用的**开发指令文档**。

目标是：

1. 让 AI 一次性理解产品定位
2. 让 AI 生成一个可运行的 React PWA 项目
3. 让项目在 Windows 上开发时呈现 iPhone 风格移动端界面
4. 后续方便继续迭代、改结构、加功能
5. 暂时不依赖后端、不需要登录、不需要云同步

---

## 1. 产品一句话定义

一个以**日历为主视图**、以**任务为组织结构**、以**事项为执行单元**的个人执行系统。

它不是传统 Todo App。  
它的核心是帮助用户每天明确：

- 今天要做什么
- 这些事情属于哪条任务主线
- 没做完怎么办
- 下一步该推进什么

---

## 2. 产品目标

### 2.1 核心目标
让用户每天打开 App 时，能快速进入执行状态，而不是面对杂乱列表。

### 2.2 当前阶段目标
先开发一个**仅供自己使用的 Web/PWA 版本**，在 Windows 电脑上开发，在浏览器中按 iPhone 尺寸显示；后续可在 iPhone Safari 中打开并添加到主屏幕。

### 2.3 非目标
当前版本不做：

- 用户登录
- 云同步
- 后端服务
- 多人协作
- 复杂通知系统
- AI 对话入口
- 复杂项目管理
- 复杂数据统计
- 复杂月视图拖拽排程
- 富文本编辑器
- 附件上传

---

## 3. 产品核心理念

### 3.1 三层结构
产品由三层组成：

1. **任务（Task）**：代表一条长期主线、目标或主题
2. **事项（Item）**：代表某一天要执行的具体动作
3. **日历（Today/Calendar）**：代表事项落地执行的时间视图

### 3.2 三层职责
- 任务回答：**为什么做 / 这条主线是什么**
- 事项回答：**具体做什么**
- 日历回答：**什么时候做**

### 3.3 设计原则
1. 日历是主视图，不是附属展示
2. 事项必须有日期
3. 时间段是可选项，不是强约束
4. 任务用于组织与思考，不用于机械统计进度
5. 日历页负责执行，任务页负责拆解与理解
6. 操作要轻、快、顺手
7. 所有数据先本地存储

---

## 4. 用户场景

### 4.1 每日执行
用户打开 Today 页面，看到：
- 今天日期
- 一句话提示
- 今天的事项
- 已完成事项
- 哪些事属于哪个任务

然后开始执行、完成、延期、调整。

### 4.2 任务拆解
用户进入某个任务页，思考：
- 这条任务主线还有哪些事情没做
- 每个事项的备注是什么
- 下一步还应该补什么事项

### 4.3 滚动推进
用户某件事今天没做完，不会消失。  
它可以被延期、顺延、重新安排，而不是被系统偷偷吞掉。

---

## 5. 信息架构

底部 Tab 只保留两个主入口：

1. **Today**
2. **Tasks**

后续如需扩展，可再加 Settings，但当前先不做成 Tab，可用右上角入口或隐藏页。

---

## 6. 数据模型定义

统一采用 TypeScript 类型定义。  
时间字段尽量简单，日期用 `YYYY-MM-DD` 字符串，时间戳用 `number`。

---

### 6.1 Task 类型

```ts
export type TaskCategory = "工作" | "生活" | "健康" | string

export type TaskStatus = "active" | "archived"

export interface Task {
  id: string
  title: string
  note?: string

  category: TaskCategory
  isImportant: boolean

  status: TaskStatus

  createdAt: number
  updatedAt: number
}
```

#### 字段说明
- `id`: 唯一标识
- `title`: 任务标题，例如“iOS App 开发”
- `note`: 任务备注，用于描述任务背景、意义、目标、原则
- `category`: 任务分类，默认支持“工作 / 生活 / 健康”
- `isImportant`: 是否重点任务
- `status`: 当前只需要 active / archived
- `createdAt`, `updatedAt`: 时间戳

---

### 6.2 Item 类型

```ts
export type TimeSlot = "morning" | "afternoon" | "evening"

export type ItemStatus = "pending" | "completed" | "overdue" | "skipped"

export type RecurrenceType = "daily" | "weekly"

export interface Item {
  id: string
  title: string
  note?: string

  date: string
  timeSlot?: TimeSlot

  status: ItemStatus

  taskId?: string

  isRecurring: boolean
  recurrenceType?: RecurrenceType

  originalDate?: string
  completedAt?: number

  isFocus?: boolean

  createdAt: number
  updatedAt: number
}
```

#### 字段说明
- `title`: 事项标题，只回答“做什么”
- `note`: 事项备注，描述步骤、注意点、解释
- `date`: 事项归属日期，必填
- `timeSlot`: 可选，上午/下午/晚上
- `status`: pending / completed / overdue / skipped
- `taskId`: 可选，归属任务
- `isRecurring`: 是否重复
- `recurrenceType`: 当前只支持 daily / weekly
- `originalDate`: 第一次延期前的原日期
- `completedAt`: 完成时间
- `isFocus`: 是否今日重点事项
- `createdAt`, `updatedAt`: 时间戳

---

## 7. 业务规则

### 7.1 事项与任务关系
- 一个事项最多属于一个任务
- 一个事项可以不属于任何任务
- 一个任务可以有多个事项
- 事项可以分散在多个日期中

### 7.2 事项必须有日期
任何事项都必须落在某一天。

### 7.3 时间段是可选属性
事项不要求必须设置时间段。  
只支持：
- 上午
- 下午
- 晚上

不支持具体时分。

### 7.4 事项完成后的展示
事项完成后：
- 不删除
- 不隐藏
- 以灰色 + 删除线显示
- 默认收纳在“已完成”区域

### 7.5 任务不显示进度条
原因：
- 事项数量不能代表真正进度
- 避免伪精确

### 7.6 任务页的真实意义
任务页用于：
1. 看一条任务线还有什么没做
2. 继续拆事项
3. 看任务备注与事项备注，理解背景与步骤

### 7.7 重复事项
当前只支持：
- 每天重复
- 每周重复

逻辑：
- 原事项保留
- 下一次事项单独生成
- 不覆盖历史记录

---

## 8. 状态流转规则

### 8.1 Item 状态定义
- `pending`: 未完成
- `completed`: 已完成
- `overdue`: 到期未完成
- `skipped`: 放弃

### 8.2 流转路径

```text
pending -> completed
pending -> overdue
overdue -> pending
pending -> skipped
overdue -> skipped
```

### 8.3 规则说明
#### 完成
点击完成按钮后：
- 状态改为 `completed`
- 记录 `completedAt`
- UI 变为灰色 + 删除线

#### 过期
当天结束后，仍为 `pending` 的事项可被标记为 `overdue`。  
当前版本不要求自动定时跑批，可通过页面进入时检测并懒更新。

#### 延期
延期的本质是：
- 改日期
- 状态回到 `pending`
- 若 `originalDate` 为空，则保存第一次延期前的原日期

#### 放弃
用户可主动将事项标记为 `skipped`

---

## 9. 今日提示语规则

Today 页面顶部展示一句话。

### 9.1 目标
- 不是聊天
- 不是长文案
- 不是 AI 对话
- 只是一句短提示

### 9.2 风格
可包含：
- 温和提醒
- 鼓励
- 轻建议

### 9.3 长度
建议 12~28 个汉字

### 9.4 第一版实现
先用规则生成，不接大模型。

### 9.5 示例逻辑

```ts
export function generateDailyInsight(items: Item[]): string {
  const activeItems = items.filter((i) => i.status !== "completed" && i.status !== "skipped")
  const overdueCount = activeItems.filter((i) => i.status === "overdue").length
  const focusCount = activeItems.filter((i) => i.isFocus).length

  if (activeItems.length === 0) {
    return "今天安排不多，可以安心调整节奏。"
  }

  if (overdueCount > 0) {
    return "先清掉旧任务，会让今天轻松很多。"
  }

  if (focusCount >= 2) {
    return "今天重点明确，先把最关键的推进。"
  }

  if (activeItems.length >= 7) {
    return "今天事情不少，先做最重要的一件。"
  }

  return "稳步推进今天的安排就很好。"
}
```

---

## 10. 页面结构与交互设计

---

### 10.1 全局 UI 原则

#### 布局
- 以 iPhone 宽度为基准设计
- 内容区域最大宽度约 390px
- 居中显示
- 让 Windows 浏览器中也呈现“像 iPhone”的效果

#### 风格
- 极简
- 干净
- 类 iOS
- 轻卡片 + 圆角 + 足够留白
- 不使用花哨配色
- 默认浅色主题即可，后续再加暗色

#### 交互
- 单手操作友好
- 底部主按钮清晰
- 弹层和表单尽量简洁

---

### 10.2 页面列表

必须实现以下页面：

1. TodayPage
2. TasksPage
3. TaskDetailPage
4. ItemEditorSheet / ItemEditorModal
5. TaskEditorSheet / TaskEditorModal

如需 Settings，可作为后续可选项。

---

### 10.3 TodayPage

#### 目标
Today 是产品主页面，也是日历主编辑页。

#### 顶部区域
显示：
- 今天日期
- “今天”标题或格式化日期
- 一句话提示语

#### 主体区域结构
按顺序显示：

1. 今日重点（如果存在）
2. 上午事项
3. 下午事项
4. 晚上事项
5. 其他事项（未设置时间段）
6. 已完成事项（折叠，默认收起）

#### 行为
支持：
- 点击勾选完成
- 点击事项进入编辑
- 一键延期到明天
- 删除事项
- 快速新增事项

#### 注意
- 日历页中只显示事项标题为主
- 不展示长备注正文
- 任务名可用弱提示方式显示，例如小字或标签

---

### 10.4 TasksPage

#### 目标
从“任务主线”的角度组织信息。

#### 显示内容
任务列表卡片，每个任务显示：
- 任务标题
- 分类标签
- 重点标记
- 未完成事项数（仅可作为弱提示，不是进度条）
- 可选展示一行任务备注摘要

#### 支持操作
- 新增任务
- 编辑任务
- 删除/归档任务
- 进入任务详情

#### 分组建议
可按 category 分组展示，如：
- 工作
- 生活
- 健康
- 其他

---

### 10.5 TaskDetailPage

#### 目标
用于理解和拆解某条任务线。

#### 头部显示
- 任务标题
- 分类
- 是否重点
- 任务备注全文

#### 事项列表
分成两个区：
1. 未完成事项
2. 已完成事项（折叠）

#### 每条事项显示
- 标题
- 日期
- 时间段
- 备注摘要（1~2 行，可选）
- 状态样式

#### 支持操作
- 新增事项（默认归属当前任务）
- 编辑事项
- 修改日期
- 改时间段
- 完成事项
- 延期
- 删除事项

---

### 10.6 ItemEditorModal

#### 用途
新增或编辑事项。

#### 字段
- 标题（必填）
- 备注（可选，多行文本）
- 日期（必填）
- 时间段（可选）
- 所属任务（可选）
- 是否重复
- 重复类型（daily / weekly）
- 是否重点事项
- 操作按钮：保存 / 删除（编辑模式下）

#### 交互要求
- 新建时默认日期为当前选中日期，若无上下文则为今天
- 若从 TaskDetailPage 新建，默认 taskId 为当前任务
- 若从 TodayPage 新建，默认 taskId 为空
- 表单不要太长，控制在单屏可滚动完成

---

### 10.7 TaskEditorModal

#### 字段
- 标题
- 备注
- 分类
- 是否重点
- 保存 / 删除（编辑模式）

---

## 11. 组件拆分建议

下面是建议的组件结构，供 AI 直接按模块生成。

```text
src/
  app/
    page.tsx
    layout.tsx
    globals.css

  components/
    shell/
      MobileShell.tsx
      BottomTabBar.tsx
      PageHeader.tsx

    today/
      TodayView.tsx
      DailyInsightCard.tsx
      ItemSection.tsx
      ItemRow.tsx
      CompletedSection.tsx
      QuickAddBar.tsx

    tasks/
      TasksView.tsx
      TaskCard.tsx
      TaskGroupSection.tsx
      TaskDetailView.tsx

    editor/
      ItemEditorModal.tsx
      TaskEditorModal.tsx

    common/
      EmptyState.tsx
      Badge.tsx
      SectionTitle.tsx
      ConfirmDialog.tsx

  store/
    useAppStore.ts

  lib/
    date.ts
    insight.ts
    storage.ts
    item-utils.ts
    task-utils.ts
    constants.ts

  types/
    index.ts
```

---

## 12. 状态管理设计（Zustand）

使用 Zustand 管理全局状态。  
数据直接同步到 localStorage。

---

### 12.1 Store 顶层结构

```ts
interface AppState {
  tasks: Task[]
  items: Item[]

  selectedDate: string
  activeTaskId?: string

  itemEditorOpen: boolean
  editingItemId?: string

  taskEditorOpen: boolean
  editingTaskId?: string

  setSelectedDate: (date: string) => void

  openNewItemEditor: (payload?: { date?: string; taskId?: string }) => void
  openEditItemEditor: (itemId: string) => void
  closeItemEditor: () => void

  openNewTaskEditor: () => void
  openEditTaskEditor: (taskId: string) => void
  closeTaskEditor: () => void

  createTask: (input: TaskInput) => void
  updateTask: (taskId: string, input: TaskInput) => void
  deleteTask: (taskId: string) => void
  archiveTask: (taskId: string) => void

  createItem: (input: ItemInput) => void
  updateItem: (itemId: string, input: ItemInput) => void
  deleteItem: (itemId: string) => void

  completeItem: (itemId: string) => void
  uncompleteItem: (itemId: string) => void
  postponeItemToTomorrow: (itemId: string) => void
  postponeItemToDate: (itemId: string, date: string) => void
  skipItem: (itemId: string) => void

  refreshOverdueItems: () => void
}
```

---

### 12.2 Store 行为要求

#### 初始化
- 从 localStorage 加载 tasks 和 items
- 若为空，返回空数组

#### 持久化
- 每次 tasks 或 items 改变后，自动写入 localStorage

#### 过期刷新
`refreshOverdueItems()` 在页面初始化时执行：
- 找出 `date < today` 且 `status === "pending"` 的事项
- 更新为 `overdue`

---

## 13. 工具函数设计

---

### 13.1 日期工具 `lib/date.ts`

需要提供以下方法：

```ts
formatDateLabel(date: string): string
getToday(): string
isPastDate(date: string): boolean
getTomorrow(date?: string): string
compareDate(a: string, b: string): number
```

---

### 13.2 事项工具 `lib/item-utils.ts`

需要提供：

```ts
getItemsByDate(items: Item[], date: string): Item[]
groupTodayItems(items: Item[]): {
  focus: Item[]
  morning: Item[]
  afternoon: Item[]
  evening: Item[]
  others: Item[]
  completed: Item[]
}
getPendingItemsForTask(items: Item[], taskId: string): Item[]
getCompletedItemsForTask(items: Item[], taskId: string): Item[]
countOpenItemsForTask(items: Item[], taskId: string): number
```

---

### 13.3 提示语工具 `lib/insight.ts`

```ts
generateDailyInsight(items: Item[]): string
```

---

### 13.4 本地存储工具 `lib/storage.ts`

```ts
loadTasks(): Task[]
saveTasks(tasks: Task[]): void
loadItems(): Item[]
saveItems(items: Item[]): void
```

---

## 14. UI 细节要求

### 14.1 MobileShell
- 页面整体放进一个最大宽度 390px 的容器
- 桌面端居中
- 背景可用浅灰
- 中间白色手机内容区
- 高度尽量模拟全屏手机体验
- 底部预留 TabBar 安全区空间

### 14.2 BottomTabBar
- 固定底部
- 只有两个 Tab：Today / Tasks
- 当前页面高亮
- 风格简洁，像 iOS 底栏

### 14.3 卡片与区域
- 提示语使用轻卡片
- 分组标题清晰
- Item 行高适中，方便触摸

### 14.4 ItemRow
每一行事项应包含：
- 左侧完成勾选按钮
- 中间标题与弱信息
- 右侧轻操作按钮（如延期、更多）

已完成状态：
- 标题删除线
- 颜色变灰

Overdue 状态：
- 可加轻微红色/橙色弱提示，但不要刺眼

### 14.5 空状态
无事项时要有友好空状态文案，例如：
- “今天还没有安排事项”
- “这个任务还没有拆出事项”

---

## 15. 交互细节规则

### 15.1 快速新增
Today 页面底部提供快速新增入口：
- 点击后打开 ItemEditorModal
- 默认 date = selectedDate
- 其他字段默认空

### 15.2 点击事项
点击事项主体区域进入编辑弹层。

### 15.3 勾选完成
点击完成按钮后，立即更新状态，不弹确认。

### 15.4 删除事项
删除前二次确认。

### 15.5 延期到明天
在 ItemRow 中提供快捷操作：
- 一键延期到明天

### 15.6 已完成折叠
Today 页面与 TaskDetail 页面中的“已完成事项”默认折叠，可展开。

---

## 16. 目录与路由建议（Next.js App Router）

建议使用 Next.js App Router。  
路由尽量简单：

```text
/
  默认进入 Today

/tasks
  Tasks 列表页

/tasks/[id]
  Task 详情页
```

编辑器使用 Modal / Sheet，不单独做复杂路由页。

---

## 17. 技术栈要求

必须使用：

- Next.js（App Router）
- TypeScript
- Tailwind CSS
- Zustand
- lucide-react（图标）
- localStorage 持久化
- 适配 PWA 的基础 manifest

不要使用：
- Redux
- 后端 API
- 数据库
- Chakra/MUI 等大型 UI 框架
- 复杂日历库
- 复杂表单库（可手写）
- 复杂拖拽库

---

## 18. PWA 要求

### 18.1 manifest
需要基础 `manifest.json`，包含：
- name
- short_name
- start_url
- display: standalone
- background_color
- theme_color
- icons（可先占位）

### 18.2 使用目标
让用户后续可以在 iPhone Safari 打开后，添加到主屏幕，作为 Web App 使用。

### 18.3 当前阶段
只需实现基础 PWA 能力，不强求完整离线缓存。

---

## 19. 工程质量要求

### 19.1 代码要求
- 类型清晰
- 组件拆分合理
- 命名统一
- 避免把所有逻辑写在一个页面里
- 工具函数与 UI 分离

### 19.2 可维护性
- 尽量让数据模型集中定义
- 所有业务逻辑放在 store 或 lib 中
- 页面组件主要负责组合与展示

### 19.3 可扩展性
为后续这些方向保留空间：
- iOS 原生迁移
- 云同步
- 更复杂重复规则
- 提示语 AI 化
- 通知提醒

---

## 20. 开发优先级

### Phase 1：可运行 MVP
必须完成：
1. MobileShell
2. TodayPage
3. TasksPage
4. TaskDetailPage
5. ItemEditorModal
6. TaskEditorModal
7. Zustand store
8. localStorage 持久化
9. 提示语规则
10. PWA manifest

### Phase 2：体验优化
可选增强：
1. 更好的空状态
2. 事项标签展示
3. 分类分组更清晰
4. 过期事项样式优化
5. 动效微调

### Phase 3：后续再说
1. 月视图
2. 通知提醒
3. iCloud / 云同步
4. 原生 iOS

---

## 21. 验收标准

项目完成后，应满足：

1. 可以在 Windows 浏览器中以 iPhone 风格界面运行
2. Today 页面可查看某天事项
3. 可创建任务
4. 可创建事项
5. 可编辑任务和事项
6. 可将事项归属到某任务
7. 可完成事项
8. 可延期事项
9. 可查看任务详情
10. 数据刷新后不丢失（localStorage）
11. 可在 iPhone Safari 中访问并初步作为 Web App 使用

---

## 22. 给 AI 的明确开发要求

下面是一段给 Codex / Cursor / Claude Code 的主指令。  
你可以直接复制这段作为生成项目的 prompt。

---

# 超级 Prompt（复制给 AI 编码工具）

你现在是一个资深前端工程师和产品实现工程师。  
请基于以下要求，生成一个**完整可运行的 Next.js + TypeScript + Tailwind + Zustand 的移动端 PWA 项目**。

## 项目目标
开发一个名为 **Execution OS** 的个人执行系统。

这个产品的核心是：
- Today 页面作为主视图
- Tasks 页面作为任务组织视图
- 任务用于组织与思考
- 事项用于按日期执行
- 所有数据先保存在 localStorage
- 暂时不需要登录、后端、数据库、云同步

## 必须实现的页面
1. TodayPage
2. TasksPage
3. TaskDetailPage
4. ItemEditorModal
5. TaskEditorModal

## 设计风格
- 移动端优先
- 桌面浏览器中居中显示，最大宽度 390px
- 看起来像 iPhone 中的 App
- 极简、干净、圆角、留白充足
- 不要复杂花哨动画
- 不要桌面后台管理风格

## 底部导航
固定底部 TabBar，仅两个 Tab：
- Today
- Tasks

## 数据模型
请严格使用以下 TypeScript 类型：

```ts
export type TaskCategory = "工作" | "生活" | "健康" | string
export type TaskStatus = "active" | "archived"

export interface Task {
  id: string
  title: string
  note?: string
  category: TaskCategory
  isImportant: boolean
  status: TaskStatus
  createdAt: number
  updatedAt: number
}

export type TimeSlot = "morning" | "afternoon" | "evening"
export type ItemStatus = "pending" | "completed" | "overdue" | "skipped"
export type RecurrenceType = "daily" | "weekly"

export interface Item {
  id: string
  title: string
  note?: string
  date: string
  timeSlot?: TimeSlot
  status: ItemStatus
  taskId?: string
  isRecurring: boolean
  recurrenceType?: RecurrenceType
  originalDate?: string
  completedAt?: number
  isFocus?: boolean
  createdAt: number
  updatedAt: number
}
```

## 业务规则
1. 一个事项最多属于一个任务
2. 事项可以没有任务
3. 事项必须有日期
4. 时间段是可选项，只支持 morning / afternoon / evening
5. 事项完成后，不删除，以灰色+删除线显示
6. 任务不显示进度条
7. 任务页用于查看任务线剩余事项与备注，不做复杂统计
8. 重复事项当前只支持 daily / weekly
9. Today 页面顶部展示一句提示语，用规则生成，不接 AI API

## Today 页面要求
Today 页面按以下顺序显示：
1. 顶部日期与标题
2. 一句话提示语卡片
3. 今日重点事项（isFocus === true）
4. 上午事项
5. 下午事项
6. 晚上事项
7. 其他事项（无 timeSlot）
8. 已完成事项（默认折叠）

每个事项行应支持：
- 点击勾选完成
- 点击主体进入编辑
- 一键延期到明天
- 删除

## Tasks 页面要求
- 展示任务列表
- 每个任务显示标题、分类、是否重点、未完成事项数
- 支持新增任务
- 支持编辑任务
- 点击进入任务详情

## Task 详情页要求
- 显示任务标题、分类、重点标记、任务备注
- 显示未完成事项列表
- 显示已完成事项列表（默认折叠）
- 支持新增事项（默认归属当前任务）
- 支持编辑事项、完成事项、延期事项、删除事项

## 编辑器要求
### ItemEditorModal
字段：
- title
- note
- date
- timeSlot
- taskId
- isRecurring
- recurrenceType
- isFocus

### TaskEditorModal
字段：
- title
- note
- category
- isImportant

## 状态管理
请使用 Zustand，并在 store 中实现：
- tasks
- items
- selectedDate
- modal open/close state
- create/update/delete task
- create/update/delete item
- completeItem
- postponeItemToTomorrow
- postponeItemToDate
- skipItem
- refreshOverdueItems

并用 localStorage 自动持久化。

## 工具函数
请拆分出：
- date 工具
- item 分组工具
- insight 生成函数
- storage 工具

## 文件结构
请按以下结构组织：

```text
src/
  app/
    page.tsx
    layout.tsx
    globals.css
    tasks/
      page.tsx
      [id]/
        page.tsx

  components/
    shell/
      MobileShell.tsx
      BottomTabBar.tsx
      PageHeader.tsx
    today/
      TodayView.tsx
      DailyInsightCard.tsx
      ItemSection.tsx
      ItemRow.tsx
      CompletedSection.tsx
      QuickAddBar.tsx
    tasks/
      TasksView.tsx
      TaskCard.tsx
      TaskGroupSection.tsx
      TaskDetailView.tsx
    editor/
      ItemEditorModal.tsx
      TaskEditorModal.tsx
    common/
      EmptyState.tsx
      Badge.tsx
      SectionTitle.tsx

  store/
    useAppStore.ts

  lib/
    date.ts
    insight.ts
    storage.ts
    item-utils.ts
    constants.ts

  types/
    index.ts
```

## 视觉与样式要求
- 使用 Tailwind CSS
- 不要表格化 UI
- 不要后台管理风格
- 不要把所有内容铺满整屏宽度
- 页面内容区保持 390px 左右宽度
- 卡片圆角大一些
- 底部留安全区空间

## PWA 要求
请加入最基础的 PWA 配置：
- manifest.json
- name / short_name / theme_color / background_color / display: standalone
- 基础 icon 占位

## 输出要求
请直接输出一个完整项目代码，而不是只给解释。
需要：
1. 所有关键文件内容
2. 可运行的 Next.js 项目结构
3. 初始示例数据（少量）
4. 确保本地 `npm install && npm run dev` 可以直接启动

如果代码较长，请分文件逐步输出，不要省略关键实现。
先从项目结构和核心文件开始，然后继续补全页面、组件、store 和工具函数，直到项目完整。

---

## 23. 使用建议

### 推荐工作流
1. 把“超级 Prompt”复制给 Codex 或 Cursor
2. 让它先生成项目骨架
3. 本地运行
4. 再逐步让它修 UI、补 bug、增强体验

### 推荐顺序
第一轮先求：
- 跑起来
- 数据可存
- 页面可点

第二轮再求：
- 样式更像 iPhone
- 交互更顺
- 文案更自然

---

## 24. 结论

当前最适合你的路线不是原生 iOS 起步，  
而是：

**先做一个 iPhone 风格的 Web/PWA 版本，用它验证你会不会真的每天使用。**

只要你真的离不开它，再往原生 SwiftUI 迁移都不晚。

这个顺序最省时间，也最适合你现在的设备条件和开发目标。
