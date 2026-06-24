## 1. 架构设计

本项目采用纯前端架构，使用 Next.js 构建单页应用（SPA 模式），所有业务逻辑、状态管理与数据持久化均在前端完成。题目生成、评分分析与建议生成通过本地算法与模拟数据实现，适合比赛展示与路演 Demo。

```mermaid
flowchart TD
    A["Next.js 14 应用"] --> B["React 页面与组件层"]
    B --> C["Zustand 全局状态管理"]
    C --> D["LocalStorage 持久化"]
    C --> E["Mock 数据与本地算法"]
    B --> F["TailwindCSS + Shadcn UI 样式层"]
    B --> G["Framer Motion 动画层"]
    B --> H["Chart.js / react-chartjs-2 图表层"]
    B --> I["Lucide React 图标层"]
```

## 2. 技术描述
- **前端框架**：Next.js 14 + React 18 + TypeScript
- **样式方案**：TailwindCSS + Shadcn UI 组件库
- **状态管理**：Zustand
- **动画库**：Framer Motion
- **图表库**：Chart.js（通过 react-chartjs-2 封装）
- **图标库**：Lucide React
- **数据持久化**：LocalStorage
- **后端/数据库**：无，所有数据为 Mock 数据或本地生成

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 首页：创建面试 |
| /interview | 面试进行页：逐题作答 |
| /report | 面试报告页：展示评分与建议 |
| /history | 历史记录页：查看过往面试记录 |
| /question-bank | 面试题库页：浏览与搜索题目 |

## 4. API 定义
本项目为纯前端高保真原型，不提供真实后端 API。题目生成、评分计算、建议生成均在 `src/utils/interviewEngine.ts` 等工具函数中通过本地逻辑完成。LocalStorage 用于模拟数据持久化。

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    InterviewConfig {
        string jobTitle "岗位名称"
        string identity "身份：应届生/社招/转行"
        string interviewType "面试类型：行为面试/专业面试"
        string difficulty "难度：简单/中等/困难"
    }
    Question {
        string id "题目唯一标识"
        string title "题目标题"
        string content "题目内容"
        array tags "考察点标签"
        string difficulty "难度"
        string category "岗位分类"
    }
    Answer {
        string questionId "对应题目 ID"
        string content "用户回答内容"
    }
    DimensionScore {
        string name "维度名称"
        number score "维度得分 0-25"
    }
    Report {
        string id "报告唯一标识"
        string jobTitle "岗位名称"
        string type "面试类型"
        string date "面试时间 ISO 字符串"
        number totalScore "总分 0-100"
        string level "等级：优秀/良好/及格/待提高"
        array dimensions "四维度得分数组"
        array suggestions "改进建议数组"
        string comment "AI 综合点评"
        array answers "用户回答数组"
        array questions "题目数组"
    }
    UserStats {
        number totalPractices "累计练习次数"
        number totalAnswers "累计答题数"
        number averageScore "平均得分"
        number highestScore "最高得分"
        number latestScore "最近一次成绩"
        array growthCurve "能力成长曲线数据"
    }
```

### 5.2 数据定义说明
- `InterviewConfig`：面试创建表单提交后的配置对象，决定题目生成方向与评分基准。
- `Question`：题库中的题目实体，支持按 `category` 与 `difficulty` 筛选。
- `Answer`：用户在面试过程中每道题的回答，与 `questionId` 关联。
- `Report`：一次完整面试的最终报告，包含评分、点评、建议与示范回答，存储于 LocalStorage 的历史记录中。
- `UserStats`：用户全局练习数据统计，从 LocalStorage 的历史报告计算得出，用于仪表盘展示。

## 6. 项目结构

```
d:\ai教练
├── .trae\documents\        # 产品与架构文档
├── src
│   ├── app\                 # Next.js App Router 页面
│   │   ├── page.tsx         # 首页 /
│   │   ├── interview\page.tsx
│   │   ├── report\page.tsx
│   │   ├── history\page.tsx
│   │   └── question-bank\page.tsx
│   ├── components\          # 可复用组件
│   │   ├── layout\Sidebar.tsx
│   │   ├── layout\Header.tsx
│   │   ├── home\InterviewForm.tsx
│   │   ├── interview\QuestionCard.tsx
│   │   ├── interview\VoiceRecorder.tsx
│   │   ├── report\ScoreRing.tsx
│   │   ├── report\DimensionBars.tsx
│   │   ├── report\SuggestionList.tsx
│   │   ├── report\SampleAnswerModal.tsx
│   │   ├── history\HistoryTable.tsx
│   │   ├── question-bank\QuestionCard.tsx
│   │   └── dashboard\StatsCard.tsx
│   │   └── dashboard\GrowthChart.tsx
│   ├── stores\              # Zustand 状态管理
│   │   └── interviewStore.ts
│   ├── utils\               # 工具函数
│   │   ├── interviewEngine.ts
│   │   ├── scoringEngine.ts
│   │   └── storage.ts
│   ├── types\               # TypeScript 类型定义
│   │   └── index.ts
│   ├── lib\                 # Shadcn UI 工具与组件
│   │   └── utils.ts
│   └── data\                # Mock 数据
│       └── mockData.ts
├── public\                  # 静态资源
├── package.json
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```
