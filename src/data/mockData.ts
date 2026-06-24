import { Question, Report, Category, Difficulty } from "@/types";

export const difficultyColor: Record<Difficulty, string> = {
  简单: "bg-emerald-100 text-emerald-700 border-emerald-200",
  中等: "bg-amber-100 text-amber-700 border-amber-200",
  困难: "bg-rose-100 text-rose-700 border-rose-200",
};

export const categoryOrder: Category[] = [
  "产品经理",
  "前端开发",
  "Java开发",
  "后端开发",
  "算法工程师",
  "UI/UX设计",
  "数据分析师",
  "运营",
  "市场",
  "销售",
  "人力资源",
  "项目经理",
  "公务员",
  "测试工程师",
  "运维工程师",
  "安卓开发",
  "iOS开发",
  "数据工程师",
  "AI工程师",
  "信息安全",
  "云计算工程师",
  "数据科学家",
  "平面设计师",
  "工业设计师",
  "视频剪辑师",
  "新媒体运营",
  "电商运营",
  "品牌公关",
  "商务拓展",
  "财务会计",
  "咨询顾问",
  "K12教师",
  "医生",
  "热点话题",
];


export const questionBank: Question[] = [
  // 产品经理
  {
    id: "pm-1",
    title: "需求分析",
    content:
      "请描述一次你通过用户调研发现真实需求，并将其转化为产品功能的完整过程。",
    tags: ["需求分析", "用户思维", "逻辑思维"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "在负责校园二手交易功能时，我通过问卷与访谈收集了 200+ 学生反馈，发现‘信任机制’是最大痛点。我将其拆解为实名认证、评价体系和担保交易三个功能点，并设计了最小可行方案。上线后功能使用率提升 45%，差评率下降 30%。",
  },
  {
    id: "pm-2",
    title: "用户增长",
    content:
      "如果你负责一款新上线的内容社区产品，如何制定前三个月的用户增长策略？",
    tags: ["用户增长", "策略规划", "数据驱动"],
    difficulty: "困难",
    category: "产品经理",
    sampleAnswer:
      "我会采用‘北极星指标 + 增长漏斗’双轮驱动：第一步确定核心指标为 DAU/留存率；第二步通过内容冷启动、KOL 邀请和裂变活动完成获客；第三步优化 onboarding 流程提升激活；第四步建立用户分层运营体系提升留存；第五步每周复盘 A/B 测试数据，快速迭代。",
  },
  {
    id: "pm-3",
    title: "竞品分析",
    content: "请对比分析一款你熟悉的产品与其主要竞品，并说明差异化机会。",
    tags: ["竞品分析", "商业洞察", "战略思维"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "以在线文档为例，Notion 强在块编辑与数据库，飞书文档强在协作与生态。差异化机会可瞄准‘垂直场景模板化’，例如为自媒体团队提供选题库、脚本模板和发布排期的一体化工作流，降低使用门槛。",
  },
  {
    id: "pm-4",
    title: "项目管理",
    content:
      "当项目进度严重滞后时，你会如何协调资源、管理风险并推动上线？",
    tags: ["项目管理", "沟通协作", "执行力"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "首先我会召集关键干系人复盘滞后原因，区分需求变更、资源不足还是估算偏差。然后冻结非核心需求，制定分段上线计划；每日站会同步进度；对阻塞问题升级至管理层协调资源；最后复盘沉淀估算基线和风险清单。",
  },
  {
    id: "pm-5",
    title: "案例分析",
    content: "假设某电商 App 下单转化率下降 10%，你会如何定位问题并制定优化方案？",
    tags: ["案例分析", "数据分析", "问题拆解"],
    difficulty: "困难",
    category: "产品经理",
    sampleAnswer:
      "我会按漏斗拆解：曝光-点击-加购-下单-支付。先确认数据口径与周期，再观察各环节转化变化。若加购到下单下降明显，可能原因包括价格竞争力、优惠券展示、结算流程或库存问题。我会通过热力图、用户调研和小流量实验验证假设，最终优先落地 ROI 最高的优化项。",
  },
  {
    id: "pm-6",
    title: "产品定位",
    content:
      "如何为一个新产品确定核心定位和MVP范围？",
    tags: ["定位", "MVP", "产品策略"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "通过市场、用户和竞品分析找到差异化机会。列出用户核心痛点，按影响度和实现成本排序，优先解决高频刚需，用MVP快速验证假设。",
  },
  {
    id: "pm-7",
    title: "用户访谈技巧",
    content:
      "做用户访谈时，如何问出真实需求而非表面诉求？",
    tags: ["用户研究", "访谈", "需求"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "多问开放式问题，追问具体场景和行为。让用户讲故事而非评价，观察使用过程中的痛点。避免引导性提问，交叉验证多来源信息。",
  },
  {
    id: "pm-8",
    title: "PRD写作",
    content:
      "一份高质量的PRD应包含哪些内容？",
    tags: ["PRD", "文档", "需求"],
    difficulty: "简单",
    category: "产品经理",
    sampleAnswer:
      "应包含背景目标、用户场景、功能描述、流程图、页面原型、数据埋点、异常处理和验收标准。结构清晰、逻辑自洽，便于研发和测试理解。",
  },
  {
    id: "pm-9",
    title: "产品冷启动",
    content:
      "一款工具类产品如何从0到1冷启动？",
    tags: ["冷启动", "增长", "工具产品"],
    difficulty: "困难",
    category: "产品经理",
    sampleAnswer:
      "先找到种子用户群体，通过社群、内容和KOL建立认知。提供邀请奖励和模板降低使用门槛，收集反馈快速迭代，形成口碑传播。",
  },
  {
    id: "pm-10",
    title: "商业化设计",
    content:
      "如何在不影响用户体验的前提下设计商业化功能？",
    tags: ["商业化", "用户体验", "变现"],
    difficulty: "困难",
    category: "产品经理",
    sampleAnswer:
      "明确商业化目标与用户价值的交集，用分层权益和场景化推荐替代强制打扰。通过A/B测试找到收益与体验的平衡点。",
  },
  {
    id: "pm-11",
    title: "需求优先级",
    content:
      "需求太多资源有限，你如何排优先级？",
    tags: ["优先级", "RICE", "资源"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "可用RICE模型或价值- effort矩阵评估。综合考虑用户价值、业务目标、技术成本和风险。与团队共识后形成roadmap并定期回顾。",
  },
  {
    id: "pm-12",
    title: "数据驱动产品",
    content:
      "产品经理如何用数据驱动产品优化？",
    tags: ["数据", "指标", "优化"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "建立北极星指标和拆解漏斗，通过埋点追踪用户行为。用数据定位问题，提出假设并实验验证，持续监控效果并迭代。",
  },
  {
    id: "pm-13",
    title: "B端与C端",
    content:
      "B端和C端产品设计有哪些核心差异？",
    tags: ["B端", "C端", "产品差异"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "B端注重效率、权限、流程和ROI，决策链长；C端注重体验、情感和增长，决策个人化。B端需深入业务，C端需洞察人性。",
  },
  {
    id: "pm-14",
    title: "产品生命周期",
    content:
      "产品进入衰退期，你会如何应对？",
    tags: ["生命周期", "衰退", "策略"],
    difficulty: "困难",
    category: "产品经理",
    sampleAnswer:
      "分析衰退原因是市场、竞争还是产品老化。可选择产品升级、寻找新的使用场景、收割利润或有序退出，同时保护用户利益。",
  },
  {
    id: "pm-15",
    title: "跨团队沟通",
    content:
      "如何与研发、设计、运营高效协作？",
    tags: ["协作", "沟通", "执行力"],
    difficulty: "简单",
    category: "产品经理",
    sampleAnswer:
      "用共同目标和清晰文档对齐认知，定期同步进展和风险。尊重各职能的专业判断，及时决策并承担产品最终责任。",
  },
  {
    id: "pm-16",
    title: "用户反馈处理",
    content:
      "面对大量用户反馈，你如何筛选和处理？",
    tags: ["反馈", "优先级", "用户声音"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "按来源、频率、影响范围和可行性分类。高频且影响大的问题优先解决，反馈归入需求池并定期review，闭环告知用户进展。",
  },
  {
    id: "pm-17",
    title: "产品sense",
    content:
      "如何培养和提升产品感？",
    tags: ["产品感", "学习", "思考"],
    difficulty: "简单",
    category: "产品经理",
    sampleAnswer:
      "多体验和分析优秀产品，拆解其设计决策。关注行业动态和用户行为，养成从用户视角思考的习惯，多实践和复盘。",
  },
  {
    id: "pm-18",
    title: "AI产品",
    content:
      "设计AI功能时需要注意什么？",
    tags: ["AI", "产品", "伦理"],
    difficulty: "困难",
    category: "产品经理",
    sampleAnswer:
      "明确AI能力边界，设计容错和人工接管机制。关注数据隐私、结果可解释性和偏见问题，让用户感知到价值而非技术本身。",
  },
  {
    id: "pm-19",
    title: "定价策略",
    content:
      "你如何为一款新产品制定定价策略？",
    tags: ["定价", "商业", "策略"],
    difficulty: "困难",
    category: "产品经理",
    sampleAnswer:
      "结合成本、竞品价格、用户价值感知和商业模式选择定价方式。可通过调研、价格敏感度测试和小范围实验找到最优价格区间。",
  },
  {
    id: "pm-20",
    title: "产品复盘",
    content:
      "一个产品上线后，你会如何复盘？",
    tags: ["复盘", "数据", "迭代"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "对比目标和实际数据，分析成功和失败原因。从需求、设计、开发、运营各维度总结，沉淀经验教训并制定下一步优化计划。",
  },
  {
    id: "pm-21",
    title: "用户留存",
    content:
      "如何通过产品手段提升用户留存？",
    tags: ["留存", "产品策略", "增长"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "优化核心价值和onboarding体验，建立用户成长体系和个性化推荐。通过推送、社群和会员权益增加粘性，持续解决用户问题。",
  },
  {
    id: "pm-22",
    title: "产品创新",
    content:
      "如何在成熟产品上做创新？",
    tags: ["创新", "成熟产品", "机会"],
    difficulty: "困难",
    category: "产品经理",
    sampleAnswer:
      "从用户未满足需求、新技术和竞品空白中寻找机会。小步快跑做MVP验证，避免颠覆式大改。用数据和用户反馈筛选可放大的创新点。",
  },
  {
    id: "pm-23",
    title: "产品伦理",
    content:
      "产品设计中如何考虑用户隐私和伦理？",
    tags: ["伦理", "隐私", "社会责任"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "最小化采集数据，明确告知用途并获取同意。避免诱导和成瘾设计，提供退出和删除选项，把用户权益放在短期利益之前。",
  },
  {
    id: "pm-24",
    title: "SaaS产品",
    content:
      "SaaS产品经理需要关注哪些核心指标？",
    tags: ["SaaS", "指标", "B端"],
    difficulty: "中等",
    category: "产品经理",
    sampleAnswer:
      "关注ARR、MRR、CAC、LTV、churn rate、NRR和活跃用户数。同时关注客户成功指标，如健康度和NPS，驱动留存和扩展。",
  },
  {
    id: "pm-25",
    title: "职业成长",
    content:
      "你未来三年希望成长为怎样的产品经理？",
    tags: ["职业规划", "成长", "目标"],
    difficulty: "简单",
    category: "产品经理",
    sampleAnswer:
      "我希望从需求执行者成长为能独立负责产品线、具备商业洞察和团队影响力的产品负责人，持续创造用户价值和业务结果。",
  },
  // 前端开发
  {
    id: "fe-1",
    title: "HTML 语义化",
    content: "为什么需要 HTML 语义化？请举例说明对可访问性和 SEO 的影响。",
    tags: ["HTML", "语义化", "可访问性"],
    difficulty: "简单",
    category: "前端开发",
    sampleAnswer:
      "语义化标签如 header、nav、main、article 能清晰表达文档结构，帮助屏幕阅读器准确朗读页面，提升可访问性；同时搜索引擎能更好理解内容层级，有利于 SEO。例如使用 h1-h6 构建标题大纲，比全用 div 更利于爬虫抓取。",
  },
  {
    id: "fe-2",
    title: "CSS 布局",
    content: "请解释 Flexbox 与 Grid 的适用场景，并举例说明一个复杂布局如何组合使用。",
    tags: ["CSS", "布局", "Flexbox", "Grid"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "Flexbox 适合一维布局（如导航栏、居中、等分卡片），Grid 适合二维布局（如仪表盘网格）。例如后台管理页：外层用 Grid 定义侧边栏+内容区；内容区头部用 Flexbox 分布标题与操作按钮；数据卡片区域用 Grid 实现响应式 1/2/3 列切换。",
  },
  {
    id: "fe-3",
    title: "JavaScript 异步",
    content:
      "请比较 Promise、async/await 与回调函数在异步编程中的差异，并说明错误处理最佳实践。",
    tags: ["JavaScript", "异步", "Promise"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "回调函数容易导致回调地狱；Promise 通过链式调用改善可读性；async/await 让异步代码像同步一样书写。最佳实践是：优先使用 async/await；用 try/catch 包裹 await；全局错误通过 window.addEventListener('unhandledrejection') 兜底；并发请求使用 Promise.all 并做异常隔离。",
  },
  {
    id: "fe-4",
    title: "React 状态管理",
    content:
      "在 React 项目中，你如何决定使用 useState、useReducer 还是 Context/Zustand？",
    tags: ["React", "状态管理", "Hooks"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "简单局部状态用 useState；复杂状态转换或存在多分支逻辑用 useReducer；跨组件共享且嵌套不深用 Context；应用级状态、需要持久化或高频更新用 Zustand/Redux。原则是状态尽量靠近使用方，避免过度提升。",
  },
  {
    id: "fe-5",
    title: "Vue 响应式原理",
    content: "请简述 Vue 3 响应式系统的实现原理，并对比 Vue 2 的差异。",
    tags: ["Vue", "响应式", "源码"],
    difficulty: "困难",
    category: "前端开发",
    sampleAnswer:
      "Vue 3 使用 Proxy 代理对象，拦截 get/set 操作进行依赖收集与触发更新，支持 Map/Set 等新增类型，且初始化性能更好。Vue 2 使用 Object.defineProperty 递归劫持属性，无法检测新增属性和数组索引变化，需要 $set 辅助。Vue 3 的 effect 调度也更灵活，支持组合式 API。",
  },
  {
    id: "fe-6",
    title: "项目经验",
    content:
      "请介绍一个你最有成就感的前端项目，重点说明技术选型、遇到的挑战与解决方案。",
    tags: ["项目经验", "技术选型", "问题解决"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "我负责过一个低代码表单设计器。技术选型上采用 React + MobX + Fabric.js 实现拖拽画布。最大挑战是复杂表单的性能：渲染大量控件时拖拽卡顿。我通过虚拟滚动、控件懒加载和变更最小化重渲染优化，最终 200+ 控件场景下 FPS 从 15 提升到 55。",
  },
  {
    id: "fe-7",
    title: "事件委托",
    content:
      "什么是事件委托？它如何解决大量子元素绑定事件带来的性能问题？",
    tags: ["DOM", "事件", "性能优化"],
    difficulty: "简单",
    category: "前端开发",
    sampleAnswer:
      "事件委托利用事件冒泡机制，将监听器绑定到共同父元素，通过 event.target 判断实际触发元素。这样只需一个监听器即可管理大量子元素，减少内存占用，且动态新增元素无需重新绑定。典型应用包括长列表和表格的行点击。",
  },
  {
    id: "fe-8",
    title: "跨域解决方案",
    content:
      "浏览器的同源策略会带来哪些限制？实际项目中有哪些常用的跨域解决方案？",
    tags: ["跨域", "CORS", "网络安全"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "同源策略限制不同源页面间的脚本、Cookie 和 AJAX 请求。常用方案包括服务端配置 CORS 响应头、使用 JSONP（仅限 GET）、配置反向代理（如 Nginx/devServer proxy）、postMessage 跨窗口通信，以及 WebSocket 不受同源策略限制。生产环境优先使用 CORS 和代理。",
  },
  {
    id: "fe-9",
    title: "浏览器缓存策略",
    content:
      "请说明强缓存与协商缓存的区别，以及实际项目中如何配置缓存策略。",
    tags: ["HTTP", "缓存", "性能优化"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "强缓存通过 Expires 和 Cache-Control 直接决定是否使用本地缓存，状态码 200(from cache)。协商缓存通过 Last-Modified/ETag 向服务器确认资源是否变化，返回 304 或 200。前端通常对 HTML 设置不缓存，CSS/JS 添加 hash 文件名并配置长期强缓存，实现更新时自动失效。",
  },
  {
    id: "fe-10",
    title: "重绘与回流",
    content:
      "什么是回流和重绘？哪些操作会触发回流？如何减少回流带来的性能损耗？",
    tags: ["CSS", "渲染", "性能优化"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "回流是元素几何属性变化导致重新计算布局，重绘是外观变化但不影响布局。读取 offsetWidth、修改尺寸、字体、边距等会触发回流。减少回流可使用 transform/opacity 动画、批量修改样式后统一应用、避免在循环中读取布局属性、使用 requestAnimationFrame 或 DocumentFragment。",
  },
  {
    id: "fe-11",
    title: "前端安全常见风险",
    content:
      "前端开发中需要重点防范哪些安全风险？分别如何应对？",
    tags: ["安全", "XSS", "CSRF"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "重点防范 XSS、CSRF 和点击劫持。XSS 通过输入过滤、输出转义、CSP 策略防御；CSRF 通过 SameSite Cookie、Token 校验和 Referer 检查防御；点击劫持通过 X-Frame-Options 和 CSP frame-ancestors 限制页面嵌入。同时避免前端暴露敏感密钥。",
  },
  {
    id: "fe-12",
    title: "组件库设计思路",
    content:
      "如果你要设计一套企业级前端组件库，会从哪些方面入手？",
    tags: ["组件库", "设计系统", "工程化"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "我会先梳理业务场景，定义原子组件与复合组件层级；统一设计 Token（颜色、字号、间距）；提供清晰 API 与 TypeScript 类型；支持主题定制和国际化；配套文档、示例和单元测试；使用 Monorepo 管理，并通过语义化版本控制发布。",
  },
  {
    id: "fe-13",
    title: "代码分割与懒加载",
    content:
      "什么是代码分割？在单页应用中如何实现路由级和组件级懒加载？",
    tags: ["Webpack", "懒加载", "性能优化"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "代码分割将 bundle 拆分为多个小文件，按需加载。React 中可用 React.lazy + Suspense 实现组件懒加载，路由级通过动态 import 配置路由组件。Webpack 支持 import() 语法自动分包，配合魔法注释命名 chunk，提升首屏速度和缓存命中率。",
  },
  {
    id: "fe-14",
    title: "状态管理方案选择",
    content:
      "在中大型前端项目中，如何为不同场景选择合适的状态管理方案？",
    tags: ["React", "状态管理", "架构"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "局部状态优先使用 useState/useReducer；跨组件通信可用 Context 或事件总线；全局高频状态如用户、权限、主题使用 Zustand/Redux/Pinia；服务端状态推荐 React Query/SWR 管理缓存与同步。避免所有状态都放入全局，减少不必要的重渲染。",
  },
  {
    id: "fe-15",
    title: "TypeScript 带来的价值",
    content:
      "你为什么在项目中使用 TypeScript？它解决了哪些实际问题？",
    tags: ["TypeScript", "类型系统", "工程化"],
    difficulty: "简单",
    category: "前端开发",
    sampleAnswer:
      "TypeScript 提供静态类型检查，能在编译阶段发现属性缺失、参数错误等问题，减少运行时 Bug。它提升 IDE 提示和重构能力，增强代码可读性和可维护性。在大型团队和长期项目中，类型系统是重要的协作和文档工具。",
  },
  {
    id: "fe-16",
    title: "前端单元测试",
    content:
      "你会如何为前端项目引入单元测试？测试哪些内容更有价值？",
    tags: ["单元测试", "Jest", "质量保障"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "我会使用 Jest 搭配 React Testing Library 或 Vue Test Utils。优先覆盖核心工具函数、状态转换逻辑、复杂交互组件和边界条件。避免过度测试简单 UI 渲染。配合 CI 在代码提交时自动运行，保证重构安全和回归防护。",
  },
  {
    id: "fe-17",
    title: "移动端适配方案",
    content:
      "移动端 H5 页面有哪些适配方案？各自的优缺点是什么？",
    tags: ["移动端", "响应式", "适配"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "常见方案有 viewport + rem/vw 弹性布局、响应式断点、flexible 方案。vw 直接使用视口单位，无需 JS 换算；rem 兼容性好但需设置根字体。设计稿通常为 375px，使用 PostCSS 插件自动转换 px 到 vw，保持视觉一致性。",
  },
  {
    id: "fe-18",
    title: "首屏性能优化",
    content:
      "如何系统性地优化一个单页应用的首屏加载时间？",
    tags: ["首屏优化", "性能", "SSR"],
    difficulty: "困难",
    category: "前端开发",
    sampleAnswer:
      "首屏优化需从网络、渲染、资源三方面入手：启用 CDN、Gzip/Brotli、HTTP2、资源预加载；代码分割、Tree Shaking、图片懒加载和 WebP；关键 CSS 内联，JS 非阻塞加载；必要时使用 SSR/SSG 输出首屏 HTML。通过 Lighthouse 和真实用户监控持续度量 FCP、LCP 和 TTI。",
  },
  {
    id: "fe-19",
    title: "前端监控体系",
    content:
      "你会如何搭建一套前端监控体系来及时发现线上问题？",
    tags: ["监控", "埋点", "稳定性"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "前端监控包括错误监控、性能监控、业务埋点和用户行为。错误监控通过 window.onerror 和 unhandledrejection 上报；性能监控采集 LCP、FID、CLS 等 Web Vitals；业务埋点记录关键转化路径。使用 Sentry 或自研 SDK，结合 Grafana 大盘和告警。",
  },
  {
    id: "fe-20",
    title: "Web Worker 应用场景",
    content:
      "Web Worker 适合解决什么问题？使用时需要注意哪些限制？",
    tags: ["Web Worker", "多线程", "性能"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "Web Worker 允许在独立线程执行 JS，不阻塞主线程，适合大数据处理、复杂计算、图片编解码等。限制包括无法直接操作 DOM、不能访问 window/document、与主线程通过 postMessage 通信、需考虑序列化开销和线程生命周期管理。",
  },
  {
    id: "fe-21",
    title: "常用前端设计模式",
    content:
      "请列举几种前端开发中常用的设计模式，并说明其应用场景。",
    tags: ["设计模式", "JavaScript", "架构"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "常用模式包括单例（全局配置、弹窗管理）、工厂（组件创建）、观察者/发布订阅（事件总线、状态管理）、装饰器（权限控制）、策略（表单校验规则）。合理运用设计模式能提高代码复用性和可维护性，但应避免过度设计。",
  },
  {
    id: "fe-22",
    title: "职业规划",
    content:
      "你对自己未来三到五年的前端职业发展有什么规划？",
    tags: ["职业规划", "前端", "成长"],
    difficulty: "简单",
    category: "前端开发",
    sampleAnswer:
      "短期内我会深耕前端工程化和性能优化，成为能独当一面的技术骨干；中期扩展全栈和跨端能力，能独立完成小型系统；长期希望在某一领域形成专长，如低代码、可视化或架构设计，并带动团队成长。",
  },
  {
    id: "fe-23",
    title: "技术债务处理",
    content:
      "当你接手一个存在较多技术债务的项目时，会如何处理？",
    tags: ["技术债务", "重构", "项目管理"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "首先梳理债务清单，按影响程度和修复成本排序。优先处理阻塞业务或高风险的问题，如安全漏洞、构建失败。制定渐进式重构计划，每次迭代预留固定比例时间。引入代码审查、自动化测试和 lint 规则，防止新增债务。",
  },
  {
    id: "fe-24",
    title: "学习新技术的方法",
    content:
      "前端技术更新很快，你如何保持学习并判断新技术是否值得引入项目？",
    tags: ["学习", "技术选型", "成长"],
    difficulty: "简单",
    category: "前端开发",
    sampleAnswer:
      "我通过官方文档、源码、技术博客和社区实践学习新技术。引入项目前会评估社区活跃度、维护团队、学习成本、与现有栈的兼容性以及长期收益。通常先做小型 POC，验证稳定后再逐步推广。",
  },
  {
    id: "fe-25",
    title: "团队协作中的冲突",
    content:
      "如果与产品经理在技术实现方案上有分歧，你会怎么处理？",
    tags: ["沟通", "协作", "问题解决"],
    difficulty: "中等",
    category: "前端开发",
    sampleAnswer:
      "我会先理解产品需求背后的用户目标和业务价值，再清晰表达技术方案的优劣、风险和成本。通过数据和案例支持观点，寻找折中方案，如 MVP 版本和优化版本。若仍有分歧，可邀请更有经验的同学或 leader 参与决策，保证项目推进。",
  },
  // Java开发
  {
    id: "java-1",
    title: "Spring Boot 自动配置",
    content: "请解释 Spring Boot 自动配置的原理，并说明如何自定义 starter。",
    tags: ["Java", "Spring Boot", "自动配置"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "Spring Boot 通过 @EnableAutoConfiguration 读取 META-INF/spring.factories 中定义的自动配置类，结合条件注解（@ConditionalOnClass、@ConditionalOnProperty 等）决定是否装配。自定义 starter 需创建自动配置类、spring.factories 文件和属性配置类，打包后供其他项目引入即可。",
  },
  {
    id: "java-2",
    title: "JVM 调优",
    content:
      "线上服务出现频繁 Full GC，你会如何排查与优化？",
    tags: ["Java", "JVM", "性能优化"],
    difficulty: "困难",
    category: "Java开发",
    sampleAnswer:
      "首先通过 jstat、GC 日志和可视化工具（如 GCEasy）分析 GC 频率与耗时；用 MAT 或 JProfiler 排查内存泄漏或大对象。常见优化方向：调整堆大小与 GC 算法（G1/ZGC）；减少长生命周期对象；优化缓存大小；避免在循环中创建大量临时对象。",
  },
  {
    id: "java-3",
    title: "Java 集合框架",
    content:
      "请对比 ArrayList、LinkedList、HashMap 的底层实现与适用场景。",
    tags: ["Java基础", "集合", "数据结构"],
    difficulty: "简单",
    category: "Java开发",
    sampleAnswer:
      "ArrayList 基于动态数组，查询快、随机访问 O(1)，插入删除慢。LinkedList 基于双向链表，插入删除快，查询慢。HashMap 基于数组+链表/红黑树，查找平均 O(1)，但线程不安全；并发场景可用 ConcurrentHashMap。",
  },
  {
    id: "java-4",
    title: "多线程与并发",
    content:
      "synchronized、ReentrantLock 和 CAS 有什么区别？如何选择？",
    tags: ["并发", "锁", "多线程"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "synchronized 是 JVM 层面的隐式锁，使用简单但不可中断、不可超时。ReentrantLock 是 API 层面的显式锁，支持公平锁、可中断、条件变量。CAS 是无锁乐观并发，通过 compareAndSet 实现，适合低冲突场景，但可能自旋消耗 CPU。",
  },
  {
    id: "java-5",
    title: "Spring IOC 原理",
    content:
      "请解释 Spring IOC 容器的工作流程，以及 Bean 的生命周期。",
    tags: ["Spring", "IOC", "Bean生命周期"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "IOC 容器通过读取配置元数据实例化、装配 Bean。流程包括定位资源、加载 BeanDefinition、实例化、属性注入、Aware 接口回调、BeanPostProcessor 前后处理、初始化方法、注册销毁回调。容器关闭时调用销毁方法。",
  },
  {
    id: "java-6",
    title: "Spring AOP 实现",
    content:
      "Spring AOP 基于哪些底层技术？JDK 动态代理与 CGLIB 有何区别？",
    tags: ["Spring", "AOP", "代理"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "Spring AOP 默认使用 JDK 动态代理（目标类实现接口）或 CGLIB 字节码生成（无接口）。JDK 代理基于接口，CGLIB 基于子类。AOP 将横切关注点如日志、事务、权限抽象为切面，通过连接点和通知织入业务逻辑。",
  },
  {
    id: "java-7",
    title: "MySQL 索引优化",
    content:
      "如何设计高效的 MySQL 索引？请说明覆盖索引、最左前缀等概念。",
    tags: ["MySQL", "索引", "SQL优化"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "索引设计应优先覆盖查询条件、排序和连接字段。使用覆盖索引减少回表；遵循最左前缀原则使用联合索引；避免对低基数列建索引；定期用 EXPLAIN 检查执行计划。长字符串可用前缀索引，写多读少场景谨慎加索引。",
  },
  {
    id: "java-8",
    title: "Redis 典型应用",
    content:
      "Redis 在 Java 项目中有哪些典型使用场景？如何保证缓存与数据库一致性？",
    tags: ["Redis", "缓存", "一致性"],
    difficulty: "简单",
    category: "Java开发",
    sampleAnswer:
      "Redis 常用于缓存热点数据、分布式锁、限流计数器、会话管理和排行榜。保证一致性可采用 Cache Aside 模式：读时先查缓存， miss 再查库并回写；写时先更新数据库，再删除缓存，必要时通过消息队列或 Canal 同步失效。",
  },
  {
    id: "java-9",
    title: "分布式锁实现",
    content:
      "基于 Redis 或 ZooKeeper 如何实现可靠的分布式锁？",
    tags: ["分布式锁", "Redis", "ZooKeeper"],
    difficulty: "困难",
    category: "Java开发",
    sampleAnswer:
      "Redis 分布式锁使用 SET key value NX EX 命令保证原子性，设置唯一 value 防止误释放，通过看门狗续期避免业务未执行完锁失效。ZooKeeper 通过临时顺序节点实现，客户端监听前一个节点，获得最小序号即获取锁，天然具备会话失效自动释放特性。",
  },
  {
    id: "java-10",
    title: "消息队列使用",
    content:
      "请说明 Kafka/RocketMQ 在业务解耦、异步和削峰中的作用。",
    tags: ["消息队列", "Kafka", "异步"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "消息队列将同步调用转为异步处理，降低系统耦合。订单创建后发送消息，库存、短信、积分服务各自消费。大流量时 MQ 作为缓冲，保护下游服务不被压垮。需关注消息可靠投递、顺序性、幂等消费和死信队列处理。",
  },
  {
    id: "java-11",
    title: "JVM 内存模型",
    content:
      "请描述 JVM 内存结构，以及垃圾回收的基本原理。",
    tags: ["JVM", "GC", "内存模型"],
    difficulty: "困难",
    category: "Java开发",
    sampleAnswer:
      "JVM 内存包括堆、方法区、虚拟机栈、本地方法栈和程序计数器。堆分为新生代和老年代，对象优先在 Eden 分配，满足条件后晋升老年代。垃圾回收通过可达性分析判断对象存活，常用 G1 收集器按 Region 划分，平衡吞吐与延迟。",
  },
  {
    id: "java-12",
    title: "常用设计模式",
    content:
      "你在 Java 项目中用过哪些设计模式？举一个实际改造的例子。",
    tags: ["设计模式", "Java", "重构"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "常用单例管理配置中心，工厂创建不同策略对象，代理实现日志和事务，观察者解耦事件通知。我曾将一长串 if-else 支付路由改用策略模式加 Spring 依赖注入，新增支付方式只需添加实现类，符合开闭原则。",
  },
  {
    id: "java-13",
    title: "接口幂等性",
    content:
      "如何设计幂等的接口来防止重复提交或重复消费？",
    tags: ["幂等", "接口设计", "分布式"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "幂等可通过唯一请求号实现：客户端生成唯一 token，服务端用 Redis 或数据库去重表记录已处理请求。写操作先查 token 是否存在，存在则直接返回结果，不存在则执行业务并记录。配合数据库唯一索引防止并发重复写入。",
  },
  {
    id: "java-14",
    title: "分库分表",
    content:
      "什么情况下需要分库分表？常见的分片策略有哪些？",
    tags: ["分库分表", "Sharding", "高可用"],
    difficulty: "困难",
    category: "Java开发",
    sampleAnswer:
      "单库 QPS、存储量或连接数达到瓶颈时需分库分表。常见策略有按用户 ID 取模分片（数据均匀）、按时间范围分片（便于归档）、按地域分片（降低延迟）。引入 ShardingSphere 等中间件后，需注意分布式事务、跨分片查询和主键生成策略。",
  },
  {
    id: "java-15",
    title: "限流算法",
    content:
      "请比较计数器、滑动窗口、令牌桶和漏桶限流算法。",
    tags: ["限流", "高并发", "算法"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "计数器简单但边界易突刺；滑动窗口精度高但内存消耗大；令牌桶允许突发流量并按固定速率补充令牌；漏桶以固定速率处理请求，平滑突发。Sentinel 使用滑动窗口，Guava RateLimiter 使用令牌桶，按业务对突发容忍度选择。",
  },
  {
    id: "java-16",
    title: "微服务治理",
    content:
      "微服务架构下需要哪些治理能力？Spring Cloud 如何提供支持？",
    tags: ["微服务", "Spring Cloud", "治理"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "微服务治理包括服务注册发现、配置中心、负载均衡、熔断降级、网关、链路追踪和监控。Spring Cloud 提供 Eureka/Nacos 注册中心、Config/Nacos 配置、Ribbon 负载均衡、Sentinel 熔断、Gateway 网关、Sleuth 链路追踪等组件。",
  },
  {
    id: "java-17",
    title: "线上问题排查",
    content:
      "线上 Java 服务 CPU 飙升或内存泄漏，你会如何排查？",
    tags: ["线上排查", "JVM", "性能"],
    difficulty: "困难",
    category: "Java开发",
    sampleAnswer:
      "CPU 飙升时先用 top 定位进程和线程，再用 jstack 导出线程栈分析热点方法。内存泄漏时用 jmap 生成堆快照，MAT 分析大对象和引用链；结合 GC 日志观察回收情况。必要时使用 Arthas 实时追踪方法入参和返回值。",
  },
  {
    id: "java-18",
    title: "代码重构实践",
    content:
      "请举一个你进行代码重构的例子，说明重构前后的变化。",
    tags: ["重构", "代码质量", "实践"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "我曾重构一个 2000 行的订单服务类，将其拆分为订单创建、支付、履约、查询等多个领域服务。引入 DTO/VO 分层，消除贫血模型，抽出公共校验和事件发布逻辑。重构后单测覆盖率从 30% 提升到 75%，新增需求改动点明显减少。",
  },
  {
    id: "java-19",
    title: "职业规划",
    content:
      "你未来三到五年在 Java 后端方向的职业规划是什么？",
    tags: ["职业规划", "后端", "成长"],
    difficulty: "简单",
    category: "Java开发",
    sampleAnswer:
      "短期内夯实基础，深入 Spring、JVM、MySQL 和 Redis，能独立负责模块；中期掌握分布式系统、微服务和高并发设计，成长为技术负责人；长期希望在架构设计、性能调优或某一业务领域建立深厚积累，带动团队。",
  },
  {
    id: "java-20",
    title: "技术方案沟通",
    content:
      "当你提出的技术方案被同事质疑时，你会怎么处理？",
    tags: ["沟通", "协作", "技术决策"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "我会认真听取质疑点，确认是方案漏洞还是理解差异。用数据、压测结果和业界案例支撑观点，必要时画出架构图说明。若对方观点更优，及时调整方案。最终目标是选出对项目和团队最有利的实现方式。",
  },
  {
    id: "java-21",
    title: "最有成就感的项目",
    content:
      "介绍一个你最有成就感的 Java 项目，重点讲技术难点和收益。",
    tags: ["项目经验", "Java", "成果"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "我参与过电商大促下单系统重构。难点是高峰期数据库压力过大，我们通过 Redis 预扣库存、MQ 异步落单、分库分表和接口限流将下单峰值从 2000 QPS 提升到 2 万 QPS，大促期间零核心故障，订单处理延迟下降 60%。",
  },
  {
    id: "java-22",
    title: "技术选型考量",
    content:
      "在项目中选择一门新技术或框架时，你会考虑哪些因素？",
    tags: ["技术选型", "决策", "风险"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "我会评估业务匹配度、团队学习成本、社区活跃度、维护状态、生态成熟度和长期支持。先在小范围做 POC，验证性能、稳定性和开发效率。同时考虑迁移风险和回滚方案，避免为了追新而引入不可控因素。",
  },
  {
    id: "java-23",
    title: "高可用架构设计",
    content:
      "如何设计一个高可用的 Java 后端服务？",
    tags: ["高可用", "架构", "容灾"],
    difficulty: "困难",
    category: "Java开发",
    sampleAnswer:
      "高可用需从多层面设计：应用层多实例部署和负载均衡；数据层主从复制、读写分离和自动故障转移；缓存集群和降级策略；全链路监控与告警。核心接口设置熔断限流，数据库分片避免单点，定期进行故障演练验证预案。",
  },
  {
    id: "java-24",
    title: "应用安全",
    content:
      "Java 应用中常见的安全问题有哪些？如何防御？",
    tags: ["安全", "Java", "OWASP"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "常见问题包括 SQL 注入、XSS、CSRF、敏感信息泄露、不安全的反序列化和越权访问。防御手段包括参数化查询、输出转义、CSRF Token、HTTPS、最小权限、加密存储、组件漏洞扫描、代码审计和 SDL 安全开发流程。",
  },
  {
    id: "java-25",
    title: "性能测试与调优",
    content:
      "你如何对 Java 接口进行性能测试，并根据结果调优？",
    tags: ["性能测试", "JMeter", "调优"],
    difficulty: "中等",
    category: "Java开发",
    sampleAnswer:
      "使用 JMeter 或 Gatling 模拟并发，关注 TPS、RT、错误率和资源利用率。瓶颈可能在数据库慢 SQL、锁竞争、GC 或外部依赖。调优包括加索引、加缓存、优化算法、调整线程池和 GC 参数，并通过压测验证效果。",
  },
  // 后端开发
  {
    id: "backend-1",
    title: "高并发系统设计",
    content: "请设计一个支持 10 万 QPS 的秒杀系统，重点说明限流、库存扣减与一致性保障。",
    tags: ["高并发", "系统设计", "一致性"],
    difficulty: "困难",
    category: "后端开发",
    sampleAnswer:
      "我会采用分层限流：Nginx 层 IP 限流、网关层令牌桶限流、服务层接口限流。库存扣减使用 Redis 预扣 + 异步 MQ 同步数据库，利用 Lua 脚本保证原子性。页面资源静态化，读写分离，热点数据本地缓存，最终通过对账补偿保证一致性。",
  },
  {
    id: "backend-2",
    title: "数据库优化",
    content: "线上 MySQL 查询变慢，你会从哪些方面进行排查与优化？",
    tags: ["MySQL", "性能优化", "索引"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "首先通过慢查询日志定位慢 SQL，用 EXPLAIN 分析执行计划。优化方向包括：添加/优化索引、避免 SELECT *、拆分大表、读写分离、引入缓存、优化 JOIN 与分页，必要时进行分库分表。",
  },
  {
    id: "backend-3",
    title: "缓存策略",
    content: "请说明 Redis 在你的项目中的典型使用场景，以及如何应对缓存穿透、击穿与雪崩。",
    tags: ["Redis", "缓存", "高可用"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "Redis 用于会话缓存、热点数据、排行榜与分布式锁。缓存穿透用布隆过滤器或空值缓存；缓存击穿用互斥锁或逻辑过期；缓存雪崩通过随机过期时间、多级缓存与熔断降级来应对。",
  },
  {
    id: "backend-4",
    title: "微服务拆分",
    content: "单体应用演进为微服务时，你遵循哪些拆分原则？",
    tags: ["微服务", "架构", "DDD"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "按业务领域（DDD）拆分，保证服务高内聚低耦合；优先拆分变化频繁、独立部署需求强的模块；注意数据归属与分布式事务；配套建设服务注册发现、配置中心、监控日志与熔断降级能力。",
  },
  {
    id: "backend-5",
    title: "API 设计规范",
    content: "设计一个用户订单相关的 RESTful API，说明 URI、方法与状态码选择。",
    tags: ["API", "RESTful", "设计规范"],
    difficulty: "简单",
    category: "后端开发",
    sampleAnswer:
      "GET /orders 查询订单列表；GET /orders/{id} 查询详情；POST /orders 创建订单；PUT /orders/{id} 更新；DELETE /orders/{id} 取消。使用 200/201 表示成功，400 参数错误，401 未授权，404 不存在，500 服务端异常，并统一返回 {code, data, message} 结构。",
  },
  {
    id: "backend-6",
    title: "负载均衡",
    content:
      "常见的负载均衡算法有哪些？各自的适用场景是什么？",
    tags: ["负载均衡", "高并发", "架构"],
    difficulty: "简单",
    category: "后端开发",
    sampleAnswer:
      "常见算法包括轮询、加权轮询、最少连接、源地址哈希和一致性哈希。轮询适合节点性能相近；加权轮询按权重分配；最少连接适合长连接或请求耗时差异大；一致性哈希适合缓存场景，减少节点变化时的数据迁移。",
  },
  {
    id: "backend-7",
    title: "分布式事务",
    content:
      "请比较 2PC、TCC、Saga 和本地消息表四种分布式事务方案。",
    tags: ["分布式事务", "一致性", "架构"],
    difficulty: "困难",
    category: "后端开发",
    sampleAnswer:
      "2PC 同步阻塞，一致性高但可用性低；TCC 通过 Try/Confirm/Cancel 实现柔性事务，业务侵入大但性能较好；Saga 将长事务拆分为本地事务链，通过正向和补偿保证最终一致；本地消息表将业务表和消息表本地事务化，异步投递，适合对一致性要求不高的场景。",
  },
  {
    id: "backend-8",
    title: "消息队列选型",
    content:
      "Kafka、RocketMQ 和 RabbitMQ 各自适合什么场景？",
    tags: ["消息队列", "Kafka", "RocketMQ"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "Kafka 适合高吞吐日志、大数据流处理，吞吐高但延迟相对较高；RocketMQ 支持事务消息和顺序消息，适合金融级业务；RabbitMQ 支持复杂路由和协议，适合传统企业应用。选型看吞吐、延迟、事务、顺序和运维成本。",
  },
  {
    id: "backend-9",
    title: "接口幂等设计",
    content:
      "在后端服务中，如何确保支付或下单等关键接口的幂等性？",
    tags: ["幂等", "支付", "接口设计"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "关键接口要求客户端传入唯一幂等键，服务端使用 Redis setnx 或数据库唯一索引去重。处理前先检查是否已存在结果，存在则直接返回；不存在则执行业务并记录。对状态机操作，仅允许特定状态流转，防止并发重复处理。",
  },
  {
    id: "backend-10",
    title: "分库分表实践",
    content:
      "分库分表后会带来哪些新的挑战？如何应对？",
    tags: ["分库分表", "分布式", "SQL"],
    difficulty: "困难",
    category: "后端开发",
    sampleAnswer:
      "挑战包括跨分片 Join、排序、分页复杂，全局 ID 生成，分布式事务和热点分片。应对方式包括使用 ShardingSphere 等中间件、按业务字段反范式设计宽表、引入全局 ID 生成器、避免跨片查询、对热点 key 进行拆分和读写分离。",
  },
  {
    id: "backend-11",
    title: "熔断与降级",
    content:
      "请解释熔断、降级和限流在后端稳定性中的区别与联系。",
    tags: ["熔断", "降级", "稳定性"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "熔断是下游故障时快速失败，防止拖垮调用方；降级是牺牲非核心功能保障核心流程；限流是控制请求速率保护自身。三者共同构建立体防护体系，Sentinel 和 Hystrix 提供相关能力，需结合业务设置合理阈值。",
  },
  {
    id: "backend-12",
    title: "服务注册与发现",
    content:
      "服务注册中心在微服务中起什么作用？Eureka 与 Nacos 有何区别？",
    tags: ["注册中心", "微服务", "Nacos"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "注册中心让服务消费者动态发现提供者地址，支持负载均衡和故障剔除。Eureka 采用 AP 模型，自我保护机制强；Nacos 同时支持 CP/AP，集成配置中心，提供更丰富的服务治理功能。生产环境根据一致性需求选择。",
  },
  {
    id: "backend-13",
    title: "链路追踪",
    content:
      "分布式系统中如何实现全链路追踪？",
    tags: ["链路追踪", "可观测性", "分布式"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "通过生成全局 TraceID 并在请求经过网关、RPC、消息队列和数据库时传递，记录每个 span 的耗时和依赖关系。使用 SkyWalking、Jaeger 或 Zipkin 收集展示，结合日志和监控定位性能瓶颈和异常根因。",
  },
  {
    id: "backend-14",
    title: "数据一致性保障",
    content:
      "在高并发场景下，如何保障缓存、数据库和搜索引擎之间的数据一致性？",
    tags: ["一致性", "缓存", "数据同步"],
    difficulty: "困难",
    category: "后端开发",
    sampleAnswer:
      "核心业务以数据库为准，缓存采用 Cache Aside 并及时失效；对强一致性要求高的场景使用分布式锁或版本号控制。搜索索引通过 Canal 监听 binlog 异步同步，定期全量对账。接受最终一致时，可用 MQ 异步削峰补偿。",
  },
  {
    id: "backend-15",
    title: "短链系统设计",
    content:
      "如何设计一个高可用的短链接生成与跳转系统？",
    tags: ["系统设计", "短链", "高并发"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "短链系统包括生成、存储、跳转和统计。生成可采用自增 ID 转 62 进制或预发号器避免冲突；存储用 Redis 做热点缓存，MySQL 持久化；跳转时 302 重定向并异步记录访问日志。预生成短码和分片存储可提升并发能力。",
  },
  {
    id: "backend-16",
    title: "API 网关设计",
    content:
      "一个 API 网关应该具备哪些核心能力？",
    tags: ["网关", "微服务", "安全"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "API 网关应具备路由转发、负载均衡、协议转换、鉴权限流、熔断降级、灰度发布、日志监控和请求/响应转换能力。它是流量入口，统一处理横切关注点，保护后端服务，同时提供开发者友好的 API 文档和版本管理。",
  },
  {
    id: "backend-17",
    title: "容灾备份",
    content:
      "你如何为后端服务设计容灾与备份策略？",
    tags: ["容灾", "备份", "高可用"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "应用层多可用区部署，数据库做主从复制和定期快照，核心数据异地备份。制定 RTO/RPO 目标，关键系统采用主备切换和自动故障转移。定期进行容灾演练，验证备份可恢复性和切换流程，更新应急预案。",
  },
  {
    id: "backend-18",
    title: "安全认证",
    content:
      "微服务架构下通常采用哪些认证授权方案？",
    tags: ["认证", "授权", "微服务"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "常见方案有基于 Session 的集中认证、JWT 自包含令牌、OAuth2 第三方授权和 OpenID Connect。微服务中通常在网关层统一鉴权，将用户信息透传到下游服务，服务间调用使用 mTLS 或内部 Token 校验。",
  },
  {
    id: "backend-19",
    title: "性能调优思路",
    content:
      "线上后端接口响应慢，你会从哪些层面进行调优？",
    tags: ["性能调优", "排查", "优化"],
    difficulty: "困难",
    category: "后端开发",
    sampleAnswer:
      "先通过监控和链路追踪定位耗时环节：数据库层优化索引和 SQL、加缓存；应用层减少锁竞争、异步化非关键路径、优化算法；外部依赖设置超时和熔断；必要时水平扩展实例。每次只改一处并压测验证。",
  },
  {
    id: "backend-20",
    title: "职业规划",
    content:
      "你对自己在后端开发方向的职业发展有什么规划？",
    tags: ["职业规划", "后端", "成长"],
    difficulty: "简单",
    category: "后端开发",
    sampleAnswer:
      "短期打牢基础，能独立完成高并发模块；中期掌握分布式架构和系统设计，能主导中大型项目；长期向架构师方向发展，关注业务价值和技术引领，同时提升团队影响力。",
  },
  {
    id: "backend-21",
    title: "跨团队协作",
    content:
      "当后端需求依赖多个上下游团队时，你如何推动项目按时交付？",
    tags: ["协作", "项目管理", "沟通"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "我会梳理依赖关系和时间线，与各团队负责人确认接口和交付节奏。建立周会和日报机制，及时暴露阻塞风险。对关键路径提前催促并准备兜底方案，必要时上升问题，保证整体进度可控。",
  },
  {
    id: "backend-22",
    title: "项目经验",
    content:
      "请介绍一个你主导或深度参与的后端项目，说明你的角色和价值。",
    tags: ["项目经验", "后端", "成果"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "我主导过订单中台重构，将单体服务拆分为订单、库存、支付、履约四个微服务。设计了基于 RocketMQ 的异步订单状态机，引入 Redis 缓存和分库分表。重构后接口平均响应时间下降 50%，系统可用性从 99.5% 提升到 99.95%。",
  },
  {
    id: "backend-23",
    title: "技术债务管理",
    content:
      "如何在日常迭代中管理和偿还技术债务？",
    tags: ["技术债务", "代码质量", "重构"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "我会维护技术债务清单，按风险、收益和成本排序。每次迭代预留 10%-20% 资源处理高优先级债务。通过代码评审、静态扫描和单测防止新债产生。将重构与业务需求结合，逐步替换老旧实现，避免一次性大改带来的风险。",
  },
  {
    id: "backend-24",
    title: "关注的技术趋势",
    content:
      "你最近关注了哪些后端技术趋势？如何看待它们的价值？",
    tags: ["技术趋势", "云原生", "AI"],
    difficulty: "简单",
    category: "后端开发",
    sampleAnswer:
      "我关注云原生、Serverless、Service Mesh 和大模型 API 集成。云原生和 Serverless 降低运维复杂度，适合快速迭代；Service Mesh 让服务治理更透明；大模型为智能客服、代码生成等场景带来新机会。我会根据业务需求谨慎引入。",
  },
  {
    id: "backend-25",
    title: "代码评审关注点",
    content:
      "作为后端开发，你在 Code Review 时重点关注哪些方面？",
    tags: ["Code Review", "代码质量", "团队协作"],
    difficulty: "中等",
    category: "后端开发",
    sampleAnswer:
      "我关注业务逻辑正确性、异常处理、并发安全、SQL 性能、接口幂等、参数校验、日志规范和可测试性。同时检查是否符合团队编码规范，是否存在过度设计或重复代码。评审目的是提升质量、传递知识和保持一致性。",
  },
  // 算法工程师
  {
    id: "algo-1",
    title: "算法选型",
    content: "请介绍一个你实际落地过的机器学习/深度学习算法，并说明为什么选它。",
    tags: ["机器学习", "算法落地", "选型"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "在商品推荐场景中，我使用 DeepFM 同时建模低阶特征组合与高阶非线性关系。相比 LR 和 XGBoost，它在稀疏特征上表现更好，离线 AUC 提升 8%，线上点击率提升 3.5%。",
  },
  {
    id: "algo-2",
    title: "类别不平衡",
    content: "分类任务中遇到正负样本极不均衡，你会如何处理？",
    tags: ["数据预处理", "分类", "不平衡样本"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "可以从数据、模型、评估三个层面处理：数据上采样 SMOTE 或下采样；模型使用加权损失、Focal Loss；评估用 F1、AUC-PR 而非准确率；同时注意划分验证集时保持分布一致。",
  },
  {
    id: "algo-3",
    title: "特征工程",
    content: "在做特征工程时，你通常如何进行特征选择与降维？",
    tags: ["特征工程", "降维", "模型优化"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "先用业务理解筛选候选特征；再用统计方法去除低方差、高缺失率特征；通过相关系数、VIF、特征重要性、L1 正则化进行筛选；必要时用 PCA/Embedding 降维，并通过 A/B 测试验证效果。",
  },
  {
    id: "algo-4",
    title: "模型评估",
    content: "如何科学评估一个推荐模型的好坏？请列举关键指标。",
    tags: ["推荐系统", "评估指标", "A/B测试"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "离线指标：AUC、GAUC、Recall、NDCG；线上指标：CTR、转化率、人均点击数、停留时长。离线通过时间切分验证，线上做小流量 A/B 测试，观察核心指标与业务指标的显著性。",
  },
  {
    id: "algo-5",
    title: "大模型应用",
    content: "你认为大语言模型可以在本公司的哪些业务场景中落地？",
    tags: ["大模型", "LLM", "应用落地"],
    difficulty: "困难",
    category: "算法工程师",
    sampleAnswer:
      "可在智能客服、内容生成、代码辅助、知识库问答、简历解析与标签抽取等场景落地。落地时需关注 prompt 工程、RAG 检索增强、模型微调、幻觉控制、成本与延迟权衡。",
  },
  {
    id: "algo-6",
    title: "过拟合与欠拟合",
    content:
      "什么是过拟合和欠拟合？如何判断并解决？",
    tags: ["机器学习", "过拟合", "模型优化"],
    difficulty: "简单",
    category: "算法工程师",
    sampleAnswer:
      "欠拟合是模型过于简单，训练集和验证集误差都高；过拟合是模型过度记忆训练数据，训练误差低但验证误差高。解决方法包括增加数据、特征工程、正则化、Dropout、早停、交叉验证和集成学习。",
  },
  {
    id: "algo-7",
    title: "模型可解释性",
    content:
      "深度学习模型往往被称为黑盒，你如何提升其可解释性？",
    tags: ["可解释性", "深度学习", "SHAP"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "可通过特征重要性、SHAP 值、LIME 局部解释、注意力可视化、Grad-CAM 和模型蒸馏为可解释模型等方法。业务场景中对信贷审批、医疗诊断等高风险决策，可解释性尤为重要，能帮助发现模型偏见并建立信任。",
  },
  {
    id: "algo-8",
    title: "时间序列预测",
    content:
      "请介绍几种时间序列预测方法及其适用场景。",
    tags: ["时间序列", "预测", "机器学习"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "传统方法有 ARIMA、指数平滑，适合平稳、数据量小的场景。机器学习方法如 XGBoost、LightGBM 可引入外部特征。深度学习方法如 LSTM、Transformer、N-BEATS 适合长序列和复杂模式。需结合趋势、季节性和异常点处理。",
  },
  {
    id: "algo-9",
    title: "聚类算法",
    content:
      "K-Means 和 DBSCAN 各有什么优缺点？如何评估聚类效果？",
    tags: ["聚类", "K-Means", "DBSCAN"],
    difficulty: "简单",
    category: "算法工程师",
    sampleAnswer:
      "K-Means 简单高效，但需预设 K 值且对初始中心敏感，假设簇为球形。DBSCAN 无需预设簇数，能发现任意形状簇并识别噪声，但对密度不均数据效果差。评估可用轮廓系数、CH 指数和兰德指数，并结合业务可解释性。",
  },
  {
    id: "algo-10",
    title: "梯度下降优化",
    content:
      "请解释梯度下降、随机梯度下降和 Adam 的区别与联系。",
    tags: ["优化算法", "梯度下降", "Adam"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "梯度下降用全部样本计算梯度，稳定但慢；随机梯度下降每次用一个样本，速度快但噪声大；Adam 结合了动量和自适应学习率，收敛快且对超参数不敏感，是深度学习默认选择。实际训练常配合学习率衰减和 Warmup。",
  },
  {
    id: "algo-11",
    title: "深度学习框架",
    content:
      "PyTorch 与 TensorFlow 各有什么特点？你如何选择？",
    tags: ["深度学习", "PyTorch", "TensorFlow"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "PyTorch 动态图灵活、调试方便、研究社区活跃，适合实验和学术；TensorFlow 静态图优化能力强、生产部署生态完善，适合大规模工程化。当前很多团队使用 PyTorch 训练，再用 TorchServe/ONNX 部署。",
  },
  {
    id: "algo-12",
    title: "推荐冷启动",
    content:
      "推荐系统中如何缓解新用户和新物品的冷启动问题？",
    tags: ["推荐系统", "冷启动", "策略"],
    difficulty: "困难",
    category: "算法工程师",
    sampleAnswer:
      "新用户可采用热门推荐、问卷标签、上下文信息和跨域迁移学习；新物品可利用内容特征、探索机制如 Bandit 和 EE 平衡。协同过滤与内容召回结合，并通过 A/B 测试验证冷启动策略效果。",
  },
  {
    id: "algo-13",
    title: "NLP 任务实践",
    content:
      "请介绍一个你做过的自然语言处理任务及模型选型思路。",
    tags: ["NLP", "模型选型", "项目经验"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "我曾做客服意图识别，数据量较小时用 TextCNN 快速迭代；数据积累后切换为 BERT 微调，F1 提升 12%。对于长文本采用 sliding window 或 Longformer。部署时用 ONNX 加速，并通过量化降低延迟。",
  },
  {
    id: "algo-14",
    title: "计算机视觉任务",
    content:
      "图像分类、目标检测和图像分割分别适合哪些网络结构？",
    tags: ["计算机视觉", "CNN", "目标检测"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "图像分类常用 ResNet、EfficientNet、Vision Transformer；目标检测常用 YOLO、Faster R-CNN、DETR；图像分割常用 U-Net、Mask R-CNN、SAM。选择时考虑精度、速度、数据量和部署硬件。",
  },
  {
    id: "algo-15",
    title: "强化学习应用",
    content:
      "强化学习适合解决哪些类型的问题？举一个工业界应用。",
    tags: ["强化学习", "决策", "应用"],
    difficulty: "困难",
    category: "算法工程师",
    sampleAnswer:
      "强化学习适合序列决策、环境反馈延迟且规则难以穷举的问题，如游戏、机器人控制、推荐排序和广告竞价。工业界中，AlphaGo、自动驾驶路径规划和推荐系统中的动态重排都使用了强化学习。",
  },
  {
    id: "algo-16",
    title: "模型压缩",
    content:
      "为了在端侧或边缘设备部署模型，你会采用哪些压缩手段？",
    tags: ["模型压缩", "量化", "剪枝"],
    difficulty: "困难",
    category: "算法工程师",
    sampleAnswer:
      "常用手段包括知识蒸馏用大模型教小模型、剪枝去除冗余参数、量化将权重从 float32 降到 int8 甚至更低、网络结构搜索设计轻量网络。压缩后需在目标设备上重新评估精度和延迟，找到最佳折中。",
  },
  {
    id: "algo-17",
    title: "多模态学习",
    content:
      "什么是多模态学习？在哪些业务场景中有应用价值？",
    tags: ["多模态", "大模型", "应用"],
    difficulty: "困难",
    category: "算法工程师",
    sampleAnswer:
      "多模态学习融合文本、图像、音频、视频等多种信息，统一理解或生成。典型应用包括图文检索、视频内容审核、智能客服中的图文对话、电商商品图文匹配和自动驾驶中的传感器融合。CLIP 和 GPT-4V 是代表性模型。",
  },
  {
    id: "algo-18",
    title: "因果推断",
    content:
      "算法工程师如何利用因果推断解决业务问题？",
    tags: ["因果推断", "业务应用", "实验"],
    difficulty: "困难",
    category: "算法工程师",
    sampleAnswer:
      "因果推断用于评估某个干预的真实效果，如优惠券发放对复购的影响。当无法做 A/B 测试时，可用双重差分、倾向得分匹配或因果森林。关键是识别混杂因素，保证因果图或假设成立，才能给出可信的业务建议。",
  },
  {
    id: "algo-19",
    title: "实验设计",
    content:
      "设计一个算法实验来验证模型改动是否有效，你会关注哪些问题？",
    tags: ["实验设计", "A/B测试", "指标"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "确定核心指标和护栏指标，计算所需样本量和实验时长；随机分流保证同质；线上观察指标显著性和业务收益；注意新奇效应、网络效应和多重比较校正。离线评估和线上 A/B 测试结合，确保结论稳健。",
  },
  {
    id: "algo-20",
    title: "职业规划",
    content:
      "你在算法工程师方向的职业规划是什么？",
    tags: ["职业规划", "算法", "成长"],
    difficulty: "简单",
    category: "算法工程师",
    sampleAnswer:
      "短期内深入一到两个业务方向，如推荐或 NLP，掌握从数据清洗到上线的全流程；中期提升系统设计和工程能力，能独立负责复杂算法项目；长期希望成为算法专家或技术负责人，用算法创造可量化的业务价值。",
  },
  {
    id: "algo-21",
    title: "项目中的失败经历",
    content:
      "请分享一次算法项目效果不达预期的经历，以及你学到的经验。",
    tags: ["失败经历", "复盘", "成长"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "我曾做一个点击率预测模型，离线 AUC 很高但线上 CTR 没有提升。复盘发现训练数据与线上分布存在偏移，特征穿越导致过拟合。后来我严格按时间切分数据，加入线上实时特征监控，重新建模后线上 CTR 提升 4%。",
  },
  {
    id: "algo-22",
    title: "最有成就感的算法项目",
    content:
      "介绍一个你最有成就感的算法项目，重点讲业务收益。",
    tags: ["项目经验", "算法", "业务价值"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "我负责过商品推荐召回优化，引入基于用户行为序列的 DSSM 双塔模型，将召回覆盖率提升 25%，后续排序转化率提升 6%。项目难点是负样本构造和训练效率，通过 InBatch Negative 和采样优化解决。",
  },
  {
    id: "algo-23",
    title: "数据清洗",
    content:
      "数据质量对算法效果至关重要，你通常如何进行数据清洗？",
    tags: ["数据清洗", "数据质量", "特征工程"],
    difficulty: "简单",
    category: "算法工程师",
    sampleAnswer:
      "我会处理缺失值、异常值和重复样本，统一字段格式和编码。对文本做去停用词、纠错和标准化；对数值做截尾、分箱和归一化。同时分析标签分布，检查样本泄露和特征穿越，保证训练集与验证集、线上分布一致。",
  },
  {
    id: "algo-24",
    title: "调参技巧",
    content:
      "训练模型时，你通常如何高效地进行超参数调优？",
    tags: ["调参", "超参数", "实验"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "先通过经验和文献确定参数范围，使用网格搜索、随机搜索或贝叶斯优化自动寻优。优先调整学习率、批大小和网络深度，再微调正则化强度。使用早停避免浪费资源，并记录实验便于对比和复现。",
  },
  {
    id: "algo-25",
    title: "算法与业务结合",
    content:
      "算法工程师如何更好地理解业务并落地价值？",
    tags: ["业务理解", "落地", "沟通"],
    difficulty: "中等",
    category: "算法工程师",
    sampleAnswer:
      "要主动了解业务流程、核心指标和痛点，将业务问题转化为算法问题。与产品、运营保持沟通，用可解释的结果说明模型影响。上线后跟踪业务指标，而不仅是离线指标，快速迭代优化，让算法真正服务于业务目标。",
  },
  // UI/UX 设计
  {
    id: "design-1",
    title: "设计流程",
    content: "请描述一次完整的设计项目流程，从需求到上线你是如何推进的。",
    tags: ["设计流程", "用户体验", "协作"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "首先与产品/业务对齐目标与用户画像；然后进行用户调研与竞品分析；输出信息架构和低保真原型；评审后做高保真视觉稿与交互说明；配合开发走查，上线后通过埋点与可用性测试复盘迭代。",
  },
  {
    id: "design-2",
    title: "可用性测试",
    content: "你如何组织一次可用性测试？如何定义问题优先级？",
    tags: ["用户研究", "可用性测试", "数据分析"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "确定测试目标与任务，招募 5-8 名目标用户，采用出声思维法观察记录。问题优先级按发生频率、影响程度与修复成本综合评估：高频且高影响的问题优先解决。",
  },
  {
    id: "design-3",
    title: "设计系统",
    content: "为什么需要设计系统？你在搭建或维护设计系统时关注哪些点？",
    tags: ["设计系统", "组件库", "规范化"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "设计系统保证产品体验一致、提升设计与开发效率、降低维护成本。我关注组件通用性与可扩展性、Token 命名规范、使用文档、版本管理以及与开发组件库的双向同步。",
  },
  {
    id: "design-4",
    title: "作品集项目",
    content: "请介绍你作品集中最满意的一个项目，重点说明你的设计决策。",
    tags: ["作品集", "设计决策", "案例"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "我最满意的是一个 B 端数据报表重构项目。通过用户访谈发现核心痛点是信息过载，我重新梳理了信息层级，采用卡片式布局与可配置的仪表盘，上线后用户完成任务时长缩短 35%。",
  },
  {
    id: "design-5",
    title: "AI 与设计",
    content: "AI 工具如何改变设计师的工作方式？你如何看待这种变化？",
    tags: ["AI", "设计趋势", "工具"],
    difficulty: "简单",
    category: "UI/UX设计",
    sampleAnswer:
      "AI 可以提升初稿生成、素材处理、文案建议的效率，让设计师更专注于策略、创意与用户洞察。设计师需要学会与 AI 协作，把工具当作加速器，而不是替代品。",
  },
  {
    id: "design-6",
    title: "设计决策",
    content:
      "当数据结论与用户反馈冲突时，你如何做设计决策？",
    tags: ["设计决策", "数据", "用户反馈"],
    difficulty: "困难",
    category: "UI/UX设计",
    sampleAnswer:
      "分析冲突原因：可能是数据口径、样本偏差或用户表达的是感受而非行为。结合定量和定性数据，做小范围实验验证，避免单一依据决策。",
  },
  {
    id: "design-7",
    title: "移动端适配",
    content:
      "如何为复杂B端功能设计移动端体验？",
    tags: ["移动端", "B端", "适配"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "识别核心使用场景和任务，简化信息层级。采用卡片、折叠和底部操作等移动端模式，保持与PC端数据一致，重点优化查看和审批流程。",
  },
  {
    id: "design-8",
    title: "无障碍设计",
    content:
      "如何在项目中落实无障碍设计？",
    tags: ["无障碍", "包容性", "可访问性"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "遵循WCAG标准，确保色彩对比度、焦点顺序和屏幕阅读器兼容性。为图片加alt文本，提供键盘操作支持，并在真实用户中测试。",
  },
  {
    id: "design-9",
    title: "设计量化",
    content:
      "设计价值如何被量化和证明？",
    tags: ["设计价值", "数据", "证明"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "通过可用性测试指标、任务完成率、错误率、NPS和业务转化率等量化设计影响。上线前后对比数据，用A/B测试验证设计决策。",
  },
  {
    id: "design-10",
    title: "情绪板",
    content:
      "情绪板在设计前期有什么作用？",
    tags: ["情绪板", "视觉方向", "沟通"],
    difficulty: "简单",
    category: "UI/UX设计",
    sampleAnswer:
      "情绪板帮助团队对齐视觉风格和情感调性。收集色彩、图片、字体和质感样本，快速探索方向并与利益相关者达成共识。",
  },
  {
    id: "design-11",
    title: "交互细节",
    content:
      "请举例说明一个你认为优秀的微交互设计。",
    tags: ["微交互", "细节", "体验"],
    difficulty: "简单",
    category: "UI/UX设计",
    sampleAnswer:
      "例如Apple的静音开关震动反馈，清晰告知状态变化。好的微交互降低认知负荷、增强操控感和愉悦感，同时不过度打扰用户。",
  },
  {
    id: "design-12",
    title: "设计说服",
    content:
      "如何向只关心功能的开发解释交互优化的价值？",
    tags: ["沟通", "开发协作", "价值"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "用用户场景和数据说明交互问题的影响，如误操作率、客服工单。展示简化后的实现方案，强调长期维护成本降低，争取共同优化。",
  },
  {
    id: "design-13",
    title: "中台设计",
    content:
      "B端中台产品设计有哪些挑战？",
    tags: ["B端", "中台", "复杂性"],
    difficulty: "困难",
    category: "UI/UX设计",
    sampleAnswer:
      "中台需兼顾多业务线需求，抽象性和易用性之间易冲突。要建立清晰的信息架构和权限体系，通过配置化满足不同业务场景。",
  },
  {
    id: "design-14",
    title: "设计走查",
    content:
      "上线前如何进行设计走查？",
    tags: ["走查", "交付", "质量"],
    difficulty: "简单",
    category: "UI/UX设计",
    sampleAnswer:
      "对照设计稿检查布局、色彩、字体、间距和交互状态。关注异常状态和边缘场景，记录问题并跟进修复，确保还原度。",
  },
  {
    id: "design-15",
    title: "用户访谈",
    content:
      "一次有效的用户访谈应如何设计和执行？",
    tags: ["用户访谈", "研究", "方法"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "明确研究目标，招募目标用户，设计开放式问题。营造轻松氛围，多追问Why，避免引导性提问。结束后及时整理洞察并交叉验证。",
  },
  {
    id: "design-16",
    title: "空状态",
    content:
      "如何设计友好的空状态页面？",
    tags: ["空状态", "体验", "引导"],
    difficulty: "简单",
    category: "UI/UX设计",
    sampleAnswer:
      "说明当前状态和原因，提供下一步操作引导。用插画或图标缓解负面情绪，帮助用户快速理解并采取行动，避免空白带来的困惑。",
  },
  {
    id: "design-17",
    title: "表单设计",
    content:
      "如何设计一个高完成率的表单？",
    tags: ["表单", "转化率", "体验"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "减少必填项，分组展示并标注进度。提供实时校验和清晰错误提示，支持自动填充。移动端优化输入控件，降低填写成本。",
  },
  {
    id: "design-18",
    title: "设计趋势",
    content:
      "你最近关注哪些设计趋势，如何看待它们？",
    tags: ["趋势", "设计思考", "创新"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "我关注AI生成UI、3D插画和沉浸式交互。趋势要服务于用户目标和业务场景，不盲目追新，保持设计的可用性和品牌一致性。",
  },
  {
    id: "design-19",
    title: "跨平台一致",
    content:
      "如何在多端保持一致体验又兼顾平台特性？",
    tags: ["跨平台", "一致性", "平台特性"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "建立统一的设计语言和组件库，保持核心交互和品牌一致。同时遵循各平台设计规范，在导航、手势和系统能力上原生适配。",
  },
  {
    id: "design-20",
    title: "设计系统推广",
    content:
      "如何推动设计系统在团队内落地？",
    tags: ["设计系统", "推广", "协作"],
    difficulty: "困难",
    category: "UI/UX设计",
    sampleAnswer:
      "从小范围试点开始，证明效率提升。提供清晰文档和培训，与开发共建组件库。建立贡献机制和反馈渠道，让设计系统持续演进。",
  },
  {
    id: "design-21",
    title: "数据可视化设计",
    content:
      "设计数据仪表盘时要注意哪些问题？",
    tags: ["数据可视化", "仪表盘", "B端"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "明确用户角色和决策场景，选择合适图表类型。避免信息过载，突出关键指标，支持下钻和筛选。确保颜色可读性和响应速度。",
  },
  {
    id: "design-22",
    title: "设计伦理",
    content:
      "设计中如何考虑用户隐私和伦理问题？",
    tags: ["伦理", "隐私", "设计责任"],
    difficulty: "困难",
    category: "UI/UX设计",
    sampleAnswer:
      "避免暗黑模式诱导用户，明确告知数据收集用途。提供便捷的隐私设置和退出路径，尊重用户选择权，把信任作为设计目标。",
  },
  {
    id: "design-23",
    title: "竞品体验",
    content:
      "如何做竞品体验分析？",
    tags: ["竞品分析", "体验", "洞察"],
    difficulty: "简单",
    category: "UI/UX设计",
    sampleAnswer:
      "梳理核心流程和关键场景，记录交互、视觉和文案细节。对比优劣势，提炼可借鉴点和差异化机会，形成结构化报告。",
  },
  {
    id: "design-24",
    title: "设计领导力",
    content:
      "作为设计负责人，你如何提升团队设计质量？",
    tags: ["设计管理", "质量", "团队"],
    difficulty: "中等",
    category: "UI/UX设计",
    sampleAnswer:
      "建立设计评审、组件规范和项目复盘机制。鼓励用户研究和数据验证，提供学习资源和项目挑战，营造开放反馈的文化。",
  },
  {
    id: "design-25",
    title: "职业作品集",
    content:
      "你的作品集最想传达什么？",
    tags: ["作品集", "职业", "个人品牌"],
    difficulty: "简单",
    category: "UI/UX设计",
    sampleAnswer:
      "我想传达以用户为中心、能用设计解决业务问题的能力。每个项目展示思考过程、关键决策和量化结果，而非仅放漂亮界面。",
  },
  // 数据分析师
  {
    id: "da-1",
    title: "SQL 实战",
    content: "有用户表和订单表，如何计算每个用户最近 30 天的消费金额与订单数？",
    tags: ["SQL", "数据分析", "指标体系"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "使用 LEFT JOIN 关联用户表与订单表，WHERE 订单日期 >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)，GROUP BY 用户 ID，聚合 SUM(金额) 与 COUNT(订单 ID)。同时注意去重与异常值处理。",
  },
  {
    id: "da-2",
    title: "指标体系",
    content: "如果你要为一款短视频 App 搭建指标体系，你会如何设计？",
    tags: ["指标体系", "北极星指标", "AARRR"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "北极星指标为 DAU 或人均使用时长。按 AARRR 拆解：获客（新增、渠道成本）、激活（首次播放完成率）、留存（次日/7 日留存）、收入（广告/打赏收入）、推荐（分享率）。",
  },
  {
    id: "da-3",
    title: "A/B 测试",
    content: "设计一个 A/B 测试来验证新推荐算法是否有效，你会关注哪些统计学问题？",
    tags: ["A/B测试", "假设检验", "实验设计"],
    difficulty: "困难",
    category: "数据分析师",
    sampleAnswer:
      "确定核心指标与最小可检测效应 MDE，计算样本量与实验时长；随机分流保证同质性；使用 t 检验或 Z 检验判断显著性；注意多重比较问题、新奇效应与网络效应，实验结束后做分层分析。",
  },
  {
    id: "da-4",
    title: "数据可视化",
    content: "向业务方汇报时，你如何选择合适的图表类型？",
    tags: ["数据可视化", "沟通", "报表"],
    difficulty: "简单",
    category: "数据分析师",
    sampleAnswer:
      "趋势用折线图，构成用饼图/堆叠柱状图，对比用柱状图，分布用箱线图/直方图，相关性用散点图。关键是降低认知负荷，突出核心结论，避免过度装饰。",
  },
  {
    id: "da-5",
    title: "业务洞察",
    content: "如果某电商类目 GMV 环比下降 20%，你会如何分析原因？",
    tags: ["业务分析", "归因", "拆解"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "GMV = 流量 × 转化率 × 客单价。我会先拆解三者的环比变化，再看渠道、SKU、价格带、促销活动的贡献度；结合用户反馈与外部事件定位根因，最后给出可落地的优化建议。",
  },
  {
    id: "da-6",
    title: "漏斗分析",
    content:
      "如何用漏斗分析定位业务流程中的流失环节？",
    tags: ["漏斗分析", "转化", "流失"],
    difficulty: "简单",
    category: "数据分析师",
    sampleAnswer:
      "漏斗分析按用户关键步骤排序，计算每步转化率。通过对比各环节转化率与行业基准或历史数据，定位下降最明显的环节。进一步拆分渠道、设备、人群维度，结合页面热力图和用户调研找到流失原因。",
  },
  {
    id: "da-7",
    title: "用户分群",
    content:
      "你会如何对平台上的用户进行分群分析？",
    tags: ["用户分群", "RFM", "画像"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "可基于人口属性、行为特征、价值贡献和业务阶段分群。RFM 模型按最近消费、消费频率、消费金额分群；行为分群可识别新客、活跃、沉睡和流失用户。分群后针对性制定运营策略，并通过 A/B 测试验证效果。",
  },
  {
    id: "da-8",
    title: "RFM 模型",
    content:
      "请解释 RFM 模型的原理，并说明如何在业务中落地。",
    tags: ["RFM", "用户价值", "分层运营"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "RFM 根据 Recency（最近一次消费）、Frequency（消费频率）、Monetary（消费金额）三个维度给用户打分，通常按五分位划分。落地时将用户分为重要价值、重要保持、新客户、流失预警等群体，匹配差异化触达和权益策略。",
  },
  {
    id: "da-9",
    title: "留存分析",
    content:
      "如何分析产品的留存率？提升留存的关键思路有哪些？",
    tags: ["留存", " cohort", "增长"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "用 cohort 表按注册或首次使用日期分组，观察不同天数留存率。分析新用户引导、核心功能使用、推送触达与留存的关系。提升留存的关键是优化 onboarding、找到 Aha 时刻、建立使用习惯和及时挽回流失用户。",
  },
  {
    id: "da-10",
    title: "渠道归因",
    content:
      "多渠道投放下，如何评估各渠道对转化的贡献？",
    tags: ["归因", "渠道", "转化"],
    difficulty: "困难",
    category: "数据分析师",
    sampleAnswer:
      "常用归因模型有末次点击、首次点击、线性、时间衰减和数据驱动模型。末次点击简单但高估收割渠道；数据驱动模型如马尔可夫链或 Shapley Value 能更准确评估各渠道贡献。归因结果应结合成本数据综合判断渠道 ROI。",
  },
  {
    id: "da-11",
    title: "异常检测",
    content:
      "业务指标出现异常波动时，你会如何快速定位原因？",
    tags: ["异常检测", "归因", "数据监控"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "首先确认数据口径和采集是否正常，排除技术问题。然后按维度拆分，如下钻到渠道、地域、版本、人群，找出贡献度最大的细分。结合外部事件、产品改动和运营活动，定位根因并量化影响，提出应对建议。",
  },
  {
    id: "da-12",
    title: "预测分析",
    content:
      "请举例说明你如何用预测模型支持业务决策。",
    tags: ["预测", "机器学习", "业务应用"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "我曾用时间序列模型预测未来一周 GMV，为供应链备货和活动预算提供参考。通过拆分趋势、季节性和促销因子，模型 MAPE 控制在 8% 以内。预测结果每周滚动更新，并与实际值对比持续校准。",
  },
  {
    id: "da-13",
    title: "数据采集规范",
    content:
      "数据分析师如何与研发协作，确保埋点数据质量？",
    tags: ["埋点", "数据采集", "协作"],
    difficulty: "简单",
    category: "数据分析师",
    sampleAnswer:
      "我会制定埋点规范，明确事件名、属性、触发时机和取值范围。与研发共同评审埋点文档，上线前进行冒烟测试验证事件上报完整准确。建立埋点治理看板，定期检查缺失率、重复率和异常值，及时修复问题。",
  },
  {
    id: "da-14",
    title: "数据仓库分层",
    content:
      "请说明数据仓库中 ODS、DWD、DWS、ADS 各层的作用。",
    tags: ["数据仓库", "分层", "ETL"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "ODS 贴源层保存原始数据；DWD 明细层清洗和规范化数据；DWS 汇总层按主题聚合轻度汇总；ADS 应用层面向具体业务需求提供指标。分层能降低数据冗余、提高复用性，并保证数据血缘清晰。",
  },
  {
    id: "da-15",
    title: "数据治理",
    content:
      "数据治理包含哪些内容？数据分析师如何参与？",
    tags: ["数据治理", "数据质量", "指标体系"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "数据治理包括数据标准、数据质量、元数据管理、数据安全和数据生命周期管理。分析师可参与制定指标口径、建立数据字典、监控数据质量、推动埋点规范落地，并反馈业务侧的数据使用问题，形成闭环。",
  },
  {
    id: "da-16",
    title: "生命周期价值",
    content:
      "如何计算和运用用户生命周期价值 LTV？",
    tags: ["LTV", "用户价值", "财务"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "LTV 可通过历史收入累加或预测模型估算，常见公式为 ARPU 乘以平均生命周期。结合获客成本 CAC 可判断投放 ROI。分群对比 LTV 能识别高价值用户特征，指导获客和留存策略优化。",
  },
  {
    id: "da-17",
    title: "指标体系搭建",
    content:
      "为一款 SaaS 产品搭建指标体系，你会如何设计？",
    tags: ["指标体系", "SaaS", "北极星"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "北极星指标可选 MRR 或活跃企业数。一级指标拆解为获客、激活、留存、收入、推荐；二级指标包括试用转化率、功能使用率、客户流失率、NPS、ARPU 等。指标需有统一口径和责任人，配套看板监控。",
  },
  {
    id: "da-18",
    title: "数据产品",
    content:
      "数据分析师如何参与数据看板或数据产品的建设？",
    tags: ["数据产品", "看板", "BI"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "我会先访谈业务方明确看板目标和决策场景，梳理核心指标和维度。设计看板布局，突出关键结论而非堆砌图表。与数据工程师确认数据源和更新频率，上线后收集反馈迭代，并推动看板成为业务例会工具。",
  },
  {
    id: "da-19",
    title: "商业敏感度",
    content:
      "你认为数据分析师需要具备哪些商业敏感度？",
    tags: ["商业分析", "敏感度", "业务理解"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "数据分析师要理解公司商业模式、盈利方式和核心驱动因素，能从数据中看到机会和风险。比如不仅看 DAU，还要分析用户质量、变现效率和成本结构。同时要关注行业动态和竞品，提出有业务价值的假设和建议。",
  },
  {
    id: "da-20",
    title: "职业规划",
    content:
      "你未来三到五年的数据分析职业规划是什么？",
    tags: ["职业规划", "数据分析", "成长"],
    difficulty: "简单",
    category: "数据分析师",
    sampleAnswer:
      "短期内提升 SQL、统计和可视化能力，能独立完成业务分析；中期学习机器学习预测和因果推断，成为能驱动决策的资深分析师；长期希望成为数据产品经理或增长负责人，用数据推动业务战略落地。",
  },
  {
    id: "da-21",
    title: "业务方质疑数据",
    content:
      "当业务方质疑你的分析结论时，你会怎么处理？",
    tags: ["沟通", "数据解释", "协作"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "我会先确认双方对口径、时间范围和计算方法的理解是否一致，然后展示原始数据、处理过程和假设条件。用可视化图表清晰说明结论来源。若业务方有额外信息，及时纳入分析并修正结论，共同推动决策。",
  },
  {
    id: "da-22",
    title: "数据分析项目经验",
    content:
      "请介绍一个你用数据分析推动业务改进的项目。",
    tags: ["项目经验", "数据分析", "业务价值"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "我曾分析新用户注册到首单转化漏斗，发现验证码环节流失率高达 35%。通过下钻到不同渠道和机型，定位到部分安卓机型兼容问题。推动产品优化后，该环节流失率降至 12%，月新增订单增长 18%。",
  },
  {
    id: "da-23",
    title: "SQL 优化",
    content:
      "写出复杂 SQL 后，你会如何检查和优化性能？",
    tags: ["SQL", "性能优化", "数据分析"],
    difficulty: "中等",
    category: "数据分析师",
    sampleAnswer:
      "我会用 EXPLAIN 查看执行计划，关注是否命中索引、是否存在全表扫描和大数据量排序。优化方式包括减少子查询、用 JOIN 替代嵌套、添加索引、分区表、限制返回列数和提前过滤。必要时将复杂逻辑拆分为中间表。",
  },
  {
    id: "da-24",
    title: "数据报告撰写",
    content:
      "一份好的数据分析报告应包含哪些要素？",
    tags: ["数据报告", "沟通", "可视化"],
    difficulty: "简单",
    category: "数据分析师",
    sampleAnswer:
      "报告应包含背景与目标、分析思路、核心发现、数据支撑、结论建议和下一步计划。避免堆砌数字，用图表突出关键结论。建议要具体可执行，并说明置信度和数据局限，帮助业务方做出决策。",
  },
  {
    id: "da-25",
    title: "多维归因分析",
    content:
      "当单一归因模型无法解释业务现象时，你会怎么做？",
    tags: ["归因", "多模型", "业务分析"],
    difficulty: "困难",
    category: "数据分析师",
    sampleAnswer:
      "我会同时使用多种归因模型对比结果，如末次点击看收割、首次点击看获客、Shapley Value 看综合贡献。结合用户路径分析、调研和专家经验，综合判断各触点价值。最终用实验验证归因结论，避免模型误导决策。",
  },
  // 销售
  {
    id: "sales-1",
    title: "客户开发",
    content: "面对一个全新的行业客户，你如何快速建立联系并挖掘需求？",
    tags: ["客户开发", "需求挖掘", "销售技巧"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "先通过行业报告、官网、LinkedIn 了解客户业务与痛点；找到关键决策人；用开放式问题引导客户表达挑战；结合案例展示相似场景下的解决方案，建立信任后再推进商务。",
  },
  {
    id: "sales-2",
    title: "大客户谈判",
    content: "客户以价格为由要求降价 30%，你会如何应对？",
    tags: ["谈判", "大客户", "价值销售"],
    difficulty: "困难",
    category: "销售",
    sampleAnswer:
      "先不直接谈价格，而是重申价值与 ROI，用案例和数据证明投资回报。如果必须让步，采用交换条件：延长合同周期、增加采购量、推荐增值服务。始终保持双赢姿态，避免单方面降价。",
  },
  {
    id: "sales-3",
    title: "业绩压力",
    content: "季度末业绩还差 30% 达标，你会采取哪些动作？",
    tags: ["目标管理", "执行力", "销售策略"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "先盘点 pipeline，识别高意向客户并集中资源推进；对已报价客户限时优惠促单；挖掘老客户增购或转介绍；同时排查低质量线索，避免资源浪费；每日复盘调整策略。",
  },
  {
    id: "sales-4",
    title: "客户关系",
    content: "如何维护长期客户关系，提升客户续费率？",
    tags: ["客户成功", "续费", "关系维护"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "定期回访了解使用情况和新的业务目标；主动提供行业洞察与最佳实践；快速响应问题并协调内部资源；在续约前提前 3 个月启动续签流程，用数据展示使用价值。",
  },
  {
    id: "sales-5",
    title: "价值传递",
    content: "你销售的产品比竞品贵 20%，如何在客户面前论证价值？",
    tags: ["价值销售", "竞品应对", "说服力"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "将比较维度从价格转向总拥有成本与业务收益：我们的方案实施更快、故障率更低、服务响应更及时。用客户案例和量化数据证明，客户最终获得的回报远高于价格差异。",
  },
  {
    id: "sales-6",
    title: "陌拜破冰",
    content:
      "电话或上门陌拜时，如何快速打开话题并建立信任？",
    tags: ["陌拜", "破冰", "沟通"],
    difficulty: "简单",
    category: "销售",
    sampleAnswer:
      "提前研究客户业务和痛点，用行业洞察或同行案例开场。提出开放性问题引导客户表达，倾听后再介绍解决方案，避免一上来就推销。",
  },
  {
    id: "sales-7",
    title: "需求挖掘",
    content:
      "客户只说想要便宜，你如何挖掘深层需求？",
    tags: ["需求挖掘", "SPIN", "价值"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "用SPIN提问了解现状、困难、暗示和回报。引导客户关注总拥有成本、效率提升和风险规避，把对话从价格转向价值。",
  },
  {
    id: "sales-8",
    title: "异议处理",
    content:
      "客户说“我再考虑考虑”，你如何推进？",
    tags: ["异议", "跟进", "成交"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "询问具体顾虑是价格、方案还是时机，针对性回应。设定明确的下一步行动，如安排试用、提供案例或约决策人会议，避免无限期等待。",
  },
  {
    id: "sales-9",
    title: "销售预测",
    content:
      "你如何做销售预测并管理pipeline？",
    tags: ["预测", "pipeline", "数据"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "按销售阶段和赢率评估每个机会，结合历史数据预测成交。定期review机会推进情况，及时更新状态并识别风险，调整资源投入。",
  },
  {
    id: "sales-10",
    title: "新市场开拓",
    content:
      "进入一个全新的区域或行业市场，你会怎么打？",
    tags: ["新市场", "开拓", "策略"],
    difficulty: "困难",
    category: "销售",
    sampleAnswer:
      "先做市场调研和客户画像，找到首批种子客户。通过标杆案例、行业活动和渠道合作建立影响力，逐步扩大覆盖并复制成功模式。",
  },
  {
    id: "sales-11",
    title: "内部协调",
    content:
      "售前、实施和售后团队配合不畅，你作为销售如何协调？",
    tags: ["内部协调", "客户成功", "协作"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "建立客户内部Owner和明确交接清单，定期同步客户需求和项目进展。遇到冲突以客户价值和合同履约为先，推动跨部门共识。",
  },
  {
    id: "sales-12",
    title: "竞争对手",
    content:
      "客户已经倾向竞品，你如何翻盘？",
    tags: ["竞争", "翻盘", "差异化"],
    difficulty: "困难",
    category: "销售",
    sampleAnswer:
      "了解客户选择竞品的核心原因，找到未被满足的需求或痛点。通过 POC、客户案例和ROI分析展示差异化价值，争取重新评估机会。",
  },
  {
    id: "sales-13",
    title: "电话销售",
    content:
      "电销被拒率高，你如何提升接通和约访率？",
    tags: ["电销", "约访", "话术"],
    difficulty: "简单",
    category: "销售",
    sampleAnswer:
      "优化拨打时段和客户名单质量，设计30秒价值开场白。用客户痛点和同行案例引发兴趣，明确约访能给客户带来什么价值。",
  },
  {
    id: "sales-14",
    title: "客户分级",
    content:
      "如何对客户进行分级并差异化投入资源？",
    tags: ["客户分级", "资源", "ROI"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "按客户价值、成交概率和战略重要性分级。高价值客户重点维护，中小客户通过标准化服务和线上工具覆盖，定期动态调整。",
  },
  {
    id: "sales-15",
    title: "回款管理",
    content:
      "客户拖延付款，你如何催收又不伤关系？",
    tags: ["回款", "催款", "关系"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "提前沟通付款节点，到期前温馨提醒。了解拖延原因，协商分期或提供便捷支付方式。必要时按合同执行并升级至法务。",
  },
  {
    id: "sales-16",
    title: "销售话术",
    content:
      "如何设计一套有效的销售话术？",
    tags: ["话术", "销售工具", "培训"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "基于客户画像和常见场景，梳理开场、需求挖掘、价值呈现、异议处理和促成话术。通过实战录音复盘不断优化，形成可复用的话术库。",
  },
  {
    id: "sales-17",
    title: "展会获客",
    content:
      "参加行业展会如何最大化获客效果？",
    tags: ["展会", "获客", "线索"],
    difficulty: "简单",
    category: "销售",
    sampleAnswer:
      "会前邀约目标客户，准备吸引人的展台和资料。会中积极互动并快速筛选意向，会后48小时内跟进线索，按优先级分配销售资源。",
  },
  {
    id: "sales-18",
    title: "客户转介绍",
    content:
      "如何提升老客户转介绍率？",
    tags: ["转介绍", "客户成功", "口碑"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "先确保客户使用效果和满意度，再适时提出转介绍请求。提供推荐奖励或共赢合作方案，让老客户愿意为你背书。",
  },
  {
    id: "sales-19",
    title: "销售心态",
    content:
      "连续业绩低迷时，你如何调整状态？",
    tags: ["心态", "抗压", "自我管理"],
    difficulty: "简单",
    category: "销售",
    sampleAnswer:
      "复盘失败原因并调整策略，聚焦高意向客户。保持学习、运动和交流，避免自我否定。把每次拒绝当作接近成交的反馈。",
  },
  {
    id: "sales-20",
    title: "解决方案销售",
    content:
      "从卖产品转向卖解决方案，销售方式需要哪些改变？",
    tags: ["解决方案", "顾问式销售", "价值"],
    difficulty: "困难",
    category: "销售",
    sampleAnswer:
      "需要更深入理解客户业务，联合售前和专家制定方案。销售角色从推销者变为顾问，关注客户业务成果和长期合作价值。",
  },
  {
    id: "sales-21",
    title: "报价策略",
    content:
      "首次报价应该高开还是贴合预算？",
    tags: ["报价", "谈判", "策略"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "取决于客户类型和竞争态势。通常保留谈判空间，同时准备价值支撑。对价格敏感客户可给出多方案选择，避免一次性到底。",
  },
  {
    id: "sales-22",
    title: "决策链突破",
    content:
      "如何识别并影响客户的采购决策链？",
    tags: ["决策链", "影响", "销售策略"],
    difficulty: "困难",
    category: "销售",
    sampleAnswer:
      "通过调研和提问识别决策者、使用者和把关者。针对不同角色设计沟通内容，争取使用者的支持，最终获得决策者认可。",
  },
  {
    id: "sales-23",
    title: "销售复盘",
    content:
      "输掉一个单子后，你会如何复盘？",
    tags: ["复盘", "学习", "改进"],
    difficulty: "简单",
    category: "销售",
    sampleAnswer:
      "分析是需求不匹配、方案不足、价格问题还是关系不到位。记录经验教训，更新客户画像和应对策略，避免重复犯错。",
  },
  {
    id: "sales-24",
    title: "客户成功",
    content:
      "销售如何与客户成功团队协同降低流失？",
    tags: ["客户成功", "协同", "续费"],
    difficulty: "中等",
    category: "销售",
    sampleAnswer:
      "签约时清晰传递客户目标和交付期望，定期同步客户健康度。对风险客户提前介入，共同制定挽留或增购方案。",
  },
  {
    id: "sales-25",
    title: "销售目标",
    content:
      "如果年度目标翻倍，你会如何规划实现路径？",
    tags: ["目标", "规划", "增长"],
    difficulty: "困难",
    category: "销售",
    sampleAnswer:
      "拆解新老客户、产品线、区域和渠道贡献。提升客单价、转化率和复购率，同时开拓新市场和渠道，争取资源支持并季度复盘调整。",
  },
  // 人力资源
  {
    id: "hr-1",
    title: "高效招聘",
    content: "如何在短时间内为技术团队招到 10 名合适的工程师？",
    tags: ["招聘", "渠道", "面试筛选"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "明确岗位画像与优先级；拓展内推、猎头、技术社区、校招等多渠道；优化 JD 与雇主品牌；建立结构化面试与面试官培训；用 ATS 管理流程并每日复盘转化率。",
  },
  {
    id: "hr-2",
    title: "绩效面谈",
    content: "员工绩效考核结果不理想，情绪很低落，你会如何面谈？",
    tags: ["绩效管理", "员工沟通", "面谈技巧"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "选择私密环境，先倾听员工想法；基于事实与数据反馈表现，避免主观评判；共同制定可量化的改进计划与辅导资源；表达支持与信任，约定后续跟进节点。",
  },
  {
    id: "hr-3",
    title: "劳动纠纷",
    content: "员工因绩效淘汰提起劳动仲裁，HR 应如何处理？",
    tags: ["劳动法", "纠纷处理", "风险管控"],
    difficulty: "困难",
    category: "人力资源",
    sampleAnswer:
      "先收集劳动合同、绩效记录、沟通记录等证据；评估法律风险与赔偿方案；尝试协商和解；必要时聘请律师应诉。事后复盘制度与流程，确保绩效管理和解除程序合法合规。",
  },
  {
    id: "hr-4",
    title: "培训体系",
    content: "如何为新员工设计一份有效的入职培训计划？",
    tags: ["培训", "新员工", "文化融入"],
    difficulty: "简单",
    category: "人力资源",
    sampleAnswer:
      "分为公司层（文化、制度、工具）、部门层（业务、流程、导师）、岗位层（技能、项目实践）三个层级。采用混合式学习：线上课程 + 线下分享 + 导师辅导，并在 30/60/90 天进行反馈与评估。",
  },
  {
    id: "hr-5",
    title: "文化建设",
    content: "你认为企业文化应该如何落地，而不是只挂在墙上？",
    tags: ["企业文化", "组织发展", "员工体验"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "文化落地要融入制度：招聘看价值观匹配、绩效看行为表现、晋升看文化践行；通过故事、仪式、榜样传播；管理层以身作则；定期调研员工感知并持续优化。",
  },
  {
    id: "hr-6",
    title: "人才盘点",
    content:
      "如何组织开展一次有效的人才盘点？",
    tags: ["人才盘点", "九宫格", "继任计划"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "明确盘点目标和维度，收集绩效、能力和潜力数据。通过校准会避免偏见，输出人才地图和继任计划，配套培养与发展动作。",
  },
  {
    id: "hr-7",
    title: "薪酬调研",
    content:
      "你如何开展市场薪酬调研并制定薪酬策略？",
    tags: ["薪酬", "调研", "激励"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "选择对标企业和岗位，收集薪酬报告和招聘数据。结合公司支付能力和人才战略，确定分位值和薪酬结构，定期回顾调整。",
  },
  {
    id: "hr-8",
    title: "试用期管理",
    content:
      "如何降低试用期员工的不胜任风险？",
    tags: ["试用期", "绩效管理", "风险"],
    difficulty: "简单",
    category: "人力资源",
    sampleAnswer:
      "入职时明确目标和考核标准，安排导师辅导。定期反馈和评估，发现问题及时沟通改进或终止，保留书面记录确保合法合规。",
  },
  {
    id: "hr-9",
    title: "组织架构",
    content:
      "公司业务扩张期，HR如何支持组织架构设计？",
    tags: ["组织设计", "架构", "扩张"],
    difficulty: "困难",
    category: "人力资源",
    sampleAnswer:
      "基于战略目标和业务流程，分析岗位设置和汇报关系。评估管理幅度和协作效率，推动权责清晰、信息畅通的组织架构落地。",
  },
  {
    id: "hr-10",
    title: "员工关怀",
    content:
      "如何提升员工的归属感和敬业度？",
    tags: ["员工关怀", "敬业度", "文化"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "关注薪酬公平、职业发展、工作环境和认可激励。定期开展敬业度调研，针对问题制定改进计划，让员工感受到被尊重和重视。",
  },
  {
    id: "hr-11",
    title: "离职面谈",
    content:
      "核心员工提出离职，你会如何通过面谈挽留或获取真实原因？",
    tags: ["离职", "面谈", "保留"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "选择轻松环境倾听真实想法，避免指责。分析离职原因是薪酬、发展、管理还是文化，能解决的及时协调，无法挽留的做好交接和人才储备。",
  },
  {
    id: "hr-12",
    title: "招聘渠道",
    content:
      "不同岗位应如何选择招聘渠道？",
    tags: ["招聘", "渠道", "策略"],
    difficulty: "简单",
    category: "人力资源",
    sampleAnswer:
      "高管和稀缺人才用猎头和内推，技术岗位用垂直社区和校招，基础岗位用招聘网站和内部转岗。定期分析各渠道ROI并优化组合。",
  },
  {
    id: "hr-13",
    title: "HRBP价值",
    content:
      "HRBP如何真正赋能业务部门？",
    tags: ["HRBP", "业务伙伴", "价值"],
    difficulty: "困难",
    category: "人力资源",
    sampleAnswer:
      "深入理解业务目标和痛点，从人才、组织、文化维度提供解决方案。用数据和业务语言沟通，参与业务会议，成为可信赖的顾问。",
  },
  {
    id: "hr-14",
    title: "绩效管理",
    content:
      "如何设计一套公平有效的绩效管理体系？",
    tags: ["绩效", "考核", "公平"],
    difficulty: "困难",
    category: "人力资源",
    sampleAnswer:
      "明确公司战略目标和岗位职责，设置可量化的KPI或OKR。建立过程辅导、中期回顾和结果校准机制，将绩效结果与激励发展挂钩。",
  },
  {
    id: "hr-15",
    title: "劳动法规",
    content:
      "解除劳动合同需要注意哪些法律风险？",
    tags: ["劳动法", "解除", "合规"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "确认解除理由合法、证据充分、程序合规。提前通知或支付代通知金，依法支付经济补偿，出具离职证明并办理社保转移。",
  },
  {
    id: "hr-16",
    title: "多元化",
    content:
      "如何推动职场多元化和包容性？",
    tags: ["多元化", "包容", "文化"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "在招聘、晋升和薪酬中避免偏见，提供无障碍设施和灵活工作制度。开展多样性培训，建立申诉渠道，营造尊重差异的氛围。",
  },
  {
    id: "hr-17",
    title: "校园招聘",
    content:
      "如何提升校园招聘的品牌吸引力和转化率？",
    tags: ["校招", "雇主品牌", "转化"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "提前布局目标院校，通过宣讲会、开放日和校友分享传递雇主价值。优化面试体验和offer流程，建立实习生转正通道。",
  },
  {
    id: "hr-18",
    title: "培训评估",
    content:
      "如何评估培训项目是否真正有效？",
    tags: ["培训", "评估", "效果"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "采用柯氏四级评估：反应层、学习层、行为层和结果层。通过测试、行为观察和业务指标变化判断培训对绩效的实际影响。",
  },
  {
    id: "hr-19",
    title: "远程入职",
    content:
      "远程办公背景下如何做好新员工入职？",
    tags: ["远程入职", "数字化", "体验"],
    difficulty: "简单",
    category: "人力资源",
    sampleAnswer:
      "提前寄送设备和资料，安排线上欢迎会和IT培训。明确远程工作规范和沟通方式，指定导师每日跟进，帮助新人快速融入。",
  },
  {
    id: "hr-20",
    title: "干部选拔",
    content:
      "如何科学选拔管理干部？",
    tags: ["干部", "选拔", "领导力"],
    difficulty: "困难",
    category: "人力资源",
    sampleAnswer:
      "综合绩效、能力、潜力和价值观评估，采用360度评价、述职答辩和情景模拟。结合组织发展需要，避免唯业绩论或论资排辈。",
  },
  {
    id: "hr-21",
    title: "人事系统",
    content:
      "HR数字化转型中应优先建设哪些系统能力？",
    tags: ["HR数字化", "系统", "效率"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "优先建设组织人事、考勤薪酬、招聘和绩效核心模块，实现数据互通。通过自助服务和数据分析提升效率和管理决策质量。",
  },
  {
    id: "hr-22",
    title: "员工申诉",
    content:
      "员工投诉直属上级不公平，你如何处理？",
    tags: ["申诉", "公平", "调查"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "保密受理并开展客观调查，听取双方陈述和证据。根据调查结果采取调解、处理或制度完善措施，保护举报人合法权益。",
  },
  {
    id: "hr-23",
    title: "人力成本",
    content:
      "业务收缩期如何合理控制人力成本？",
    tags: ["成本", "优化", "风险"],
    difficulty: "困难",
    category: "人力资源",
    sampleAnswer:
      "先通过自然减员、冻结招聘和减少加班控制成本。必要时进行岗位优化和协商解除，确保合法合规并妥善沟通，保留核心人才。",
  },
  {
    id: "hr-24",
    title: "学习地图",
    content:
      "如何为员工设计清晰的职业发展学习地图？",
    tags: ["学习地图", "发展", "晋升"],
    difficulty: "中等",
    category: "人力资源",
    sampleAnswer:
      "基于岗位胜任力模型，梳理各层级所需知识、技能和经验。提供课程、导师、轮岗和项目实践等多元路径，与晋升机制挂钩。",
  },
  {
    id: "hr-25",
    title: "入职体验",
    content:
      "如何让新员工在入职第一天留下良好印象？",
    tags: ["入职", "体验", "文化"],
    difficulty: "简单",
    category: "人力资源",
    sampleAnswer:
      "提前准备工位、设备和欢迎礼包，安排导师接待。介绍团队、业务和文化，明确第一周任务，让新人感到被重视和有方向。",
  },
  // 项目经理
  {
    id: "pmgr-1",
    title: "项目延期",
    content: "项目关键里程碑即将延期，你会如何向老板和客户同步并推动解决？",
    tags: ["风险管理", "沟通", "进度控制"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "先定位延期根因与影响范围；制定赶工或分期交付方案；向老板同步风险与所需资源；向客户坦诚说明原因、新的时间计划与补偿措施；每日站会盯紧关键路径。",
  },
  {
    id: "pmgr-2",
    title: "风险管理",
    content: "如何在项目启动阶段识别并管理主要风险？",
    tags: ["风险识别", "项目计划", "应对策略"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "通过头脑风暴、历史项目复盘、专家访谈识别技术、资源、需求、外部依赖等风险；评估概率与影响，建立风险登记册；制定规避、转移、减轻或接受策略，并定期跟踪。",
  },
  {
    id: "pmgr-3",
    title: "跨部门协作",
    content: "项目涉及多个部门，大家优先级不一致，你如何推动协作？",
    tags: ["跨部门协作", "干系人管理", "沟通"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "明确项目目标与各部门收益，争取高层支持；建立跨部门核心组与定期同步机制；将协作事项写入 OKR 或绩效考核；对阻塞问题及时升级，避免在项目内部空转。",
  },
  {
    id: "pmgr-4",
    title: "敏捷实践",
    content: "你在项目中如何实践 Scrum 或敏捷开发？遇到过哪些挑战？",
    tags: ["敏捷", "Scrum", "团队协作"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "采用 2 周 Sprint，举行计划会、每日站会、评审会与回顾会；用看板可视化进度；按优先级拆解用户故事。挑战包括需求频繁变更、估算不准、会议过多，我们通过限制 WIP、引入故事点估算、精简会议来改进。",
  },
  {
    id: "pmgr-5",
    title: "项目复盘",
    content: "项目结束后，你会如何组织复盘以沉淀经验？",
    tags: ["复盘", "知识管理", "持续改进"],
    difficulty: "简单",
    category: "项目经理",
    sampleAnswer:
      "采用 KISS 或五星复盘法：回顾目标、评估结果、分析原因、总结规律；邀请核心成员参与，鼓励开放发言；沉淀到 Wiki 与检查清单；对改进项设定负责人与完成时间。",
  },
  {
    id: "pmgr-6",
    title: "范围蔓延",
    content:
      "项目执行中客户不断提出新需求，你如何应对范围蔓延？",
    tags: ["范围管理", "变更控制", "客户沟通"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "建立变更控制流程，评估每个新需求对进度、成本和质量的影响。与客户明确优先级，签署变更单后再纳入范围，避免无序扩张。",
  },
  {
    id: "pmgr-7",
    title: "资源冲突",
    content:
      "多个项目同时争抢关键资源，你如何协调？",
    tags: ["资源管理", "优先级", "协调"],
    difficulty: "困难",
    category: "项目经理",
    sampleAnswer:
      "梳理各项目优先级和关键路径，与职能经理和项目发起人协商。必要时调整计划、增加资源或外包，确保战略项目优先保障。",
  },
  {
    id: "pmgr-8",
    title: "虚拟团队",
    content:
      "如何管理跨地域、跨时区的虚拟团队？",
    tags: ["虚拟团队", "远程协作", "沟通"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "建立统一的协作工具和沟通规范，明确工作时间和响应预期。通过异步文档、定期视频会议和清晰的目标管理保持同步，注重团队文化建设。",
  },
  {
    id: "pmgr-9",
    title: "干系人管理",
    content:
      "项目干系人众多且诉求冲突，你如何做好管理？",
    tags: ["干系人", "沟通", "冲突管理"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "识别干系人并分析影响力和利益诉求，制定差异化沟通策略。建立定期汇报机制，对冲突诉求寻求共赢方案，必要时升级决策。",
  },
  {
    id: "pmgr-10",
    title: "项目收尾",
    content:
      "项目收尾阶段需要完成哪些关键工作？",
    tags: ["收尾", "验收", "移交"],
    difficulty: "简单",
    category: "项目经理",
    sampleAnswer:
      "完成验收测试和文档移交，释放资源，核算成本，召开复盘会。确保知识沉淀到组织资产中，与客户确认质保和后续支持安排。",
  },
  {
    id: "pmgr-11",
    title: "敏捷估算",
    content:
      "敏捷项目中如何提高估算准确性？",
    tags: ["敏捷", "估算", "计划扑克"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "采用故事点、计划扑克和基准故事对齐团队认知。结合历史速率持续校准，将大需求拆小，允许估算误差并通过迭代调整。",
  },
  {
    id: "pmgr-12",
    title: "质量与进度",
    content:
      "客户要求压缩工期但质量不能降，你怎么办？",
    tags: ["质量", "进度", "权衡"],
    difficulty: "困难",
    category: "项目经理",
    sampleAnswer:
      "分析压缩工期的可行方案：增加资源、并行任务、砍低优先级需求或采用更高效的流程。与客户明确trade-off，避免牺牲测试和评审环节。",
  },
  {
    id: "pmgr-13",
    title: "供应商管理",
    content:
      "外包供应商交付延期，你如何推动项目回归正轨？",
    tags: ["供应商", "外包", "风险"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "启动合同约定的预警机制，与供应商高层对齐目标。重新确认交付计划和里程碑，增加检查点，必要时引入备选供应商或调整项目范围。",
  },
  {
    id: "pmgr-14",
    title: "团队激励",
    content:
      "长期加班导致团队士气低落，你如何激励？",
    tags: ["团队管理", "激励", "士气"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "合理安排调休和轮换，及时肯定成员贡献。设置阶段性目标和可视化的进展，让团队看到成果。与管理层争取资源支持，避免无效加班。",
  },
  {
    id: "pmgr-15",
    title: "项目立项",
    content:
      "一份完整的项目立项报告应包含哪些内容？",
    tags: ["立项", "商业论证", "计划"],
    difficulty: "简单",
    category: "项目经理",
    sampleAnswer:
      "包括项目背景、目标、范围、里程碑、资源预算、风险分析和收益评估。明确成功标准和决策依据，获得管理层正式授权。",
  },
  {
    id: "pmgr-16",
    title: "冲突解决",
    content:
      "项目组内两名核心成员发生激烈冲突，你如何处理？",
    tags: ["冲突", "沟通", "团队"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "分别倾听双方观点，找到共同目标和事实基础。组织面对面沟通，聚焦问题而非人身攻击，明确协作规则并跟进后续行为。",
  },
  {
    id: "pmgr-17",
    title: "变更影响",
    content:
      "需求变更后，你如何评估对项目的影响？",
    tags: ["变更管理", "影响分析", "决策"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "分析变更对范围、进度、成本、质量、风险和干系人的影响。更新项目基准和计划，与客户和团队沟通后执行变更。",
  },
  {
    id: "pmgr-18",
    title: "项目度量",
    content:
      "你会用哪些指标度量项目健康状况？",
    tags: ["度量", "KPI", "健康度"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "常用指标包括进度偏差、成本偏差、里程碑达成率、缺陷密度、风险关闭率和干系人满意度。通过仪表盘定期监控并及时预警。",
  },
  {
    id: "pmgr-19",
    title: "合同管理",
    content:
      "项目中如何管理合同与采购风险？",
    tags: ["合同", "采购", "风险"],
    difficulty: "困难",
    category: "项目经理",
    sampleAnswer:
      "明确SOW、验收标准和付款条件，保留变更书面记录。定期审查供应商履约情况，对违约行为及时采取措施，必要时寻求法务支持。",
  },
  {
    id: "pmgr-20",
    title: "远程会议",
    content:
      "如何提高项目远程会议效率？",
    tags: ["会议", "远程", "效率"],
    difficulty: "简单",
    category: "项目经理",
    sampleAnswer:
      "会前发送议程和材料，明确目标和决策项。会中控制时间，记录行动项和负责人。会后及时发送纪要并跟踪执行。",
  },
  {
    id: "pmgr-21",
    title: "领导力",
    content:
      "项目经理没有实权，如何推动团队完成任务？",
    tags: ["领导力", "影响力", "协作"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "依靠专业能力和沟通影响力，建立信任和共同目标。通过清晰计划、及时认可和合理授权调动积极性，用数据和事实争取资源支持。",
  },
  {
    id: "pmgr-22",
    title: "危机处理",
    content:
      "项目出现重大质量问题即将影响交付，你如何处理？",
    tags: ["危机", "质量", "应急"],
    difficulty: "困难",
    category: "项目经理",
    sampleAnswer:
      "立即成立攻关小组定位根因，评估影响范围。制定修复和回退方案，同步客户和管理层。加强测试和评审，避免问题再次扩散。",
  },
  {
    id: "pmgr-23",
    title: "知识管理",
    content:
      "项目结束后如何做好知识沉淀？",
    tags: ["知识管理", "复盘", "组织资产"],
    difficulty: "简单",
    category: "项目经理",
    sampleAnswer:
      "整理项目文档、经验教训和最佳实践，更新模板和检查清单。组织分享会，把个人经验转化为组织能力。",
  },
  {
    id: "pmgr-24",
    title: "职业认证",
    content:
      "PMP或敏捷认证对你的项目管理实践有何帮助？",
    tags: ["认证", "方法论", "实践"],
    difficulty: "简单",
    category: "项目经理",
    sampleAnswer:
      "认证提供了系统的方法论和共同语言，帮助我更规范地管理范围、进度、风险和干系人。但实践需结合项目实际灵活应用。",
  },
  {
    id: "pmgr-25",
    title: "多项目管理",
    content:
      "同时负责多个项目时，你如何进行优先级管理？",
    tags: ["多项目", "优先级", "时间管理"],
    difficulty: "中等",
    category: "项目经理",
    sampleAnswer:
      "根据战略重要性和紧急程度划分优先级，使用看板统一跟踪。每天预留处理突发问题的缓冲时间，定期与领导对齐资源分配。",
  },
  // 运营
  {
    id: "op-1",
    title: "活动策划",
    content: "如何策划一场拉新活动？请从目标、玩法、渠道、数据四个维度说明。",
    tags: ["活动策划", "拉新", "数据分析"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "目标：明确新增用户数与成本上限；玩法：设计邀请奖励、任务裂变或抽奖机制；渠道：根据用户画像选择公众号、社群、KOL 或信息流；数据：建立漏斗监控曝光-参与-分享-转化，实时监控 ROI，设置熔断与补量策略。",
  },
  {
    id: "op-2",
    title: "内容运营",
    content: "如何提升社区的内容生产量与内容质量？",
    tags: ["内容运营", "UGC", "社区"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "生产量：降低创作门槛（模板、话题、活动激励），建立创作者等级与流量扶持机制。质量：制定社区规范，引入审核与举报；通过精华推荐、加权曝光激励优质内容；定期输出官方内容树立标杆；用数据识别低质内容并降权。",
  },
  {
    id: "op-3",
    title: "用户分层",
    content:
      "如何基于用户价值进行分层运营？",
    tags: ["用户分层", "RFM", "精细化"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "可用RFM模型或活跃、付费、流失风险等维度分层。对不同层级用户设计差异化触达、权益和召回策略，提升整体LTV。",
  },
  {
    id: "op-4",
    title: "数据分析",
    content:
      "运营日常需要关注哪些核心指标？",
    tags: ["指标", "数据", "监控"],
    difficulty: "简单",
    category: "运营",
    sampleAnswer:
      "关注活跃、留存、转化、客单价、复购、CAC和LTV等核心指标。根据业务阶段确定北极星指标，建立日报/周报机制。",
  },
  {
    id: "op-5",
    title: "用户留存",
    content:
      "新用户次留低，你会如何提升？",
    tags: ["留存", "新用户", "激活"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "分析新用户流失节点，优化onboarding流程。通过新手任务、个性化推荐和即时价值呈现，让用户快速体验到产品核心价值。",
  },
  {
    id: "op-6",
    title: "增长实验",
    content:
      "如何设计并执行一个增长实验？",
    tags: ["增长实验", "A/B测试", "迭代"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "提出假设，确定指标和实验样本，设计对照组。小流量测试后分析结果，显著正向则全量推广，负向则记录原因并迭代。",
  },
  {
    id: "op-7",
    title: "社群运营",
    content:
      "如何提升社群活跃度和转化率？",
    tags: ["社群", "活跃", "转化"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "明确社群定位和价值，制定内容计划和互动机制。通过KOC培养、专属福利和限时活动提升活跃，适时推送转化内容。",
  },
  {
    id: "op-8",
    title: "危机应对",
    content:
      "运营活动出现漏洞导致用户投诉，你怎么处理？",
    tags: ["危机", "用户投诉", "应急"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "第一时间止损并公开说明，制定补偿方案。成立专项组复盘原因，修复漏洞并优化流程，主动与用户沟通恢复信任。",
  },
  {
    id: "op-9",
    title: "生命周期",
    content:
      "如何设计用户全生命周期运营策略？",
    tags: ["生命周期", "LTV", "运营策略"],
    difficulty: "困难",
    category: "运营",
    sampleAnswer:
      "按引入、成长、成熟、衰退和流失阶段设计策略。新人重激活，成熟用户重增购和忠诚度，流失用户重召回，全程数据驱动。",
  },
  {
    id: "op-10",
    title: "渠道运营",
    content:
      "如何评估和优化不同运营渠道的ROI？",
    tags: ["渠道", "ROI", "优化"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "追踪各渠道获客成本、转化率和LTV，计算综合ROI。对低效渠道优化或淘汰，对高效渠道加大投入，持续测试新渠道。",
  },
  {
    id: "op-11",
    title: "会员体系",
    content:
      "如何设计一套有效的会员体系？",
    tags: ["会员", "积分", "忠诚度"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "明确会员权益和成长路径，设计积分获取与消耗场景。通过等级权益、专属服务和生日福利提升粘性，定期评估成本与效果。",
  },
  {
    id: "op-12",
    title: "内容审核",
    content:
      "UGC社区如何做好内容审核与风控？",
    tags: ["UGC", "审核", "风控"],
    difficulty: "困难",
    category: "运营",
    sampleAnswer:
      "建立机器审核与人工复审结合的机制，制定清晰的社区规范。对敏感内容分级处理，保留审核日志，定期更新词库和模型。",
  },
  {
    id: "op-13",
    title: "Push策略",
    content:
      "如何制定推送策略避免打扰用户？",
    tags: ["Push", "触达", "用户体验"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "基于用户行为和偏好个性化推送，控制频次和时段。提供关闭选项，监测点击率和卸载率，优先推送高价值内容。",
  },
  {
    id: "op-14",
    title: "活动复盘",
    content:
      "活动结束后如何做数据复盘？",
    tags: ["复盘", "数据", "活动"],
    difficulty: "简单",
    category: "运营",
    sampleAnswer:
      "对比目标与实际完成度，分析流量、参与、转化和成本。总结成功经验和失败原因，输出可落地的改进建议并跟进。",
  },
  {
    id: "op-15",
    title: "跨界运营",
    content:
      "如何策划一场高效的跨界联合运营？",
    tags: ["跨界", "联合运营", "资源整合"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "选择用户画像互补、品牌调性契合的伙伴。明确双方权益、目标和资源投入，设计联合玩法并共同传播，事后按约定分润和复盘。",
  },
  {
    id: "op-16",
    title: "用户调研",
    content:
      "运营中如何快速做用户调研？",
    tags: ["用户调研", "问卷", "访谈"],
    difficulty: "简单",
    category: "运营",
    sampleAnswer:
      "根据问题选择问卷、访谈或可用性测试。样本要有代表性，问题聚焦核心假设。快速整理洞察并转化为运营动作，验证效果。",
  },
  {
    id: "op-17",
    title: "私域运营",
    content:
      "企业微信私域运营的关键是什么？",
    tags: ["私域", "企微", "用户关系"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "关键是通过人设、内容和权益建立信任。避免过度营销，提供有价值的信息和服务。分层运营并追踪转化，把私域做成长期资产。",
  },
  {
    id: "op-18",
    title: "补贴策略",
    content:
      "如何通过补贴拉动增长同时控制成本？",
    tags: ["补贴", "增长", "成本"],
    difficulty: "困难",
    category: "运营",
    sampleAnswer:
      "对新用户、沉默用户和高价值用户差异化补贴。设置使用门槛和有效期，监测补贴ROI和留存率，防止薅羊毛和补贴依赖。",
  },
  {
    id: "op-19",
    title: "产品运营协同",
    content:
      "运营和产品意见不一致时如何协作？",
    tags: ["协同", "产品", "沟通"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "回到共同目标用户价值和业务增长，用数据和用户反馈说话。通过小范围实验验证方案，避免主观争论，快速迭代。",
  },
  {
    id: "op-20",
    title: "拉新裂变",
    content:
      "设计裂变活动时需要注意什么？",
    tags: ["裂变", "拉新", "活动"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "设计有吸引力的奖励和简单的参与路径，降低分享门槛。监控裂变系数和作弊风险，确保奖励成本可控，避免打扰非目标用户。",
  },
  {
    id: "op-21",
    title: "运营职业",
    content:
      "你如何看待运营岗位未来的发展方向？",
    tags: ["职业", "趋势", "成长"],
    difficulty: "简单",
    category: "运营",
    sampleAnswer:
      "运营将向更细分、更数据化和更策略化方向发展。复合能力如数据分析、用户洞察和AI工具应用会成为核心竞争力。",
  },
  {
    id: "op-22",
    title: "流失预警",
    content:
      "如何建立用户流失预警和召回机制？",
    tags: ["流失", "预警", "召回"],
    difficulty: "困难",
    category: "运营",
    sampleAnswer:
      "定义流失标准和预警指标，通过行为下降、访问间隔等信号识别风险用户。设计多渠道召回策略和权益，评估召回ROI持续优化。",
  },
  {
    id: "op-23",
    title: "本地化运营",
    content:
      "产品进入不同城市或国家，运营需要做什么？",
    tags: ["本地化", "运营", "市场"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "研究当地用户习惯、文化和竞争环境，调整内容、活动和合作资源。建立本地团队或伙伴，持续收集反馈并优化运营策略。",
  },
  {
    id: "op-24",
    title: "用户反馈",
    content:
      "如何系统收集和利用用户反馈优化产品？",
    tags: ["反馈", "用户声音", "优化"],
    difficulty: "中等",
    category: "运营",
    sampleAnswer:
      "建立多渠道反馈入口，定期分类整理并识别高频问题。与产品协作排期优化，闭环反馈处理结果，让用户感到被重视。",
  },
  {
    id: "op-25",
    title: "运营自动化",
    content:
      "哪些运营工作适合自动化？",
    tags: ["自动化", "效率", "工具"],
    difficulty: "简单",
    category: "运营",
    sampleAnswer:
      "适合自动化的包括数据报表、定时推送、积分结算、常规提醒和简单客服。自动化释放人力，让运营聚焦策略和创意。",
  },
  // 市场
  {
    id: "mkt-1",
    title: "品牌定位",
    content: "请为一个新消费品牌制定品牌定位方案。",
    tags: ["品牌定位", "市场策略", "用户洞察"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "首先进行市场与用户调研，识别未被满足的需求与竞争空白；然后确定目标人群、核心价值主张与差异化关键词；接着设计品牌故事、视觉体系与传播语调；最后选择核心触点（社媒、种草、线下体验）持续输出一致内容，并通过 NPS 与搜索指数监测品牌认知。",
  },
  {
    id: "mkt-2",
    title: "市场调研",
    content:
      "进入新市场前，你会做哪些调研工作？",
    tags: ["市场调研", "竞品", "用户"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "分析市场规模、增长率、竞争格局和渠道结构。通过问卷、访谈和专家咨询了解用户需求与痛点，评估进入的可行性和关键成功因素。",
  },
  {
    id: "mkt-3",
    title: "用户画像",
    content:
      "如何构建精准的用户画像并指导营销？",
    tags: ["用户画像", "segmentation", "营销"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "收集人口统计、行为、需求和痛点数据，提炼典型用户特征。为不同画像设计差异化的内容、渠道和产品卖点，提高转化效率。",
  },
  {
    id: "mkt-4",
    title: "内容营销",
    content:
      "ToB企业如何做内容营销？",
    tags: ["内容营销", "ToB", "获客"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "围绕客户决策旅程生产白皮书、案例、行业报告和解决方案。通过官网、公众号、知乎和线下活动分发，用表单获取线索并孵化。",
  },
  {
    id: "mkt-5",
    title: "SEM/SEO",
    content:
      "如何制定搜索引擎营销策略？",
    tags: ["SEM", "SEO", "搜索营销"],
    difficulty: "困难",
    category: "市场",
    sampleAnswer:
      "SEO优化网站结构、关键词和内容，提升自然排名；SEM针对高价值关键词投放，快速获取流量。两者结合，根据ROI动态调整预算。",
  },
  {
    id: "mkt-6",
    title: "活动策划",
    content:
      "策划一场新品发布会需要关注哪些要点？",
    tags: ["发布会", "活动策划", "传播"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "明确目标受众和核心信息，设计议程、嘉宾和互动环节。提前邀约媒体和KOL，准备好新闻稿和视觉物料，会后持续传播和复盘。",
  },
  {
    id: "mkt-7",
    title: "预算分配",
    content:
      "年度市场预算如何分配到各渠道和项目？",
    tags: ["预算", "ROI", "分配"],
    difficulty: "困难",
    category: "市场",
    sampleAnswer:
      "根据历史ROI、业务目标和客户旅程分配预算。品牌建设和效果广告兼顾，保留实验预算测试新渠道，季度根据数据调整。",
  },
  {
    id: "mkt-8",
    title: "市场漏斗",
    content:
      "如何搭建从认知到成交的市场漏斗？",
    tags: ["漏斗", "线索", "转化"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "定义各环节指标和流转规则，通过内容、活动和广告获取线索。用MA工具打分和孵化，把成熟线索转交销售跟进并闭环反馈。",
  },
  {
    id: "mkt-9",
    title: "品牌传播",
    content:
      "如何在有限预算下提升品牌知名度？",
    tags: ["品牌", "传播", "预算"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "聚焦核心人群和差异化卖点，利用社交媒体、内容种草和KOC合作扩大声量。制造话题和事件营销，用低成本内容撬动自然传播。",
  },
  {
    id: "mkt-10",
    title: "危机公关",
    content:
      "品牌遭遇负面舆情，市场团队如何应对？",
    tags: ["危机公关", "舆情", "品牌"],
    difficulty: "困难",
    category: "市场",
    sampleAnswer:
      "快速核实事实，统一内部口径，由权威渠道发布回应。真诚道歉并提出整改措施，避免删帖和对抗。持续监测舆情并评估影响。",
  },
  {
    id: "mkt-11",
    title: "效果评估",
    content:
      "一次市场活动结束后，你如何评估效果？",
    tags: ["评估", "ROI", "复盘"],
    difficulty: "简单",
    category: "市场",
    sampleAnswer:
      "对比目标与实际数据，包括曝光、线索、转化和成本。分析各环节流失原因，收集销售和客户反馈，沉淀可复用的经验和素材。",
  },
  {
    id: "mkt-12",
    title: "获客成本",
    content:
      "如何降低CAC并提升获客质量？",
    tags: ["CAC", "获客", "优化"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "优化目标人群定向和创意素材，提升转化率。加强自然流量和口碑推荐，完善线索评分机制，把资源投向高价值渠道。",
  },
  {
    id: "mkt-13",
    title: "跨界合作",
    content:
      "如何选择并执行品牌跨界合作？",
    tags: ["跨界", "联名", "品牌"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "选择用户画像互补、调性契合的品牌。明确合作目标和权益，设计有话题性的产品或活动，整合双方渠道资源共同传播。",
  },
  {
    id: "mkt-14",
    title: "私域流量",
    content:
      "企业如何搭建和运营私域流量？",
    tags: ["私域", "社群", "复购"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "通过企微、社群和小程序沉淀用户，提供专属福利和内容。分层运营不同价值用户，提升复购和转介绍，降低获客成本。",
  },
  {
    id: "mkt-15",
    title: "营销自动化",
    content:
      "营销自动化能提升哪些环节的效率？",
    tags: ["MA", "自动化", "效率"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "可自动化完成线索评分、邮件/短信触达、行为追踪和再营销。让市场团队聚焦策略和创意，同时提升线索孵化效率。",
  },
  {
    id: "mkt-16",
    title: "出海营销",
    content:
      "中国品牌出海做营销有哪些关键点？",
    tags: ["出海", "本地化", "营销"],
    difficulty: "困难",
    category: "市场",
    sampleAnswer:
      "深入了解目标市场文化、法规和媒介环境，进行本地化内容和KOL合作。建立本地客服和信任背书，遵守数据隐私法规。",
  },
  {
    id: "mkt-17",
    title: "市场与销售协同",
    content:
      "市场部和销售部目标不一致时如何协同？",
    tags: ["协同", "目标", "流程"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "建立统一的线索定义和SLA，共同对pipeline和成交负责。定期召开联席会议，用数据复盘并调整策略，避免相互甩锅。",
  },
  {
    id: "mkt-18",
    title: "产品上市",
    content:
      "新品上市的市场推广节奏如何安排？",
    tags: ["GTM", "上市", "节奏"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "分为预热、爆发和持续销售三阶段。预热期制造期待，爆发期集中资源打爆，持续期通过内容和活动维持热度并促进转化。",
  },
  {
    id: "mkt-19",
    title: "数据驱动",
    content:
      "市场部如何用数据驱动决策？",
    tags: ["数据", "分析", "决策"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "建立完整的数据看板，追踪曝光、点击、线索、转化和ROI。通过A/B测试验证假设，用数据指导预算分配和创意优化。",
  },
  {
    id: "mkt-20",
    title: "品牌老化",
    content:
      "面对品牌老化，你会如何焕新？",
    tags: ["品牌焕新", "年轻化", "创新"],
    difficulty: "困难",
    category: "市场",
    sampleAnswer:
      "重新梳理品牌价值和目标人群，更新视觉语言和传播方式。通过产品创新、联名合作和社媒互动与年轻用户建立情感连接。",
  },
  {
    id: "mkt-21",
    title: "职业成长",
    content:
      "你认为自己作为市场人最核心的竞争力是什么？",
    tags: ["竞争力", "能力", "成长"],
    difficulty: "简单",
    category: "市场",
    sampleAnswer:
      "我认为是洞察用户和商业本质的能力，以及将洞察转化为可落地策略和可量化结果的执行力。持续学习和数据敏感度也很重要。",
  },
  {
    id: "mkt-22",
    title: "营销趋势",
    content:
      "未来三年市场营销最大的变化会是什么？",
    tags: ["趋势", "AI", "营销"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "AI将深度改变内容生产、用户洞察和个性化触达。隐私监管趋严使第一方数据更重要。品牌需从流量思维转向用户长期价值运营。",
  },
  {
    id: "mkt-23",
    title: "B2B品牌",
    content:
      "ToB企业的品牌建设与ToC有何不同？",
    tags: ["B2B", "品牌", "决策"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "ToB决策链长、理性程度高，品牌需强调可信、专业和长期价值。内容营销、案例口碑和行业活动比大规模广告投放更有效。",
  },
  {
    id: "mkt-24",
    title: "渠道管理",
    content:
      "如何管理和激励经销商或渠道伙伴？",
    tags: ["渠道", "经销商", "激励"],
    difficulty: "中等",
    category: "市场",
    sampleAnswer:
      "制定清晰的合作政策、价格体系和销售目标。提供培训、物料和市场支持，建立返点和荣誉激励机制，定期评估和优化渠道结构。",
  },
  {
    id: "mkt-25",
    title: "病毒传播",
    content:
      "如何设计有病毒传播潜力的营销活动？",
    tags: ["病毒营销", "创意", "传播"],
    difficulty: "困难",
    category: "市场",
    sampleAnswer:
      "找到能引发共鸣或社交货币的核心创意，降低参与门槛，设计清晰的分享路径和激励机制。结合KOL和热点放大传播，但避免低俗争议。",
  },
  // 公务员
  {
    id: "gw-1",
    title: "结构化面试",
    content: "群众到窗口办理业务，因材料不全无法办理而情绪激动，你作为工作人员如何处理？",
    tags: ["应急处理", "服务意识", "沟通技巧"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "第一，保持冷静，请群众到接待室就座，递上一杯水，耐心倾听诉求；第二，向群众解释政策规定，说明缺少材料的具体项；第三，提供一次性告知清单和样表，必要时协助网上预审或预约；第四，对确实困难的可容缺受理或联系相关部门协查；第五，回访确认办理结果，反思窗口指引是否清晰。",
  },
  {
    id: "gw-2",
    title: "时政分析",
    content: "谈谈你对‘数字政府’建设的理解。",
    tags: ["时政分析", "公共服务", "数字化"],
    difficulty: "困难",
    category: "公务员",
    sampleAnswer:
      "数字政府是运用大数据、云计算、人工智能等技术优化政务服务与治理模式。它能实现一网通办、数据共享、精准治理，提升群众获得感。建设中需注意数据安全与隐私保护，避免数字鸿沟，加强部门协同和标准统一，让技术真正服务于民。",
  },
  {
    id: "gw-3",
    title: "组织管理",
    content: "单位要组织一次廉政教育主题活动，领导交由你负责，你会如何安排？",
    tags: ["组织管理", "廉政教育", "计划执行"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "首先明确活动目标、参与人员和预算；其次制定方案，包括观看警示教育片、参观廉政基地、案例研讨和签订承诺书等环节；再次做好通知、场地、交通和资料准备；活动中做好签到与秩序维护；活动后整理图文报道，收集心得体会，建立长效机制。",
  },
  {
    id: "gw-4",
    title: "群众信访",
    content:
      "有群众到单位信访，情绪激烈，你作为接待人员如何处理？",
    tags: ["信访", "群众工作", "应急处理"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "热情接待，耐心倾听诉求，做好记录并安抚情绪。对合理诉求按程序受理并告知办理时限；对不合理诉求解释政策；对重大情况及时上报领导。",
  },
  {
    id: "gw-5",
    title: "政策执行",
    content:
      "上级政策与基层实际存在矛盾时，你怎么办？",
    tags: ["政策执行", "基层", "灵活应变"],
    difficulty: "困难",
    category: "公务员",
    sampleAnswer:
      "坚持原则性与灵活性统一，在合法合规前提下提出细化方案。及时向上级反映基层实际困难，争取政策解释或调整空间，避免简单一刀切。",
  },
  {
    id: "gw-6",
    title: "团队协作",
    content:
      "同事对工作推诿扯皮，影响整体进度，你如何协调？",
    tags: ["团队协作", "沟通", "责任心"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "主动了解各方职责和困难，明确任务分工和时间节点。必要时请领导协调，建立信息共享机制，强调共同目标和考核责任。",
  },
  {
    id: "gw-7",
    title: "服务意识",
    content:
      "如何在日常工作中体现以人民为中心的服务理念？",
    tags: ["服务意识", "群众", "宗旨"],
    difficulty: "简单",
    category: "公务员",
    sampleAnswer:
      "主动微笑服务、一次性告知所需材料、优化办事流程、减少群众跑腿。对特殊群体提供帮办代办，定期回访收集意见并改进。",
  },
  {
    id: "gw-8",
    title: "调查研究",
    content:
      "领导安排你开展一项基层调研，你会如何组织？",
    tags: ["调研", "基层", "方法论"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "明确调研目的和问题，制定方案并报领导审定。采用座谈、问卷、实地走访相结合的方式，广泛听取意见。整理分析后形成有数据、有案例、有建议的报告。",
  },
  {
    id: "gw-9",
    title: "保密工作",
    content:
      "公务员应如何做好保密工作？",
    tags: ["保密", "纪律", "合规"],
    difficulty: "简单",
    category: "公务员",
    sampleAnswer:
      "严格遵守保密法规，不通过非涉密渠道传输涉密信息，不随意复制、拍照或外带涉密材料。发现泄密隐患立即报告，参加保密教育培训。",
  },
  {
    id: "gw-10",
    title: "应急处突",
    content:
      "辖区内发生突发公共事件，你作为值班人员如何处置？",
    tags: ["应急", "值班", "协调"],
    difficulty: "困难",
    category: "公务员",
    sampleAnswer:
      "立即核实情况并按规定上报，启动应急预案。协调相关力量赶赴现场，做好信息发布和舆情引导，保障群众生命财产安全，事后总结复盘。",
  },
  {
    id: "gw-11",
    title: "廉政风险",
    content:
      "如何在岗位上防范廉政风险？",
    tags: ["廉政", "风险防控", "自律"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "明确权力清单和廉政风险点，严格执行审批程序，重大事项集体决策。保持亲清政商关系，主动接受监督，定期自查自纠。",
  },
  {
    id: "gw-12",
    title: "乡村振兴",
    content:
      "谈谈你对乡村振兴中产业振兴的理解。",
    tags: ["乡村振兴", "产业", "政策"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "产业振兴是乡村振兴的基础，要结合本地资源禀赋发展特色产业。完善基础设施、冷链物流和品牌营销，带动农民增收和村集体经济壮大。",
  },
  {
    id: "gw-13",
    title: "营商环境",
    content:
      "你认为政府应如何优化营商环境？",
    tags: ["营商环境", "放管服", "服务"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "深化放管服改革，简化审批流程，推行一网通办。加强政策透明度和兑现力度，保护企业合法权益，构建亲清政商关系。",
  },
  {
    id: "gw-14",
    title: "网络舆情",
    content:
      "单位工作被网民误解并引发负面舆情，你怎么应对？",
    tags: ["舆情", "回应", "公信力"],
    difficulty: "困难",
    category: "公务员",
    sampleAnswer:
      "迅速核实事实，由权威部门统一口径发布回应。客观说明情况、承认不足并公布整改措施，避免删帖激化矛盾，持续跟踪舆情走向。",
  },
  {
    id: "gw-15",
    title: "青年担当",
    content:
      "结合岗位谈谈新时代青年公务员的担当。",
    tags: ["青年", "担当", "价值观"],
    difficulty: "简单",
    category: "公务员",
    sampleAnswer:
      "新时代青年公务员应坚定理想信念、提升业务能力、扎根基层服务群众。在急难险重任务中冲锋在前，用实际行动践行初心使命。",
  },
  {
    id: "gw-16",
    title: "基层减负",
    content:
      "如何看待基层减负工作？",
    tags: ["基层减负", "形式主义", "实干"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "基层减负要避免以形式主义反形式主义。减少不必要的会议、报表和督查，让干部把更多精力投入到服务群众和抓落实上。",
  },
  {
    id: "gw-17",
    title: "公共服务",
    content:
      "如何提升政务大厅的服务效能？",
    tags: ["公共服务", "效能", "便民"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "推进一窗受理和并联审批，优化叫号系统和导引服务。加强工作人员培训，设立帮办代办窗口，用好评价机制持续改进。",
  },
  {
    id: "gw-18",
    title: "应急值班",
    content:
      "节假日值班期间接到紧急电话，你会如何处理？",
    tags: ["值班", "应急", "程序"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "详细记录时间、地点、事由和联系方式，初步判断紧急程度。按预案和领导指示办理，重大事项立即报告并做好交接记录。",
  },
  {
    id: "gw-19",
    title: "群众路线",
    content:
      "如何在工作中走好网上群众路线？",
    tags: ["群众路线", "网络", "互动"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "主动利用政务新媒体倾听民意，及时回应网民关切。把线上诉求转化为线下办理，定期分析热点问题，推动政策优化和服务改进。",
  },
  {
    id: "gw-20",
    title: "学习提升",
    content:
      "公务员应如何持续提升履职能力？",
    tags: ["学习", "能力", "成长"],
    difficulty: "简单",
    category: "公务员",
    sampleAnswer:
      "加强政治理论和政策法规学习，向实践和群众学习。积极参加培训和岗位练兵，注重总结反思，不断提升专业素养和群众工作能力。",
  },
  {
    id: "gw-21",
    title: "重大事项",
    content:
      "工作中发现重大安全隐患，但领导不在，你怎么办？",
    tags: ["安全", "决策", "责任"],
    difficulty: "困难",
    category: "公务员",
    sampleAnswer:
      "立即按应急预案采取临时措施控制风险，同时多渠道报告领导并请求指示。保留完整记录，事后配合调查处置，始终把人民安全放在首位。",
  },
  {
    id: "gw-22",
    title: "诚信建设",
    content:
      "如何推进社会信用体系建设？",
    tags: ["信用", "诚信", "治理"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "完善信用信息归集和共享机制，建立守信激励和失信惩戒制度。加强诚信宣传教育，保护信息主体合法权益，避免信用滥用。",
  },
  {
    id: "gw-23",
    title: "窗口冲突",
    content:
      "办事群众因排队时间过长与窗口人员发生争执，你如何处理？",
    tags: ["窗口", "冲突", "服务"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "第一时间介入安抚双方情绪，增开窗口或引导线上办理缓解排队。向群众道歉并说明原因，优化高峰时段人员配置和预约机制。",
  },
  {
    id: "gw-24",
    title: "绿色发展",
    content:
      "谈谈对地方政府推动绿色低碳发展的认识。",
    tags: ["绿色", "低碳", "发展"],
    difficulty: "中等",
    category: "公务员",
    sampleAnswer:
      "绿色低碳是高质量发展的必然要求。政府应优化产业布局、推广清洁能源、完善公共交通和垃圾分类，引导企业和公众共同参与。",
  },
  {
    id: "gw-25",
    title: "基层治理",
    content:
      "如何提升社区基层治理精细化水平？",
    tags: ["基层治理", "社区", "网格化"],
    difficulty: "困难",
    category: "公务员",
    sampleAnswer:
      "推动网格化管理与信息化平台结合，发动党员、志愿者和物业参与。建立居民需求快速响应机制，把矛盾化解在萌芽状态。",
  },
  // 测试工程师
  {
    id: "qa-1",
    title: "测试用例设计",
    content: "请针对电商App的下单流程，设计一套覆盖正常、异常与边界场景的测试用例。",
    tags: ["测试用例", "功能测试", "场景覆盖"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "我会从用户登录、商品详情、购物车、提交订单、支付、订单确认全流程拆解。正常场景包括标准下单、优惠券抵扣；异常场景覆盖库存不足、支付超时、网络中断；边界场景关注最大购买数量、最小金额、非法地址。用等价类、边界值和场景法组合，形成可追溯的需求矩阵。",
  },
  {
    id: "qa-2",
    title: "Bug生命周期",
    content: "描述一次你发现的严重缺陷，从定位、提交到关闭的完整处理过程。",
    tags: ["Bug管理", "缺陷流程", "沟通协作"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "在一次支付回调测试中，我发现订单状态未更新为已支付。我复现后抓包定位到回调签名校验异常，提交Bug并附日志、截图、复现步骤。开发修复后，我验证主路径和回归场景，确认无误关闭缺陷，并建议补充幂等性用例。",
  },
  {
    id: "qa-3",
    title: "自动化测试",
    content: "在什么情况下应该引入自动化测试？如何衡量自动化测试的投入产出比？",
    tags: ["自动化测试", "ROI", "回归测试"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "稳定且频繁回归的核心流程、接口和冒烟场景适合自动化。ROI衡量包括：编写维护成本、执行频率节省的人天、缺陷发现率、发布周期缩短。通常先用金字塔分层，单元自动化最多，UI最少，避免为易变需求过早自动化。",
  },
  {
    id: "qa-4",
    title: "接口测试",
    content: "使用Python或Postman进行接口测试时，你会重点校验哪些内容？",
    tags: ["接口测试", "API", "断言"],
    difficulty: "简单",
    category: "测试工程师",
    sampleAnswer:
      "我会校验状态码、响应结构、关键字段值、数据类型、业务规则、错误码和异常提示。同时关注鉴权、幂等、限流、超时和并发场景。通过参数化覆盖多组数据，并将断言与数据库状态、日志联动验证。",
  },
  {
    id: "qa-5",
    title: "性能测试",
    content: "如何设计并执行一次App启动性能测试？需要关注哪些指标和瓶颈？",
    tags: ["性能测试", "启动优化", "指标分析"],
    difficulty: "困难",
    category: "测试工程师",
    sampleAnswer:
      "首先明确启动定义与测试环境，使用性能工具录制冷启动流程。关注首屏时间、CPU、内存、FPS、网络请求耗时和包体积。通过埋点和火焰图定位耗时模块，例如主线程阻塞、资源加载或第三方SDK初始化，推动开发分阶段优化。",
  },
  {
    id: "qa-6",
    title: "等价类划分",
    content:
      "请说明等价类划分法在测试用例设计中的作用及实施步骤。",
    tags: ["测试用例", "等价类", "黑盒测试"],
    difficulty: "简单",
    category: "测试工程师",
    sampleAnswer:
      "等价类划分将输入域分为若干等价区间，每个区间选取代表性数据测试。步骤包括识别输入条件、划分有效等价类和无效等价类、为每类设计用例。它能有效减少用例数量，同时覆盖主要风险和异常场景。",
  },
  {
    id: "qa-7",
    title: "边界值分析",
    content:
      "为什么边界值容易出现缺陷？请举例说明边界值用例设计。",
    tags: ["边界值", "测试设计", "缺陷"],
    difficulty: "简单",
    category: "测试工程师",
    sampleAnswer:
      "程序常在边界条件处处理错误，如数组越界、循环次数、数值上下限。例如输入年龄在 18-60 之间，边界值用例应覆盖 17、18、19、59、60、61 以及空值和非数字输入，以验证边界处理是否正确。",
  },
  {
    id: "qa-8",
    title: "兼容性测试",
    content:
      "移动端 App 的兼容性测试需要覆盖哪些方面？",
    tags: ["兼容性", "移动端", "测试覆盖"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "兼容性测试覆盖操作系统版本、屏幕分辨率、设备型号、网络环境、浏览器内核、第三方输入法、权限设置和暗黑模式。可结合云测平台和主流机型矩阵进行测试，优先覆盖核心用户群体的设备分布。",
  },
  {
    id: "qa-9",
    title: "安全测试",
    content:
      "测试工程师在项目中如何开展基础安全测试？",
    tags: ["安全测试", "OWASP", "渗透测试"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "基础安全测试包括输入校验、SQL 注入、XSS、CSRF、越权访问、敏感信息泄露和文件上传漏洞。可使用 Burp Suite、OWASP ZAP 进行扫描，结合手工验证。对高危漏洞要复现并推动开发修复后回归验证。",
  },
  {
    id: "qa-10",
    title: "接口自动化测试",
    content:
      "如何设计稳定可维护的接口自动化测试框架？",
    tags: ["接口测试", "自动化", "Pytest"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "采用分层设计：底层封装 HTTP 请求和数据库操作，中间层定义业务接口和数据构造，上层用例聚焦场景。使用参数化和数据驱动管理测试数据，断言覆盖状态码、响应结构和业务规则。与 CI 集成，失败时及时通知。",
  },
  {
    id: "qa-11",
    title: "UI 自动化测试",
    content:
      "UI 自动化测试的优缺点是什么？如何提高其稳定性？",
    tags: ["UI自动化", "Selenium", "稳定性"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "UI 自动化适合回归核心流程，能模拟真实用户操作，但维护成本高、易受页面变化影响。提高稳定性可使用稳定的元素定位策略、显式等待、统一测试数据、失败重试机制和独立的测试环境，避免用例间相互影响。",
  },
  {
    id: "qa-12",
    title: "持续集成中的测试",
    content:
      "在 CI/CD 流程中，测试应如何编排才能快速反馈质量？",
    tags: ["CI/CD", "自动化测试", "质量门禁"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "代码提交后先运行单元测试和静态扫描，快速拦截基础问题；合入主干后运行接口自动化和集成测试； nightly 或发布前运行全量回归和性能测试。设置质量门禁，如覆盖率、用例通过率和漏洞数不达标则阻断发布。",
  },
  {
    id: "qa-13",
    title: "质量门禁",
    content:
      "你认为合理的质量门禁应包含哪些指标？",
    tags: ["质量门禁", "指标", "流程"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "质量门禁可包括代码评审通过、单元测试覆盖率达标、静态扫描无高危问题、自动化用例全部通过、安全漏洞修复、性能基线满足、需求验收完成。门禁应随团队成熟度逐步收紧，避免流于形式。",
  },
  {
    id: "qa-14",
    title: "探索性测试",
    content:
      "探索性测试与脚本化测试如何互补？",
    tags: ["探索性测试", "测试思维", "缺陷发现"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "脚本化测试保证核心路径和已知风险被覆盖，探索性测试依靠测试人员经验和创造力发现隐藏问题。两者互补：新版本先进行探索性测试发现意外行为，再补充为脚本化用例，实现知识沉淀和回归防护。",
  },
  {
    id: "qa-15",
    title: "移动端专项测试",
    content:
      "移动 App 除功能外还需关注哪些专项测试？",
    tags: ["移动端", "专项测试", "性能"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "除功能外还需关注性能测试（CPU、内存、流量、耗电、启动速度）、兼容性测试、弱网测试、稳定性测试、安全测试、权限测试和安装升级测试。使用 Instruments、Profiler 和云测平台辅助数据采集。",
  },
  {
    id: "qa-16",
    title: "性能测试指标",
    content:
      "服务端性能测试主要关注哪些指标？如何解读？",
    tags: ["性能测试", "指标", "服务端"],
    difficulty: "困难",
    category: "测试工程师",
    sampleAnswer:
      "主要指标包括 TPS/QPS、平均响应时间、P99/P95 延迟、错误率、CPU、内存、磁盘 IO 和网络带宽。TPS 反映吞吐能力，P99 反映长尾体验，资源利用率反映容量瓶颈。结合业务目标设定基线，定位最短板并优化。",
  },
  {
    id: "qa-17",
    title: "缺陷分析",
    content:
      "如何利用缺陷数据提升团队质量？",
    tags: ["缺陷分析", "质量改进", "数据驱动"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "定期统计缺陷的模块分布、严重程度、引入阶段和修复时长，识别高频问题模块和流程短板。若某阶段缺陷集中，可加强该阶段评审或测试。将分析结果反馈给开发和产品，推动根因修复和预防机制建立。",
  },
  {
    id: "qa-18",
    title: "测试左移",
    content:
      "什么是测试左移？如何在团队中推动？",
    tags: ["测试左移", "质量内建", "DevOps"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "测试左移是将测试活动提前到需求、设计和编码阶段，越早发现缺陷修复成本越低。推动方式包括参与需求评审、制定验收标准、推动单元测试、静态代码扫描、接口契约测试和开发自测，形成质量共建文化。",
  },
  {
    id: "qa-19",
    title: "数据一致性测试",
    content:
      "如何验证数据库、缓存和消息队列之间的数据一致性？",
    tags: ["数据一致性", "测试设计", "分布式"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "可通过构造异常场景如服务中断、重复消费、网络超时，检查最终数据状态是否符合预期。使用对账脚本比对数据库与缓存、上下游系统记录；针对幂等接口设计并发测试；必要时验证补偿和重试机制的正确性。",
  },
  {
    id: "qa-20",
    title: "职业规划",
    content:
      "你未来三到五年的测试职业规划是什么？",
    tags: ["职业规划", "测试", "成长"],
    difficulty: "简单",
    category: "测试工程师",
    sampleAnswer:
      "短期内提升自动化测试和性能测试能力，能独立负责项目质量；中期向测试开发或质量架构方向发展，搭建测试平台和 CI 流水线；长期希望成为质量负责人，推动团队质量文化和工程效率提升。",
  },
  {
    id: "qa-21",
    title: "推动开发修复缺陷",
    content:
      "当开发同学认为某个 Bug 优先级不高时，你怎么沟通？",
    tags: ["沟通", "缺陷管理", "协作"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "我会用数据和影响范围说明缺陷风险，如影响用户比例、是否阻塞主流程、是否可能引发次生问题。必要时找产品和项目经理共同评估优先级。若暂时不修复，明确记录风险和计划，上线后持续观察。",
  },
  {
    id: "qa-22",
    title: "印象深刻的缺陷",
    content:
      "请分享一个你发现的印象深刻的缺陷，以及处理过程。",
    tags: ["缺陷", "排查", "经验"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "我曾发现秒杀活动中库存扣减存在并发超卖。通过多线程压测复现后，定位到数据库更新未加锁。推动开发改为 Redis 预扣 + 唯一索引校验，我补充了并发用例和回归测试，上线后未再出现超卖。",
  },
  {
    id: "qa-23",
    title: "风险评估",
    content:
      "版本发布前，你会如何进行质量风险评估？",
    tags: ["风险评估", "发布", "质量"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "我会评估本次改动范围、影响模块、历史缺陷密度、自动化覆盖率和测试结果。识别未覆盖路径和高风险依赖，制定灰度、回滚和监控方案。对风险高的版本建议延长测试或分阶段发布。",
  },
  {
    id: "qa-24",
    title: "敏捷测试",
    content:
      "在敏捷迭代中，测试工程师如何配合快速交付？",
    tags: ["敏捷", "迭代", "测试"],
    difficulty: "中等",
    category: "测试工程师",
    sampleAnswer:
      "测试尽早参与需求澄清和估算，编写验收标准和可测试用例。采用探索性测试与自动化并重，持续集成中快速反馈。与开发结对完成接口测试，利用流水线自动部署测试环境。通过回顾会议持续改进流程。",
  },
  {
    id: "qa-25",
    title: "测试用例管理",
    content:
      "如何保证测试用例的可维护性和可追溯性？",
    tags: ["用例管理", "可追溯", "工具"],
    difficulty: "简单",
    category: "测试工程师",
    sampleAnswer:
      "用例应与需求关联，统一存放于 TestRail 或 wiki 等平台，包含前置条件、步骤、预期结果和优先级。定期评审和清理过时用例，命名规范、结构清晰。自动化用例与手工用例统一编号，便于追踪需求和缺陷。",
  },
  // 运维工程师
  {
    id: "ops-1",
    title: "线上故障处理",
    content: "生产服务突然出现大量超时和报错，你的应急排查与止损思路是什么？",
    tags: ["故障排查", "应急响应", "SRE"],
    difficulty: "困难",
    category: "运维工程师",
    sampleAnswer:
      "先通过监控大盘确认影响范围，迅速执行回滚、限流或扩容止损。然后查看日志、链路追踪和指标，定位根因；必要时拉通开发、DBA协同。修复后完成复盘，补充监控告警和应急预案，更新故障知识库。",
  },
  {
    id: "ops-2",
    title: "CI/CD流水线",
    content: "请描述一条从代码提交到生产上线的完整CI/CD流水线及其关键节点。",
    tags: ["CI/CD", "DevOps", "发布"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "代码提交后触发代码扫描与单元测试；通过后将制品推送到镜像仓库，构建Docker镜像；在测试环境部署并执行接口与UI自动化；预发环境进行灰度验证；最终通过蓝绿或滚动发布上线，并同步监控与回滚策略。",
  },
  {
    id: "ops-3",
    title: "监控告警",
    content: "如何设计一套高效且不扰民的监控告警体系？",
    tags: ["监控", "告警治理", "可观测性"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "监控应覆盖基础设施、应用指标、业务指标和日志追踪四层。告警按严重程度分级，设置合理的阈值、收敛和静默策略，避免重复告警。关键告警采用值班on-call，配合告警升级和自动化预案，确保问题可感知、可追溯、可自愈。",
  },
  {
    id: "ops-4",
    title: "容器化部署",
    content: "使用Docker和Kubernetes部署微服务时，如何保障高可用与弹性伸缩？",
    tags: ["Docker", "Kubernetes", "高可用"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "服务容器化后，通过Deployment多副本部署并配置Pod反亲和性，避免单节点故障。使用Service和Ingress做负载均衡，HPA根据CPU或自定义指标自动扩缩容，配合健康探针、优雅下线、配置中心与持久化存储策略。",
  },
  {
    id: "ops-5",
    title: "日志管理",
    content: "面对海量分布式系统日志，你会如何进行收集、存储和检索？",
    tags: ["日志", "ELK", "可观测性"],
    difficulty: "简单",
    category: "运维工程师",
    sampleAnswer:
      "采用Fluentd或Filebeat采集日志，经Kafka缓冲后写入Elasticsearch，通过Kibana构建检索和仪表盘。制定日志分级、保留策略和敏感信息脱敏规范。关键链路日志携带TraceID，便于与链路追踪系统联动排查。",
  },
  {
    id: "ops-6",
    title: "Linux 性能排查",
    content:
      "Linux 服务器 CPU 或 IO 高时，你会使用哪些命令定位问题？",
    tags: ["Linux", "性能排查", "命令行"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "CPU 高时用 top、mpstat、pidstat 定位进程和线程，结合 perf 或火焰图分析热点函数。IO 高时用 iostat、iotop、vmstat 定位磁盘读写高的进程，再用 strace 或 blktrace 追踪系统调用和 IO 模式。",
  },
  {
    id: "ops-7",
    title: "Shell 脚本实践",
    content:
      "编写 Shell 脚本时有哪些提高健壮性的习惯？",
    tags: ["Shell", "脚本", "运维自动化"],
    difficulty: "简单",
    category: "运维工程师",
    sampleAnswer:
      "使用 set -euo pipefail 开启严格模式；变量加引号防止空格分割；命令结果判断使用 exit code；日志输出带时间戳；敏感操作加确认提示；避免在脚本中硬编码密码，使用环境变量或密钥管理工具。",
  },
  {
    id: "ops-8",
    title: "Nginx 优化",
    content:
      "如何通过 Nginx 优化网站访问性能和高可用？",
    tags: ["Nginx", "性能优化", "高可用"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "可启用 Gzip/Brotli 压缩、静态资源长期缓存、HTTP2、连接池和 upstream keepalive。配置合理的 worker 进程数和连接数。高可用使用 Nginx Plus 或 Keepalived 做主备，后端多节点负载均衡。",
  },
  {
    id: "ops-9",
    title: "数据库备份",
    content:
      "你会如何设计 MySQL 的备份与恢复策略？",
    tags: ["MySQL", "备份", "恢复"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "采用全量备份加增量备份结合，使用 mysqldump 或 xtrabackup。binlog 开启并定期归档，支持按时间点恢复。备份文件异地存储并定期做恢复演练。核心库配置主从复制，故障时快速切换。",
  },
  {
    id: "ops-10",
    title: "网络故障排查",
    content:
      "服务间网络不通或延迟高，你会如何排查？",
    tags: ["网络", "排查", "延迟"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "先用 ping 和 traceroute 判断网络连通性和路径；用 nslookup/dig 检查 DNS；用 curl 或 telnet 测试端口；用 tcpdump 抓包分析报文；结合 netstat/ss 查看连接状态。若延迟高，检查带宽、路由跳数和中间设备。",
  },
  {
    id: "ops-11",
    title: "自动化运维",
    content:
      "运维自动化可以从哪些方面入手？",
    tags: ["自动化", "Ansible", "DevOps"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "自动化包括环境部署、配置管理、应用发布、监控告警、日志收集和故障处理。使用 Ansible、Terraform 或 SaltStack 管理配置，Jenkins/GitLab CI 做发布，配合脚本或 Operator 实现自动扩缩容和自愈。",
  },
  {
    id: "ops-12",
    title: "配置管理",
    content:
      "如何安全地管理服务器和应用的配置？",
    tags: ["配置管理", "安全", "最佳实践"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "配置集中存放在配置中心如 Nacos、Apollo 或 Consul，按环境隔离。敏感配置加密存储并限制访问权限。配置变更需审批、版本控制和回滚能力。使用 Git 管理基础配置，部署时通过模板渲染生成最终文件。",
  },
  {
    id: "ops-13",
    title: "Service Mesh",
    content:
      "Service Mesh 解决了什么问题？Istio 的典型应用场景有哪些？",
    tags: ["Service Mesh", "Istio", "微服务"],
    difficulty: "困难",
    category: "运维工程师",
    sampleAnswer:
      "Service Mesh 将服务间通信能力下沉到 Sidecar 代理，实现流量管理、安全、可观测性而不修改业务代码。Istio 常用于灰度发布、熔断限流、服务认证 mTLS、故障注入和统一遥测，适合大规模微服务治理。",
  },
  {
    id: "ops-14",
    title: "混沌工程",
    content:
      "什么是混沌工程？如何在生产环境安全地实施？",
    tags: ["混沌工程", "韧性", "故障演练"],
    difficulty: "困难",
    category: "运维工程师",
    sampleAnswer:
      "混沌工程通过主动注入故障验证系统韧性，如随机杀 Pod、模拟网络延迟。实施前需评估影响范围、设置熔断和自动回滚、选择低峰期、控制爆炸半径，并明确可观测指标。从测试环境逐步推进到生产灰度。",
  },
  {
    id: "ops-15",
    title: "GitOps 实践",
    content:
      "请解释 GitOps 的理念及其在交付流程中的优势。",
    tags: ["GitOps", "Kubernetes", "持续交付"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "GitOps 以 Git 为唯一可信源，声明式描述基础设施和应用状态，由控制器如 ArgoCD、Flux 自动同步到集群。优势包括版本可追溯、变更审计、回滚方便、权限清晰，减少人工操作带来的配置漂移和风险。",
  },
  {
    id: "ops-16",
    title: "容量规划",
    content:
      "如何做好线上服务的容量规划？",
    tags: ["容量规划", "压测", "扩容"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "容量规划需基于业务增长预测、历史流量曲线和压测数据。明确单机 QPS、响应时间和资源水位基线，计算所需实例数并预留冗余。大促前进行全链路压测，根据瓶颈点扩容或优化，避免过度采购。",
  },
  {
    id: "ops-17",
    title: "安全基线",
    content:
      "服务器和操作系统的安全基线通常包含哪些内容？",
    tags: ["安全基线", "服务器", "合规"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "安全基线包括最小化安装、关闭不必要端口和服务、及时补丁更新、启用防火墙、配置 SELinux/AppArmor、强密码策略、SSH 密钥登录和审计日志、文件权限最小化、禁用 root 远程登录等。",
  },
  {
    id: "ops-18",
    title: "多云管理",
    content:
      "企业在多云环境下会面临哪些运维挑战？如何应对？",
    tags: ["多云", "混合云", "云管理"],
    difficulty: "困难",
    category: "运维工程师",
    sampleAnswer:
      "挑战包括异构资源管理、网络打通、成本核算、统一监控和安全策略。应对方式包括使用 Terraform 等 IaC 工具统一管理、建立多云网络专线或 SD-WAN、统一可观测平台、制定跨云备份和容灾方案。",
  },
  {
    id: "ops-19",
    title: "SLA 与 SLO",
    content:
      "请解释 SLA、SLO、SLI 的含义，以及如何制定合理的 SLO。",
    tags: ["SLA", "SLO", "可靠性"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "SLI 是服务质量指标，如可用性、延迟；SLO 是目标值，如可用性 99.95%；SLA 是对外承诺及违约赔偿。制定 SLO 需参考历史数据、业务影响、成本和用户预期，避免过度承诺，同时设置错误预算控制发布节奏。",
  },
  {
    id: "ops-20",
    title: "职业规划",
    content:
      "你未来三到五年的运维工程师职业规划是什么？",
    tags: ["职业规划", "运维", "成长"],
    difficulty: "简单",
    category: "运维工程师",
    sampleAnswer:
      "短期内掌握云原生、Kubernetes 和可观测体系，能独立负责生产环境稳定性；中期向 SRE 转型，通过自动化和工程化提升系统可靠性；长期希望成为平台工程或稳定性负责人，推动组织级的运维能力建设。",
  },
  {
    id: "ops-21",
    title: "故障复盘沟通",
    content:
      "故障复盘时如何与开发和业务方沟通，避免甩锅？",
    tags: ["故障复盘", "沟通", "SRE"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "复盘聚焦于事而非人，基于时间线还原故障经过，明确触发因素、扩大原因和止损过程。使用 5 Whys 找到根因，制定可执行的改进项并分配责任人。强调团队协作，共同承担改进目标，形成正向文化。",
  },
  {
    id: "ops-22",
    title: "运维项目经验",
    content:
      "请介绍一个你主导或参与的运维改进项目。",
    tags: ["项目经验", "运维", "成果"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "我曾推动 CI/CD 流水线升级，将发布流程从手工脚本改为 GitLab CI + ArgoCD，实现灰度发布和自动回滚。发布频率从每周两次提升到每天多次，回滚时间从半小时缩短到 5 分钟，线上发布故障下降 70%。",
  },
  {
    id: "ops-23",
    title: "值班 On-call",
    content:
      "作为 On-call 运维，你如何平衡响应速度与生活质量？",
    tags: ["On-call", "值班", "工作生活平衡"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "我会确保告警分级合理，低级别告警不在夜间打扰；完善 Runbook 和自动化预案，让常见问题能自动处理或快速自助恢复；轮班制度公平，保证轮换和补休。长期来看，通过提升系统稳定性减少告警量。",
  },
  {
    id: "ops-24",
    title: "灾备演练",
    content:
      "你会如何组织一次灾备演练？",
    tags: ["灾备", "演练", "高可用"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "演练前明确目标、场景、范围和回滚方案，通知相关方。模拟数据库主库故障、可用区断电等场景，验证切换流程和 RTO/RPO。演练中记录每个步骤耗时和问题，演练后复盘并更新预案，修复发现的缺陷。",
  },
  {
    id: "ops-25",
    title: "云成本优化",
    content:
      "如何在不降低稳定性的前提下优化云资源成本？",
    tags: ["成本优化", "FinOps", "云资源"],
    difficulty: "中等",
    category: "运维工程师",
    sampleAnswer:
      "优化方式包括使用 Spot/Reserved Instances 降低计算成本，按访问频率配置存储分层，清理闲置资源和过期镜像，利用自动伸缩匹配负载。建立成本分摊看板，推动业务团队按需申请和释放资源。",
  },
  // 安卓开发
  {
    id: "android-1",
    title: "Activity生命周期",
    content: "请简述Activity的生命周期方法及onSaveInstanceState的使用场景。",
    tags: ["Android", "Activity", "生命周期"],
    difficulty: "简单",
    category: "安卓开发",
    sampleAnswer:
      "Activity生命周期包括onCreate、onStart、onResume、onPause、onStop、onDestroy。onSaveInstanceState在系统回收或配置变化前调用，适合保存临时UI状态，例如EditText内容或滚动位置，配合ViewModel可更优雅地管理数据。",
  },
  {
    id: "android-2",
    title: "Handler机制",
    content: "请解释Handler、Looper、MessageQueue的工作原理，以及如何避免内存泄漏。",
    tags: ["Handler", "异步", "内存泄漏"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "Handler将消息发送到Looper管理的MessageQueue，Looper循环取出并回调handleMessage。内存泄漏常见于非静态内部类持有Activity引用。解决方案包括使用静态内部类加WeakReference、或在onDestroy中移除消息和回调。",
  },
  {
    id: "android-3",
    title: "屏幕适配",
    content: "如何解决Android多分辨率、多设备的屏幕适配问题？",
    tags: ["屏幕适配", "UI", "兼容性"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "使用dp、sp和ConstraintLayout进行相对布局，为不同屏幕提供多套资源目录，利用weight和百分比适配。针对异形屏使用WindowInsets处理安全区域。通过AutoSize或自定义密度方案统一设计稿比例，减少碎片化管理成本。",
  },
  {
    id: "android-4",
    title: "性能优化",
    content: "Android应用启动慢、界面卡顿，你会从哪些方面进行优化？",
    tags: ["性能优化", "启动速度", "卡顿"],
    difficulty: "困难",
    category: "安卓开发",
    sampleAnswer:
      "启动优化包括减少Application初始化、延迟加载第三方SDK、使用启动器并行化任务和异步预加载。卡顿优化关注主线程耗时、过度绘制、布局层级和内存抖动。可借助Systrace、Profiler和Choreographer定位掉帧原因，并针对性优化。",
  },
  {
    id: "android-5",
    title: "Jetpack组件",
    content: "你在项目中使用过哪些Jetpack组件？它们解决了什么问题？",
    tags: ["Jetpack", "MVVM", "Room"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "我使用过ViewModel管理界面数据生命周期，LiveData实现响应式更新，Room做本地数据持久化，Navigation管理页面路由，WorkManager处理后台任务。它们减少了样板代码，让架构更清晰，也便于单元测试和团队协作。",
  },
  {
    id: "android-6",
    title: "Kotlin 相比 Java 的优势",
    content:
      "你为什么在 Android 项目中使用 Kotlin？它解决了哪些 Java 的痛点？",
    tags: ["Kotlin", "Android", "语言特性"],
    difficulty: "简单",
    category: "安卓开发",
    sampleAnswer:
      "Kotlin 语法更简洁，空安全机制减少 NPE，扩展函数增强可读性，协程让异步代码更易写。相比 Java，Kotlin 减少样板代码，支持数据类、when 表达式和默认参数，Google 也推荐其为 Android 首选语言。",
  },
  {
    id: "android-7",
    title: "Jetpack Compose",
    content:
      "Jetpack Compose 与传统 View 系统有什么区别？",
    tags: ["Compose", "UI", "声明式"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "Compose 是声明式 UI 框架，界面由状态驱动，自动重组变化部分。传统 View 系统是命令式，需要手动更新视图。Compose 减少了 XML 和样板代码，便于实现动态 UI 和动画，与 ViewModel、LiveData 配合良好。",
  },
  {
    id: "android-8",
    title: "Android 内存泄漏",
    content:
      "Android 中常见的内存泄漏场景有哪些？如何检测和避免？",
    tags: ["内存泄漏", "LeakCanary", "生命周期"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "常见泄漏包括非静态内部类持有 Activity、Handler 延迟消息、监听器未注销、Bitmap 未回收、静态集合持有对象。避免方式有使用静态内部类加 WeakReference、及时移除消息和监听器、使用 Application Context。检测可用 LeakCanary 和 Profiler。",
  },
  {
    id: "android-9",
    title: "ANR 分析",
    content:
      "应用出现 ANR，你会如何定位和解决？",
    tags: ["ANR", "主线程", "性能"],
    difficulty: "困难",
    category: "安卓开发",
    sampleAnswer:
      "ANR 通常由主线程执行耗时操作或等待锁导致。我会查看 data/anr/traces.txt 定位主线程阻塞点，结合 Systrace 和 Profiler 分析。解决方式包括将 IO、网络、复杂计算放到子线程，避免主线程同步锁，优化启动任务和广播处理。",
  },
  {
    id: "android-10",
    title: "启动优化",
    content:
      "如何系统性优化 Android 应用的冷启动速度？",
    tags: ["启动优化", "冷启动", "性能"],
    difficulty: "困难",
    category: "安卓开发",
    sampleAnswer:
      "冷启动优化包括减少 Application 和主 Activity 初始化、延迟加载非必要 SDK、使用启动器并行初始化任务、异步预加载数据、优化布局层级、减少首屏绘制。通过 Systrace 和 App Startup 库监控各环节耗时。",
  },
  {
    id: "android-11",
    title: "网络请求设计",
    content:
      "Android 项目中如何设计稳定的网络层？",
    tags: ["网络", "Retrofit", "OkHttp"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "使用 Retrofit 加 OkHttp 构建网络层，统一处理 baseUrl、拦截器、超时、重试和缓存。通过自定义 CallAdapter 统一响应解析和错误处理。结合协程或 RxJava 管理异步，避免内存泄漏，并做弱网和异常降级。",
  },
  {
    id: "android-12",
    title: "本地存储",
    content:
      "Android 中有哪些本地存储方案？如何选择？",
    tags: ["存储", "Room", "MMKV"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "常见方案有 SharedPreferences、DataStore、MMKV、Room 和文件/SQLite。轻量键值用 MMKV 或 DataStore；结构化数据用 Room；大文件或缓存用文件存储。MMKV 性能高适合高频写入，Room 适合复杂查询和关系数据。",
  },
  {
    id: "android-13",
    title: "通知机制",
    content:
      "Android 通知有哪些关键概念？如何做好适配？",
    tags: ["通知", "Notification", "适配"],
    difficulty: "简单",
    category: "安卓开发",
    sampleAnswer:
      "通知需创建 NotificationChannel，设置重要性级别。Android 8.0 以上必须指定 channel，否则不显示。注意通知权限申请、折叠和分组、富媒体通知。不同厂商可能有自定义限制，需测试适配。",
  },
  {
    id: "android-14",
    title: "权限管理",
    content:
      "Android 运行时权限如何申请？需要注意什么？",
    tags: ["权限", "运行时权限", "隐私"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "危险权限需在运行时动态申请，使用 ActivityResultLauncher 或 requestPermissions。要处理用户拒绝、永久拒绝和 rationale 解释。Android 11 起单次权限和后台位置权限更严格，应遵循最小权限原则。",
  },
  {
    id: "android-15",
    title: "Android 单元测试",
    content:
      "Android 项目中如何做单元测试和集成测试？",
    tags: ["单元测试", "JUnit", "Mockito"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "纯 JVM 逻辑用 JUnit 和 Mockito 测试；依赖 Android 组件的用 Robolectric 在 JVM 运行；UI 测试用 Espresso。测试应与网络、数据库解耦，使用 fake 对象。将测试集成到 CI，保证核心逻辑覆盖。",
  },
  {
    id: "android-16",
    title: "热修复",
    content:
      "Android 热修复的原理是什么？有哪些主流方案？",
    tags: ["热修复", "Tinker", "Sophix"],
    difficulty: "困难",
    category: "安卓开发",
    sampleAnswer:
      "热修复通过替换或插桩已有类/资源实现不发版修复。常见方案有 Tinker（基于 dex 差量合成）、Sophix（基于 native 替换）、Robust（方法插桩）。需考虑兼容性、补丁安全校验、回滚机制和分发渠道。",
  },
  {
    id: "android-17",
    title: "插件化",
    content:
      "Android 插件化解决了什么问题？实现难点有哪些？",
    tags: ["插件化", "动态加载", "架构"],
    difficulty: "困难",
    category: "安卓开发",
    sampleAnswer:
      "插件化用于动态下发功能模块，减小主包体积，实现按需加载。难点包括 Dex 加载、资源隔离、四大组件生命周期管理、跨进程通信和版本兼容性。随着 Google 对私有 API 限制，插件化维护成本越来越高。",
  },
  {
    id: "android-18",
    title: "音视频开发",
    content:
      "Android 中播放和录制音视频有哪些常用方案？",
    tags: ["音视频", "MediaCodec", "ExoPlayer"],
    difficulty: "困难",
    category: "安卓开发",
    sampleAnswer:
      "播放可用 MediaPlayer、ExoPlayer 或自研解码器；录制可用 MediaRecorder 或 Camera2/MediaCodec。复杂场景如美颜、滤镜需使用 OpenGL ES 和 MediaCodec 自定义处理。要注意硬解码兼容性、同步问题和性能优化。",
  },
  {
    id: "android-19",
    title: "Android 架构模式",
    content:
      "MVC、MVP、MVVM 和 MVI 在 Android 中如何取舍？",
    tags: ["架构", "MVVM", "MVI"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "MVC 易导致 Activity 臃肿；MVP 通过接口解耦但接口成本高；MVVM 结合 Jetpack ViewModel 和 LiveData，数据驱动 UI，便于测试；MVI 强调单向数据流和不可变状态，适合复杂 UI 协作。新项目推荐 MVVM 或 MVI。",
  },
  {
    id: "android-20",
    title: "职业规划",
    content:
      "你未来三到五年的 Android 开发职业规划是什么？",
    tags: ["职业规划", "Android", "成长"],
    difficulty: "简单",
    category: "安卓开发",
    sampleAnswer:
      "短期内精通 Kotlin、Jetpack 和性能优化，能独立负责复杂模块；中期扩展跨端和架构能力，主导 App 技术演进；长期希望在移动端架构或音视频、性能等垂直领域形成深度，带动团队成长。",
  },
  {
    id: "android-21",
    title: "与产品沟通",
    content:
      "如果产品需求在技术实现上成本很高，你会怎么处理？",
    tags: ["沟通", "需求", "协作"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "我会向产品解释技术难点、开发周期和风险，提供替代方案或分阶段实现计划。通过 Demo 或数据说明不同方案的差异，共同在用户体验、开发成本和上线时间之间找到平衡。",
  },
  {
    id: "android-22",
    title: "最有成就感的 Android 项目",
    content:
      "介绍一个你最有成就感的 Android 项目。",
    tags: ["项目经验", "Android", "成果"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "我负责过一款电商 App 的首页重构，使用 RecyclerView 多类型布局替代旧方案，实现动态化配置和局部刷新。优化后首页加载时间下降 40%，崩溃率下降 25%，并支持运营实时调整楼层配置。",
  },
  {
    id: "android-23",
    title: "跨平台方案",
    content:
      "如何看待 Flutter、React Native 与原生开发的关系？",
    tags: ["跨平台", "Flutter", "React Native"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "跨平台方案适合业务迭代快、UI 统一的场景，能降低双端成本。但对性能、平台特性和生态有较高要求时，原生仍是首选。我认为两者可以共存，核心模块原生，通用业务用跨平台，根据团队能力和业务特点选择。",
  },
  {
    id: "android-24",
    title: "Android 安全",
    content:
      "Android 应用开发中需要注意哪些安全问题？",
    tags: ["安全", "Android", "逆向"],
    difficulty: "中等",
    category: "安卓开发",
    sampleAnswer:
      "注意 HTTPS 通信、证书校验、敏感信息加密存储、避免硬编码密钥、代码混淆和加固、反调试检测、ContentProvider 权限控制。关键逻辑可放到服务端，客户端只做展示和输入校验。",
  },
  {
    id: "android-25",
    title: "学习新技术",
    content:
      "Android 技术栈较广，你如何保持学习？",
    tags: ["学习", "Android", "成长"],
    difficulty: "简单",
    category: "安卓开发",
    sampleAnswer:
      "我会阅读官方文档和源码，关注 Google I/O 和 Android 开发者博客，通过开源项目学习最佳实践。遇到新技术先了解原理和适用场景，在 side project 中验证后再考虑引入工作项目。",
  },
  // iOS开发
  {
    id: "ios-1",
    title: "UIViewController生命周期",
    content: "简述UIViewController的生命周期及常用回调方法的使用场景。",
    tags: ["iOS", "生命周期", "UIKit"],
    difficulty: "简单",
    category: "iOS开发",
    sampleAnswer:
      "UIViewController生命周期包括loadView、viewDidLoad、viewWillAppear、viewDidAppear、viewWillDisappear、viewDidDisappear。viewDidLoad用于一次性初始化，viewWillAppear处理视图即将显示的逻辑，viewDidDisappear适合停止计时器或注销通知。",
  },
  {
    id: "ios-2",
    title: "内存管理",
    content: "在ARC环境下，循环引用是如何产生的？如何检测与解决？",
    tags: ["ARC", "内存管理", "循环引用"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "循环引用常见于块、代理和互相持有的对象之间。解决方式包括使用weak、unowned打破引用环，以及将块属性声明为copy并在内部用weak self。检测工具可使用Instruments的Leaks和Allocation，或启用Xcode的循环引用检测提示。",
  },
  {
    id: "ios-3",
    title: "GCD多线程",
    content: "如何在iOS中使用GCD处理并发任务和线程安全问题？",
    tags: ["GCD", "多线程", "并发"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "可使用dispatch_async将任务提交到全局队列并发执行，使用dispatch_group等待多个任务完成。线程安全方面，对共享资源采用串行队列或dispatch_barrier_async读写隔离，必要时使用NSLock或pthread_mutex。避免在主线程做耗时操作。",
  },
  {
    id: "ios-4",
    title: "Swift与OC混编",
    content: "在一个项目中同时使用Swift和Objective-C，需要注意哪些问题？",
    tags: ["Swift", "Objective-C", "混编"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "需要通过桥接头文件将Objective-C暴露给Swift，并通过生成的Swift头文件在OC中调用Swift。注意可选类型、nullability、命名空间和动态派发差异。建议新模块用Swift编写，逐步替换旧OC代码，并保持统一的错误处理与编码规范。",
  },
  {
    id: "ios-5",
    title: "App性能优化",
    content: "iOS应用出现卡顿和耗电，你会如何定位与优化？",
    tags: ["性能优化", "Instruments", "耗电"],
    difficulty: "困难",
    category: "iOS开发",
    sampleAnswer:
      "使用Instruments的Time Profiler定位主线程耗时，Core Animation检测离屏渲染和图层混合，Energy Log分析耗电来源。优化方向包括减少布局计算、图片解码、网络请求和后台任务，使用懒加载、缓存和异步渲染提升体验。",
  },
  {
    id: "ios-6",
    title: "SwiftUI 与 UIKit",
    content:
      "SwiftUI 和 UIKit 各适合什么场景？能否在一个项目中混用？",
    tags: ["SwiftUI", "UIKit", "UI"],
    difficulty: "简单",
    category: "iOS开发",
    sampleAnswer:
      "SwiftUI 适合新项目、快速原型和声明式 UI 场景，代码量少、预览方便。UIKit 适合复杂自定义动画、历史项目和需要精细控制的场景。两者可通过 UIHostingController 和 UIViewRepresentable 混用，逐步迁移。",
  },
  {
    id: "ios-7",
    title: "Combine 与 RxSwift",
    content:
      "请比较 Combine 和 RxSwift，并说明响应式编程在 iOS 中的应用。",
    tags: ["Combine", "RxSwift", "响应式"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "Combine 是 Apple 原生框架，与 SwiftUI 和 Foundation 集成好，仅支持 iOS 13+。RxSwift 跨平台、生态成熟但需引入第三方库。响应式编程适合处理异步事件流，如网络请求、用户输入和 KVO，能简化回调嵌套。",
  },
  {
    id: "ios-8",
    title: "Swift 语言特性",
    content:
      "Swift 中可选型、协议扩展和泛型各解决了什么问题？",
    tags: ["Swift", "可选型", "协议扩展"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "可选型强制处理空值，减少运行时崩溃。协议扩展可为多个类型统一添加默认实现，促进代码复用。泛型让函数和类型在不指定具体类型时工作，提高灵活性和类型安全，如 Array、Dictionary 和泛型网络层。",
  },
  {
    id: "ios-9",
    title: "ARC 与循环引用",
    content:
      "ARC 环境下循环引用有哪些常见场景？如何用 Instruments 检测？",
    tags: ["ARC", "内存管理", "循环引用"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "常见场景包括闭包捕获 self、代理未声明 weak、互相持有的对象。闭包中使用 [weak self] 或 [unowned self] 打破引用环。Instruments 的 Leaks 工具可自动检测循环引用，Allocation 工具观察对象是否被正常释放。",
  },
  {
    id: "ios-10",
    title: "iOS 性能优化",
    content:
      "iOS 应用出现卡顿和耗电，你会如何系统优化？",
    tags: ["性能优化", "Instruments", "卡顿"],
    difficulty: "困难",
    category: "iOS开发",
    sampleAnswer:
      "使用 Instruments 的 Time Profiler 定位主线程耗时，Core Animation 检测离屏渲染和过度绘制，Energy Log 分析耗电来源。优化包括减少布局计算、异步加载图片、合并网络请求、降低定位频率、优化动画和使用 Instruments 持续验证。",
  },
  {
    id: "ios-11",
    title: "网络层设计",
    content:
      "如何设计一个稳定、可测试的 iOS 网络层？",
    tags: ["网络", "Alamofire", "Moya"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "我会封装基于 Alamofire 或 URLSession 的网络管理器，统一配置超时、重试、缓存和鉴权。使用 Moya 定义 TargetType 将接口参数化，配合 Codable 解析。通过协议注入 Mock 数据，方便单元测试和 UI 测试。",
  },
  {
    id: "ios-12",
    title: "数据持久化",
    content:
      "iOS 中 Core Data、Realm 和 UserDefaults 各适合什么场景？",
    tags: ["持久化", "Core Data", "Realm"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "UserDefaults 适合少量键值配置。Core Data 适合复杂对象图和关系数据，集成 iCloud 但学习曲线陡。Realm 性能高、API 简洁，适合作为 SQLite 替代。选型看数据结构复杂度、查询需求和团队熟悉度。",
  },
  {
    id: "ios-13",
    title: "推送通知",
    content:
      "iOS 远程推送的实现流程是怎样的？",
    tags: ["APNs", "推送", "通知"],
    difficulty: "简单",
    category: "iOS开发",
    sampleAnswer:
      "服务端通过 APNs 证书或 Token 向苹果服务器发送推送，APNs 再下发到设备。App 需注册通知权限、获取 device token 并上传服务端。iOS 10+ 使用 UserNotifications 框架处理前台和后台通知，支持富媒体和自定义 UI。",
  },
  {
    id: "ios-14",
    title: "iOS 单元测试",
    content:
      "iOS 项目中如何开展单元测试和 UI 测试？",
    tags: ["单元测试", "XCTest", "Mock"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "使用 XCTest 编写单元测试，依赖注入和协议隔离被测对象。纯逻辑用 XCTAssert 验证；网络层用 URLProtocol 或自定义协议 mock。UI 测试用 XCUITest 模拟用户操作。将测试加入 CI，保证核心流程回归。",
  },
  {
    id: "ios-15",
    title: "签名与打包",
    content:
      "请简述 iOS 应用签名和上架流程中的关键环节。",
    tags: ["签名", "证书", "上架"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "开发前需创建 App ID、证书和描述文件。Xcode 用私钥签名，验证应用完整性和开发者身份。上架前需配置应用信息、截图、隐私政策，Archive 后上传 App Store Connect，通过审核后发布。TestFlight 可用于内测和灰度。",
  },
  {
    id: "ios-16",
    title: "iOS 热修复",
    content:
      "iOS 热修复有哪些方案？各自限制是什么？",
    tags: ["热修复", "JSPatch", "Wax"],
    difficulty: "困难",
    category: "iOS开发",
    sampleAnswer:
      "历史上有 JSPatch、Wax 等基于 JS 调用 Objective-C 的方案，但因审核风险已很少使用。目前主流是通过下发的配置或 Web 页面动态调整逻辑，或利用 SwiftUI 的声明式特性远程配置 UI。苹果对热更新代码审核严格，需谨慎。",
  },
  {
    id: "ios-17",
    title: "组件化",
    content:
      "iOS 项目如何做组件化？CocoaPods 和 Swift Package Manager 如何配合？",
    tags: ["组件化", "CocoaPods", "SPM"],
    difficulty: "困难",
    category: "iOS开发",
    sampleAnswer:
      "组件化按业务或功能拆分为独立模块，通过私有 CocoaPods 仓库或 SPM 管理依赖。定义清晰接口和路由协议，降低模块间耦合。主工程集成各组件，CI 分别构建和测试。SPM 适合纯 Swift 组件，CocoaPods 生态更成熟。",
  },
  {
    id: "ios-18",
    title: "音视频处理",
    content:
      "iOS 中音视频播放和编辑有哪些常用框架？",
    tags: ["音视频", "AVFoundation", "Metal"],
    difficulty: "困难",
    category: "iOS开发",
    sampleAnswer:
      "AVFoundation 提供播放、录制、剪辑和合成能力。复杂处理如滤镜、特效可用 Metal 或 Core Image 做 GPU 加速。直播场景常用 VideoToolbox 硬编解码。要注意内存、线程和音视频同步问题。",
  },
  {
    id: "ios-19",
    title: "iOS 安全",
    content:
      "iOS 应用开发中需要注意哪些安全问题？",
    tags: ["安全", "iOS", "Keychain"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "敏感数据使用 Keychain 存储而非 UserDefaults；网络通信使用 HTTPS 和证书绑定；避免在代码中硬编码密钥；使用代码混淆和反调试增加逆向难度。关键业务逻辑尽量放在服务端，客户端负责输入校验和展示。",
  },
  {
    id: "ios-20",
    title: "职业规划",
    content:
      "你未来三到五年的 iOS 开发职业规划是什么？",
    tags: ["职业规划", "iOS", "成长"],
    difficulty: "简单",
    category: "iOS开发",
    sampleAnswer:
      "短期内深入 SwiftUI、Combine 和性能优化，能独立负责复杂模块；中期掌握组件化和跨端能力，主导 App 架构演进；长期希望在 iOS 性能、音视频或 Swift 语言生态方向形成专长，带动团队成长。",
  },
  {
    id: "ios-21",
    title: "团队协作",
    content:
      "作为 iOS 开发，你如何处理与 Android 端的方案差异？",
    tags: ["协作", "跨端", "沟通"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "我会与 Android 同事对齐接口协议、数据结构和交互流程，优先保证用户体验一致。对于平台特性差异，记录到开发文档中，通过技术评审统一方案。两端共享设计稿和接口文档，定期同步进度。",
  },
  {
    id: "ios-22",
    title: "项目经验",
    content:
      "介绍一个你最有成就感的 iOS 项目。",
    tags: ["项目经验", "iOS", "成果"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "我主导过一款社交 App 的消息模块重构，采用 MVVM + RxSwift 架构，消息列表使用差异更新减少刷新抖动。优化后消息列表滑动帧率提升，内存占用下降 20%，用户反馈卡顿明显减少。",
  },
  {
    id: "ios-23",
    title: "跨平台开发",
    content:
      "你如何看待 Flutter 和 React Native 在 iOS 项目中的应用？",
    tags: ["跨平台", "Flutter", "React Native"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "跨平台方案适合统一 UI、快速迭代的业务模块，能减少双端重复开发。但对性能、平台原生能力要求高或需要复杂动画的场景，原生更可靠。可以根据模块特点选择混合方案，并保持原生兜底能力。",
  },
  {
    id: "ios-24",
    title: "新技术学习",
    content:
      "iOS 生态不断更新，你如何保持学习？",
    tags: ["学习", "iOS", "成长"],
    difficulty: "简单",
    category: "iOS开发",
    sampleAnswer:
      "我通过 WWDC 视频、官方文档、优秀开源项目和社区博客学习。每年关注新 API 和最佳实践，挑选与项目相关的新技术在 side project 中验证。也会与同事组织技术分享，加深理解。",
  },
  {
    id: "ios-25",
    title: "设计模式应用",
    content:
      "你在 iOS 项目中常用哪些设计模式？举一个例子。",
    tags: ["设计模式", "iOS", "架构"],
    difficulty: "中等",
    category: "iOS开发",
    sampleAnswer:
      "常用单例管理全局配置，委托模式处理回调，观察者模式用 NotificationCenter 或 Combine，工厂模式创建不同类型的 Cell。我曾用工厂模式封装多种消息类型的 Cell 创建逻辑，减少 ViewController 中的分支判断。",
  },
  // 数据工程师
  {
    id: "de-1",
    title: "ETL流程设计",
    content: "请设计一个从业务数据库到数据仓库的ETL流程，并说明关键环节。",
    tags: ["ETL", "数据仓库", "调度"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "流程包括数据抽取、清洗、转换和加载。抽取阶段通过CDC或定时拉取业务库数据；清洗阶段处理空值、重复和格式异常；转换阶段按星型模型构建事实表和维度表；加载阶段写入ODS、DWD、DWS和ADS。使用Airflow调度并监控任务状态。",
  },
  {
    id: "de-2",
    title: "数据倾斜",
    content: "Spark或Hive作业出现数据倾斜，如何诊断与优化？",
    tags: ["Spark", "数据倾斜", "性能优化"],
    difficulty: "困难",
    category: "数据工程师",
    sampleAnswer:
      "通过Spark UI查看任务执行时间分布，定位某几个分区耗时明显偏长。常见优化包括给热点key加盐后聚合再减盐、扩大shuffle分区数、使用map join替代reduce join，或在业务侧预处理分散热点数据。同时调整广播变量和AQE参数。",
  },
  {
    id: "de-3",
    title: "数据建模",
    content: "请说明维度建模中事实表与维度表的设计要点及区别。",
    tags: ["数据建模", "维度建模", "数仓"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "事实表存储业务过程的可度量数据，如订单金额、数量，通常包含外键和度量值。维度表描述业务上下文，如用户、商品、时间，用于过滤和分组。设计时遵循粒度一致、避免冗余、缓慢变化维处理等原则，以提升查询性能和易用性。",
  },
  {
    id: "de-4",
    title: "数据质量",
    content: "如何保障数据仓库的数据质量？",
    tags: ["数据质量", "校验", "监控"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "从完整性、准确性、一致性、及时性和唯一性五个维度制定规则。通过字段约束、主键校验、波动监控、血缘分析和跨源比对发现问题。建立质量评分看板，异常自动告警并触发重跑或人工介入，形成闭环治理。",
  },
  {
    id: "de-5",
    title: "实时计算",
    content: "实时数据处理和离线处理在架构设计上有哪些主要差异？",
    tags: ["实时计算", "Flink", "架构"],
    difficulty: "简单",
    category: "数据工程师",
    sampleAnswer:
      "离线处理强调高吞吐和批量计算，通常使用Hive或Spark批处理，延迟分钟到小时级。实时处理强调低延迟和流式计算，使用Flink或Kafka Streams进行事件驱动处理。实时架构需关注 exactly-once、状态管理、窗口计算和背压控制。",
  },
  {
    id: "de-6",
    title: "数据采集方案",
    content:
      "业务数据到数据仓库有哪些采集方式？各有什么优劣？",
    tags: ["数据采集", "CDC", "ETL"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "常见方式包括定时批量抽取、基于 CDC 的实时同步、消息队列事件采集和 API 拉取。批量抽取实现简单但延迟高；CDC 实时性好但对源库有压力；MQ 适合事件驱动架构；API 适合外部系统。选择需权衡实时性、稳定性和成本。",
  },
  {
    id: "de-7",
    title: "数据湖与数据仓库",
    content:
      "数据湖和数据仓库有什么区别？在什么场景下需要数据湖？",
    tags: ["数据湖", "数据仓库", "架构"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "数据仓库存储结构化数据，Schema 预定义，适合 BI 和报表。数据湖可存结构化、半结构化和非结构化原始数据，Schema-on-read，适合数据科学、机器学习和探索性分析。当企业需要存储海量原始数据并支持多元分析时，引入数据湖。",
  },
  {
    id: "de-8",
    title: "Hive 优化",
    content:
      "Hive 查询慢时，你会从哪些方面优化？",
    tags: ["Hive", "SQL优化", "大数据"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "优化方向包括合理分区与分桶、避免全表扫描、使用 ORC/Parquet 格式和压缩、开启 map join 和 SMB join、调整并行度、减少数据倾斜、使用 Tez 或 Spark 引擎替代 MapReduce。结合 EXPLAIN 查看执行计划定位问题。",
  },
  {
    id: "de-9",
    title: "Spark 核心原理",
    content:
      "请简述 Spark 的 RDD、DAG 和 Shuffle 机制。",
    tags: ["Spark", "RDD", "Shuffle"],
    difficulty: "困难",
    category: "数据工程师",
    sampleAnswer:
      "RDD 是弹性分布式数据集，支持懒加载和容错。Spark 根据 RDD 依赖构建 DAG，划分 Stage，窄依赖内流水线执行，宽依赖产生 Shuffle。Shuffle 会将数据按 key 重新分区并落盘，是性能瓶颈所在，应尽量减少。",
  },
  {
    id: "de-10",
    title: "Kafka 基础",
    content:
      "Kafka 的核心概念有哪些？如何保证消息不丢失？",
    tags: ["Kafka", "消息队列", "可靠性"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "核心概念包括 Producer、Consumer、Broker、Topic、Partition、Offset 和 Replication。保证不丢失需配置 Producer acks=all、重试和幂等，Broker 设置合理副本数和 min.insync.replicas，Consumer 手动提交 offset 并处理完消息再提交。",
  },
  {
    id: "de-11",
    title: "任务调度系统",
    content:
      "数据仓库中常用的调度系统有哪些？设计调度时需要考虑什么？",
    tags: ["调度", "Airflow", "DolphinScheduler"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "常用 Airflow、DolphinScheduler、Azkaban 和自研调度。设计时需考虑任务依赖、失败重试、告警通知、并发控制、资源隔离、幂等性和补数机制。复杂 DAG 应模块化，便于维护和故障排查。",
  },
  {
    id: "de-12",
    title: "元数据管理",
    content:
      "数据仓库的元数据管理包括哪些内容？有什么价值？",
    tags: ["元数据", "数据治理", "血缘"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "元数据包括技术元数据（表结构、字段类型、存储位置）、业务元数据（指标口径、责任人）和操作元数据（任务运行状态、更新时间）。管理元数据可实现数据发现、血缘追踪、影响分析和质量监控，提升数据可信度。",
  },
  {
    id: "de-13",
    title: "数据血缘",
    content:
      "数据血缘在数据治理中有什么作用？如何实现？",
    tags: ["数据血缘", "数据治理", "影响分析"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "数据血缘展示数据从源到目标的全链路关系，帮助定位问题来源、评估变更影响和满足合规审计。实现方式包括解析 SQL 语句、读取 ETL 配置、Hook 采集和元数据平台维护。可视化后便于业务和技术人员理解数据依赖。",
  },
  {
    id: "de-14",
    title: "主数据管理",
    content:
      "什么是主数据管理？在企业中如何落地？",
    tags: ["主数据", "数据治理", "MDM"],
    difficulty: "困难",
    category: "数据工程师",
    sampleAnswer:
      "主数据是企业核心业务实体数据，如客户、商品、组织。主数据管理通过统一标准、清洗合并、建立黄金记录和分发机制，保证各系统数据一致。落地需业务主导，建立主数据管理组织和流程，配套 MDM 平台。",
  },
  {
    id: "de-15",
    title: "实时数仓",
    content:
      "实时数仓和离线数仓在架构上有哪些差异？",
    tags: ["实时数仓", "Flink", "Lambda"],
    difficulty: "困难",
    category: "数据工程师",
    sampleAnswer:
      "离线数仓使用批处理，吞吐高但延迟大。实时数仓使用 Flink 等流处理引擎，基于 Kafka 和实时 OLAP 构建，延迟低。Lambda 架构同时维护批流两套；Kappa 架构统一用流处理。实时数仓更强调 exactly-once、状态管理和窗口计算。",
  },
  {
    id: "de-16",
    title: "数据服务化",
    content:
      "如何让数据仓库的数据更方便地被业务系统使用？",
    tags: ["数据服务", "API", "数据产品"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "可通过数据服务层将数据封装为 API，提供标签查询、指标查询和人群包服务。使用统一网关管理鉴权、限流和缓存。业务系统无需直接访问数仓，降低耦合。同时提供 BI 工具和即席查询能力满足不同需求。",
  },
  {
    id: "de-17",
    title: "数据安全",
    content:
      "数据工程师如何保障数据在采集、存储和使用过程中的安全？",
    tags: ["数据安全", "脱敏", "权限"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "传输和存储使用加密，敏感字段脱敏或分级管控，建立最小权限访问控制，审计关键操作日志。对 PII 数据做匿名化处理，遵守数据最小化原则。定期进行安全评估和合规检查，防止数据泄露。",
  },
  {
    id: "de-18",
    title: "数据归档",
    content:
      "如何对历史数据进行归档和生命周期管理？",
    tags: ["数据归档", "生命周期", "成本"],
    difficulty: "简单",
    category: "数据工程师",
    sampleAnswer:
      "根据业务访问频率将数据分为热、温、冷三级。热数据存在高性能存储，温数据降频到低-cost 存储，冷数据归档到对象存储或磁带。制定保留策略和自动清理规则，平衡查询需求和存储成本。",
  },
  {
    id: "de-19",
    title: "Spark 性能调优",
    content:
      "Spark 作业运行慢，你会从哪些方面调优？",
    tags: ["Spark", "性能调优", "大数据"],
    difficulty: "困难",
    category: "数据工程师",
    sampleAnswer:
      "调优包括避免小文件、合理设置分区数、使用广播变量、优化 Shuffle、序列化方式改用 Kryo、缓存重复使用的 RDD/DataFrame、调整内存和执行器资源。通过 Spark UI 查看任务耗时和 GC 情况定位瓶颈。",
  },
  {
    id: "de-20",
    title: "职业规划",
    content:
      "你未来三到五年的数据工程职业规划是什么？",
    tags: ["职业规划", "数据工程", "成长"],
    difficulty: "简单",
    category: "数据工程师",
    sampleAnswer:
      "短期内精通 ETL、数仓建模和调度，能独立搭建数据链路；中期掌握实时计算、数据治理和数据服务化，主导数据中台建设；长期希望成为数据架构师，为企业提供高可用、可扩展的数据基础设施。",
  },
  {
    id: "de-21",
    title: "与分析师协作",
    content:
      "数据工程师如何与数据分析师高效协作？",
    tags: ["协作", "数据分析师", "需求"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "我会参与需求评审，明确指标口径、数据粒度和更新频率。提供清晰的数据字典和样例数据，及时同步口径变更。对复杂需求先输出技术方案，避免反复返工。共同维护指标体系和数据质量。",
  },
  {
    id: "de-22",
    title: "数据工程项目经验",
    content:
      "介绍一个你主导的数据工程建设项目。",
    tags: ["项目经验", "数据工程", "成果"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "我曾从 0 到 1 搭建实时用户行为数仓，使用 Flink 消费 Kafka，清洗后写入 ClickHouse，支撑实时看板和漏斗分析。项目实现秒级延迟，支撑运营大促期间的实时决策，日均处理数十亿条日志。",
  },
  {
    id: "de-23",
    title: "数据治理实践",
    content:
      "你在数据治理方面有哪些实践经验？",
    tags: ["数据治理", "质量", "规范"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "我参与过数据标准制定、元数据平台建设和数据质量监控。通过字段命名规范、主键校验、波动监控和跨表一致性检查发现问题，建立告警和修复流程。数据治理是长期工程，需要技术和业务共同推动。",
  },
  {
    id: "de-24",
    title: "新技术关注",
    content:
      "你关注了哪些数据工程领域的新技术？",
    tags: ["新技术", "数据工程", "湖仓一体"],
    difficulty: "简单",
    category: "数据工程师",
    sampleAnswer:
      "我关注湖仓一体（Lakehouse）、实时数仓、DataOps 和 AI 驱动的数据治理。Lakehouse 结合了数据湖的灵活性和数据仓库的性能，Apache Iceberg、Hudi、Delta Lake 是代表技术。我会评估稳定性后小范围试点。",
  },
  {
    id: "de-25",
    title: "团队协作",
    content:
      "数据工程团队如何与业务部门建立信任？",
    tags: ["协作", "业务", "信任"],
    difficulty: "中等",
    category: "数据工程师",
    sampleAnswer:
      "关键是保证数据准确、及时和易用。主动了解业务痛点，用数据解决实际问题。建立 SLA 和反馈渠道，对数据问题快速响应。定期分享数据资产和能力，让业务感受到数据团队的价值。",
  },
  // AI工程师
  {
    id: "ai-1",
    title: "模型选型",
    content: "面对一个文本分类任务，如何选择合适的模型与评估指标？",
    tags: ["模型选型", "NLP", "评估指标"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "先分析数据规模、类别数量和标注质量。小样本可用BERT等预训练模型微调，大规模数据可尝试大模型或轻量模型蒸馏。评估指标除准确率外，还需关注F1、AUC和混淆矩阵，尤其是类别不平衡时以宏平均F1为主。",
  },
  {
    id: "ai-2",
    title: "大模型微调",
    content: "对大语言模型进行领域微调时，你有哪些经验和注意事项？",
    tags: ["LLM", "微调", "领域适配"],
    difficulty: "困难",
    category: "AI工程师",
    sampleAnswer:
      "领域微调需准备高质量指令数据，注意数据去重、隐私和分布一致性。可采用LoRA或QLoRA降低显存占用，设置合适的学习率和warmup。微调后需与原模型做对比评测，关注灾难性遗忘、幻觉和安全对齐，必要时结合RAG增强。",
  },
  {
    id: "ai-3",
    title: "模型部署",
    content: "如何将训练好的模型部署为低延迟、高可用的在线服务？",
    tags: ["模型部署", "推理优化", "服务化"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "可将模型导出为ONNX或TensorRT加速，使用Triton、TorchServe或自研服务封装RESTful或gRPC接口。采用负载均衡、模型缓存、动态批处理和GPU池化提升吞吐，同时配置限流、熔断和监控，确保服务稳定。",
  },
  {
    id: "ai-4",
    title: "数据标注",
    content: "AI项目中数据标注质量直接影响模型效果，你如何进行标注管理？",
    tags: ["数据标注", "数据治理", "质量"],
    difficulty: "简单",
    category: "AI工程师",
    sampleAnswer:
      "我会制定标注规范和示例，对标注员进行培训和试标。通过多人交叉标注和一致性校验发现歧义，建立质检和返工流程。使用标注平台追踪进度和质量，对难例进行专家复核，持续迭代规范以提升数据价值。",
  },
  {
    id: "ai-5",
    title: "幻觉问题",
    content: "如何缓解大语言模型在问答中的幻觉问题？",
    tags: ["大模型", "幻觉", "RAG"],
    difficulty: "困难",
    category: "AI工程师",
    sampleAnswer:
      "可通过RAG引入外部知识库约束生成内容，使用prompt要求模型先给出依据再回答。微调时加入拒绝回答训练，提升不确定性表达能力。生成后做事实性校验，结合置信度阈值和用户反馈持续优化检索与生成策略。",
  },
  {
    id: "ai-6",
    title: "Transformer 架构",
    content:
      "请简述 Transformer 的 Encoder-Decoder 结构和自注意力机制。",
    tags: ["Transformer", "注意力机制", "NLP"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "Transformer 完全基于注意力机制，Encoder 将输入序列编码为上下文表示，Decoder 自回归生成输出。自注意力通过 Q、K、V 计算token 间相关性，支持并行计算和长距离依赖。多头注意力能捕捉不同子空间特征。",
  },
  {
    id: "ai-7",
    title: "注意力机制价值",
    content:
      "注意力机制相比 RNN/LSTM 有哪些优势？",
    tags: ["注意力", "RNN", "并行"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "注意力机制能直接建模序列中任意位置的关系，解决长距离依赖问题，且可并行计算，训练速度快。相比 RNN 逐步传递隐状态，注意力更易捕捉全局信息，也更具可解释性，可通过权重热力图观察关注区域。",
  },
  {
    id: "ai-8",
    title: "预训练模型",
    content:
      "BERT 和 GPT 在预训练目标上有何不同？各自适合什么任务？",
    tags: ["BERT", "GPT", "预训练"],
    difficulty: "困难",
    category: "AI工程师",
    sampleAnswer:
      "BERT 使用 MLM 和 NSP，双向编码，适合分类、抽取和理解任务。GPT 使用自回归语言建模，单向生成，适合文本生成、对话和续写。当前大模型多沿 GPT 路线，通过指令微调和 RLHF 增强通用能力。",
  },
  {
    id: "ai-9",
    title: "强化学习应用",
    content:
      "强化学习与大模型结合有哪些应用方向？",
    tags: ["强化学习", "RLHF", "大模型"],
    difficulty: "困难",
    category: "AI工程师",
    sampleAnswer:
      "RLHF 通过人类反馈训练大模型对齐人类偏好，是 ChatGPT 的核心技术之一。强化学习还用于推理优化、智能体决策、推荐系统和机器人控制。关键是设计合理的奖励函数和训练稳定性机制。",
  },
  {
    id: "ai-10",
    title: "多模态大模型",
    content:
      "多模态大模型如何实现图文理解？面临哪些挑战？",
    tags: ["多模态", "大模型", "图文"],
    difficulty: "困难",
    category: "AI工程师",
    sampleAnswer:
      "多模态模型通过视觉编码器将图像转为与文本对齐的 token，再输入大语言模型统一处理。CLIP、GPT-4V 是代表。挑战包括模态对齐、幻觉控制、训练数据稀缺、计算成本高和细粒度理解能力不足。",
  },
  {
    id: "ai-11",
    title: "模型评估方法",
    content:
      "如何科学评估生成式大模型的输出质量？",
    tags: ["模型评估", "生成模型", "指标"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "生成模型可用 BLEU、ROUGE、BERTScore 等自动指标，但这些指标有局限。更可靠的是人工评估，包括相关性、流畅度、事实性、安全性和有用性。实际项目中常结合自动指标、人工打分和用户反馈综合评估。",
  },
  {
    id: "ai-12",
    title: "向量数据库",
    content:
      "RAG 中向量数据库起什么作用？如何选择？",
    tags: ["向量数据库", "RAG", "检索"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "向量数据库存储文档嵌入向量，支持语义相似度检索。RAG 通过检索相关文档增强大模型回答，减少幻觉。选择时考虑召回精度、延迟、规模、混合搜索能力和运维成本，常见有 Milvus、Pinecone、Weaviate。",
  },
  {
    id: "ai-13",
    title: "AI Agent",
    content:
      "什么是 AI Agent？它和单纯的大模型调用有什么区别？",
    tags: ["Agent", "大模型", "工具调用"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "AI Agent 是能感知环境、规划任务并使用工具自主完成目标的大模型应用。它通过 ReAct、CoT 等框架进行推理和行动循环，可调用搜索、代码执行、数据库等工具。相比单次调用，Agent 能解决更复杂、多步骤的问题。",
  },
  {
    id: "ai-14",
    title: "Prompt 工程",
    content:
      "如何通过 Prompt 工程提升大模型输出质量？",
    tags: ["Prompt", "大模型", "工程"],
    difficulty: "简单",
    category: "AI工程师",
    sampleAnswer:
      "可通过明确角色、任务、输出格式和示例，使用 few-shot 提示、Chain-of-Thought 分步推理、限制回答长度和加入约束条件。对复杂任务可拆分为多轮调用，并通过 bad case 迭代优化 prompt 模板。",
  },
  {
    id: "ai-15",
    title: "模型量化",
    content:
      "模型量化有哪些常见方法？量化后如何保证精度？",
    tags: ["量化", "推理优化", "模型压缩"],
    difficulty: "困难",
    category: "AI工程师",
    sampleAnswer:
      "常见量化方法有 INT8、INT4、GPTQ、AWQ 等，通过降低权重精度减少显存和计算。保证精度可采用校准数据集、量化感知训练、混合精度保留敏感层。量化后需在真实数据集上重新评估指标。",
  },
  {
    id: "ai-16",
    title: "数据增强",
    content:
      "在数据不足时，你会采用哪些数据增强策略？",
    tags: ["数据增强", "小样本", "AI"],
    difficulty: "简单",
    category: "AI工程师",
    sampleAnswer:
      "文本领域可使用同义词替换、回译、随机插入删除和 EDA 技术；图像领域可旋转、裁剪、翻转、颜色抖动。大模型时代还可用生成式模型合成数据。增强后需验证标签正确性，避免引入噪声。",
  },
  {
    id: "ai-17",
    title: "迁移学习",
    content:
      "迁移学习在 AI 项目中有哪些典型应用？",
    tags: ["迁移学习", "预训练", "微调"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "迁移学习利用在大规模数据上预训练的模型，在目标任务上微调，节省数据和计算。典型应用包括 BERT 微调文本分类、ImageNet 预训练模型做图像识别、Stable Diffusion 做风格迁移。微调时可冻结底层，只训练顶层或 LoRA 适配器。",
  },
  {
    id: "ai-18",
    title: "对抗攻击与防御",
    content:
      "AI 模型面临哪些安全威胁？如何防御？",
    tags: ["对抗攻击", "安全", "AI"],
    difficulty: "困难",
    category: "AI工程师",
    sampleAnswer:
      "威胁包括对抗样本、模型窃取、数据投毒、提示注入和隐私泄露。防御手段有对抗训练、输入过滤、模型蒸馏保护、差分隐私、输出安全护栏和人类反馈审核。安全应是 AI 应用设计的首要考虑。",
  },
  {
    id: "ai-19",
    title: "AI 产品化",
    content:
      "将 AI 模型落地为产品时，需要关注哪些问题？",
    tags: ["产品化", "模型部署", "AI"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "产品化需关注延迟、吞吐、成本、稳定性、可扩展性和可解释性。要设计合理的 Serving 架构、缓存和降级策略。同时考虑用户体验、错误处理、反馈闭环和合规要求，持续监控线上效果并迭代。",
  },
  {
    id: "ai-20",
    title: "职业规划",
    content:
      "你未来三到五年的 AI 工程师职业规划是什么？",
    tags: ["职业规划", "AI", "成长"],
    difficulty: "简单",
    category: "AI工程师",
    sampleAnswer:
      "短期内深入大模型应用开发和微调，能独立完成 RAG、Agent 等项目；中期提升模型训练和系统优化能力，主导 AI 中台建设；长期希望成为 AI 架构专家，推动 AI 在业务中的规模化落地。",
  },
  {
    id: "ai-21",
    title: "技术研究习惯",
    content:
      "AI 领域论文和模型更新很快，你如何保持学习？",
    tags: ["学习", "论文", "AI"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "我通过 arXiv、顶级会议论文和开源项目跟踪前沿，重点阅读与业务相关的工作。对关键论文会复现核心实验，记录踩坑经验。同时参与技术社区交流，把学到的方法应用到实际项目中验证效果。",
  },
  {
    id: "ai-22",
    title: "AI 项目经验",
    content:
      "介绍一个你最有成就感的 AI 项目。",
    tags: ["项目经验", "AI", "成果"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "我搭建过企业知识库问答系统，基于 Embedding + 向量检索 + 大模型生成。解决了传统搜索语义理解差的问题，回答准确率达到 85%，平均响应时间 1.2 秒。通过引用来源缓解了幻觉问题，并支持持续反馈优化。",
  },
  {
    id: "ai-23",
    title: "论文复现",
    content:
      "复现一篇论文时，你会注意哪些问题？",
    tags: ["论文复现", "实验", "AI"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "我会先理解论文动机、方法和评估指标，检查开源代码和数据集是否可得。复现过程中严格控制超参数、随机种子和数据预处理，记录环境与版本。若结果不一致，排查实现细节、数据差异和训练技巧，必要时与作者沟通。",
  },
  {
    id: "ai-24",
    title: "算力优化",
    content:
      "训练或推理大模型时，如何高效利用 GPU 算力？",
    tags: ["GPU", "算力优化", "训练"],
    difficulty: "困难",
    category: "AI工程师",
    sampleAnswer:
      "训练时可使用混合精度、梯度累积、数据并行、模型并行和 ZeRO 优化显存。推理时用动态批处理、KV Cache、量化、模型蒸馏和张量并行。监控 GPU 利用率，避免数据加载成为瓶颈，合理配置 batch size 和 worker 数。",
  },
  {
    id: "ai-25",
    title: "AI 与业务结合",
    content:
      "AI 工程师如何找到技术与业务的最佳结合点？",
    tags: ["业务", "AI", "价值"],
    difficulty: "中等",
    category: "AI工程师",
    sampleAnswer:
      "要深入业务场景，识别高价值、数据可得、效果可度量的痛点。先用 MVP 验证可行性，关注投入产出比。避免为了技术而技术，优先解决重复劳动、决策支持和体验提升类问题，持续用业务指标衡量 AI 价值。",
  },
  // 信息安全
  {
    id: "sec-1",
    title: "OWASP TOP10",
    content: "请列举OWASP TOP 10中常见的Web安全风险，并说明防护措施。",
    tags: ["OWASP", "Web安全", "漏洞防护"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "常见风险包括注入、失效身份验证、敏感数据泄露、XML外部实体、访问控制失效、安全配置错误、XSS、不安全的反序列化、使用含已知漏洞组件和日志监控不足。防护需结合安全编码、WAF、加密、最小权限、补丁管理和SDL流程。",
  },
  {
    id: "sec-2",
    title: "渗透测试",
    content: "描述一次授权渗透测试的完整流程。",
    tags: ["渗透测试", "漏洞挖掘", "合规"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "流程包括信息收集、资产梳理、威胁建模、漏洞扫描与手工验证、漏洞利用与影响评估、编写报告与修复建议、复测验证。全程需获得书面授权，遵守法律和道德规范，避免影响业务正常运行。",
  },
  {
    id: "sec-3",
    title: "等保合规",
    content: "企业在等保2.0建设中需要关注哪些核心点？",
    tags: ["等保", "合规", "安全体系"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "等保2.0关注安全物理环境、通信网络、区域边界、计算环境和管理制度等方面。需完成定级、备案、建设整改、等级测评和监督检查。核心措施包括访问控制、日志审计、数据备份、入侵防范、身份鉴别和供应链安全。",
  },
  {
    id: "sec-4",
    title: "应急响应",
    content: "发现服务器疑似被入侵后，你的应急处置流程是什么？",
    tags: ["应急响应", "取证", "溯源"],
    difficulty: "困难",
    category: "信息安全",
    sampleAnswer:
      "首先隔离受控主机，保留内存和磁盘镜像作为证据。然后分析日志、流量和进程定位入侵路径和后门，清除恶意程序并修复漏洞。恢复后加强监控，提交事件报告，并开展复盘和攻防演练，防止再次发生。",
  },
  {
    id: "sec-5",
    title: "安全编码",
    content: "开发阶段如何预防SQL注入和XSS漏洞？",
    tags: ["安全编码", "SQL注入", "XSS"],
    difficulty: "简单",
    category: "信息安全",
    sampleAnswer:
      "SQL注入应使用参数化查询和ORM，避免拼接SQL。XSS需对用户输入进行过滤和转义，实施CSP策略，对输出使用安全的模板引擎。同时做好输入校验、最小权限和代码审计，从源头减少漏洞产生。",
  },
  {
    id: "sec-6",
    title: "密码学基础",
    content:
      "对称加密和非对称加密有什么区别？各自适用于什么场景？",
    tags: ["密码学", "对称加密", "非对称加密"],
    difficulty: "简单",
    category: "信息安全",
    sampleAnswer:
      "对称加密使用同一密钥加解密，速度快，适合大数据量加密，如 AES。非对称加密使用公钥和私钥，适合密钥交换、数字签名和身份认证，如 RSA、ECC。实际应用常结合使用，非对称加密传输对称密钥，对称加密保护数据。",
  },
  {
    id: "sec-7",
    title: "HTTPS 与 TLS",
    content:
      "HTTPS 握手过程是怎样的？如何保证通信安全？",
    tags: ["HTTPS", "TLS", "网络安全"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "HTTPS 在 TCP 之上进行 TLS 握手：客户端发送支持的加密套件，服务端返回证书和公钥，客户端验证证书后生成预主密钥，双方协商会话密钥。之后使用对称加密通信，MAC 保证完整性，证书链验证服务端身份。",
  },
  {
    id: "sec-8",
    title: "身份认证",
    content:
      "企业中常用的身份认证方式有哪些？如何保障安全？",
    tags: ["身份认证", "MFA", "SSO"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "常用方式包括账号密码、LDAP/AD、OAuth、SAML、SSO 和 MFA。安全上要求强密码策略、定期轮换、登录失败锁定、异常登录告警。敏感系统强制 MFA，结合零信任架构实现持续验证和最小权限。",
  },
  {
    id: "sec-9",
    title: "访问控制",
    content:
      "RBAC 和 ABAC 有什么区别？如何设计合理的权限模型？",
    tags: ["访问控制", "RBAC", "ABAC"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "RBAC 基于角色分配权限，适合组织架构清晰的场景，管理简单。ABAC 基于属性动态判断，更细粒度，适合复杂环境。设计时应遵循最小权限原则，职责分离，定期审计权限，离职和转岗及时回收。",
  },
  {
    id: "sec-10",
    title: "日志审计",
    content:
      "安全日志审计应覆盖哪些内容？",
    tags: ["日志审计", "SIEM", "合规"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "应覆盖登录注销、权限变更、关键操作、系统异常、网络访问和安全事件。日志需包含时间、用户、IP、操作对象和结果，并保证完整性和不可篡改。通过 SIEM 集中分析，设置告警规则，支持溯源和合规审计。",
  },
  {
    id: "sec-11",
    title: "漏洞扫描",
    content:
      "漏洞扫描与渗透测试有什么区别？",
    tags: ["漏洞扫描", "渗透测试", "安全评估"],
    difficulty: "简单",
    category: "信息安全",
    sampleAnswer:
      "漏洞扫描是自动化工具快速发现已知漏洞，效率高但可能存在误报。渗透测试是人工模拟攻击，验证漏洞可利用性和实际影响，更深入。两者结合：扫描发现面，渗透验证风险，形成完整安全评估。",
  },
  {
    id: "sec-12",
    title: "代码审计",
    content:
      "代码审计通常关注哪些高风险问题？",
    tags: ["代码审计", "安全编码", "漏洞"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "关注 SQL 注入、命令执行、反序列化、硬编码密钥、不安全的文件上传、越权访问、敏感信息泄露、不安全的随机数和不安全的第三方组件。结合 SAST 工具和人工审计，重点关注用户输入和数据流。",
  },
  {
    id: "sec-13",
    title: "移动安全",
    content:
      "移动应用面临哪些主要安全威胁？",
    tags: ["移动安全", "逆向", "加固"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "威胁包括逆向分析、二次打包、敏感数据本地泄露、不安全的网络通信、WebView 漏洞和权限滥用。防护手段有代码混淆、加固、证书绑定、数据加密、安全键盘和风控检测。",
  },
  {
    id: "sec-14",
    title: "云安全",
    content:
      "使用公有云服务时，安全责任如何划分？",
    tags: ["云安全", "责任共担", "合规"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "公有云遵循责任共担模型：云服务商负责基础设施安全，客户负责云上数据、访问控制、应用安全和配置合规。企业需正确配置存储权限、网络安全组、加密和审计，避免默认配置带来的风险。",
  },
  {
    id: "sec-15",
    title: "社会工程学防范",
    content:
      "如何防范钓鱼邮件和社会工程学攻击？",
    tags: ["社工", "钓鱼", "安全意识"],
    difficulty: "简单",
    category: "信息安全",
    sampleAnswer:
      "加强员工安全意识培训，识别可疑邮件、链接和附件。技术上部署邮件网关过滤钓鱼邮件，启用 SPF/DKIM/DMARC，限制敏感信息外发。建立举报渠道和模拟演练机制，定期复盘和改进。",
  },
  {
    id: "sec-16",
    title: "合规审计",
    content:
      "企业在合规审计前需要做哪些准备？",
    tags: ["合规", "审计", "等保"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "准备包括梳理资产和责任人、整理安全策略和流程、检查访问权限和日志留存、验证漏洞修复情况、准备制度和执行记录。提前自查发现问题并整改，配合审计提供真实完整的证据材料。",
  },
  {
    id: "sec-17",
    title: "威胁情报",
    content:
      "威胁情报在安全运营中有什么价值？",
    tags: ["威胁情报", "SOC", "安全运营"],
    difficulty: "困难",
    category: "信息安全",
    sampleAnswer:
      "威胁情报提供攻击者 TTP、IOC 和漏洞信息，帮助提前预警和快速响应。通过情报 feed 检测已知恶意 IP、域名和文件哈希，辅助事件研判和溯源。高质量情报需结合内部上下文分析，避免误报。",
  },
  {
    id: "sec-18",
    title: "零信任架构",
    content:
      "什么是零信任安全模型？如何实现？",
    tags: ["零信任", "架构", "安全"],
    difficulty: "困难",
    category: "信息安全",
    sampleAnswer:
      "零信任默认不信任任何内外部访问，要求持续验证身份、设备和上下文，最小权限访问。实现方式包括多因素认证、微分段、设备健康检查、行为分析和动态授权。网络边界模糊时代，零信任是重要安全理念。",
  },
  {
    id: "sec-19",
    title: "安全运营中心",
    content:
      "SOC 的主要职责和工作流程是什么？",
    tags: ["SOC", "安全运营", "响应"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "SOC 负责 7×24 监控安全事件、分析告警、事件响应、溯源取证和报告。流程包括收集日志、检测异常、事件分级、调查取证、遏制根除、恢复和复盘。通过标准化流程和自动化工具提升响应效率。",
  },
  {
    id: "sec-20",
    title: "职业规划",
    content:
      "你未来三到五年的信息安全职业规划是什么？",
    tags: ["职业规划", "信息安全", "成长"],
    difficulty: "简单",
    category: "信息安全",
    sampleAnswer:
      "短期内巩固渗透测试、代码审计和应急响应能力，取得相关认证；中期向安全架构和 SDL 方向发展，能主导企业安全体系建设；长期希望成为安全专家，用攻防能力保护企业核心资产。",
  },
  {
    id: "sec-21",
    title: "跨部门推动安全",
    content:
      "安全方案常影响开发效率，如何与研发团队达成共识？",
    tags: ["沟通", "安全", "协作"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "我会用真实风险和案例说明安全问题的后果，提供低成本、易集成的安全工具和实践，如安全扫描集成到 CI、提供安全编码指南。通过培训提升团队意识，让安全成为开发流程的一部分而非障碍。",
  },
  {
    id: "sec-22",
    title: "安全项目经验",
    content:
      "介绍一个你参与或主导的安全项目。",
    tags: ["项目经验", "安全", "成果"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "我曾主导企业 SDL 流程建设，将安全扫描、依赖检查和代码审计接入 CI/CD，建立漏洞分级和修复 SLA。实施后高危漏洞平均修复时间从 14 天缩短到 3 天，线上安全事件下降 40%。",
  },
  {
    id: "sec-23",
    title: "安全意识培训",
    content:
      "如何设计一次有效的安全意识培训？",
    tags: ["安全意识", "培训", "文化"],
    difficulty: "简单",
    category: "信息安全",
    sampleAnswer:
      "培训内容应贴近实际工作，包括钓鱼识别、密码管理、移动设备安全、敏感信息处理和事件上报。使用真实案例和模拟演练增强参与感。培训后通过测试和钓鱼演练评估效果，持续改进内容和形式。",
  },
  {
    id: "sec-24",
    title: "风险评估",
    content:
      "如何对企业信息系统进行风险评估？",
    tags: ["风险评估", "资产管理", "安全"],
    difficulty: "中等",
    category: "信息安全",
    sampleAnswer:
      "先梳理资产清单，识别威胁和脆弱性，评估发生概率和影响程度，计算风险等级。对高风险优先制定处置计划，包括规避、转移、减轻或接受。定期复评，形成风险管理闭环。",
  },
  {
    id: "sec-25",
    title: "红蓝对抗",
    content:
      "红蓝对抗对企业安全建设有什么价值？",
    tags: ["红蓝对抗", "攻防", "演练"],
    difficulty: "困难",
    category: "信息安全",
    sampleAnswer:
      "红蓝对抗模拟真实攻击，检验防御体系有效性和团队响应能力。红队发现防御盲点，蓝队锻炼监测和处置能力。对抗后复盘改进防护、检测和响应流程，提升整体安全韧性。",
  },
  // 云计算工程师
  {
    id: "cloud-1",
    title: "云原生架构",
    content: "请解释云原生的核心特征及典型技术栈。",
    tags: ["云原生", "微服务", "容器"],
    difficulty: "简单",
    category: "云计算工程师",
    sampleAnswer:
      "云原生特征包括容器化、微服务、DevOps和持续交付。典型技术栈有Docker、Kubernetes、Service Mesh、Prometheus、ELK和GitOps。它强调弹性伸缩、故障隔离和快速迭代，使应用能充分利用云的弹性与自动化能力。",
  },
  {
    id: "cloud-2",
    title: "K8s调度",
    content: "Kubernetes中Pod调度机制是怎样的？如何设置亲和性与反亲和性？",
    tags: ["Kubernetes", "调度", "亲和性"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "调度器根据资源请求、节点标签、亲和性、污点容忍和优先级为Pod选择节点。亲和性通过nodeAffinity或podAffinity将Pod部署到满足标签的节点，反亲和性则分散部署以提高可用性。复杂场景可结合拓扑域实现机房级容灾。",
  },
  {
    id: "cloud-3",
    title: "云上成本控制",
    content: "如何在保证性能的前提下降低云资源成本？",
    tags: ["成本优化", "云资源", "FinOps"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "可从资源选型、使用模式和治理三方面入手。使用Spot实例、预留实例和自动伸缩降低计算成本；通过对象存储分层、清理冗余镜像和快照降低存储费用；建立标签、配额和成本看板，推动业务团队形成成本意识。",
  },
  {
    id: "cloud-4",
    title: "混合云",
    content: "设计混合云架构时需要重点考虑哪些网络与安全因素？",
    tags: ["混合云", "网络", "安全"],
    difficulty: "困难",
    category: "云计算工程师",
    sampleAnswer:
      "需打通本地数据中心与公有云的专线或VPN连接，统一身份认证、DNS和安全策略。考虑数据同步、容灾切换、网络延迟和带宽成本。安全方面需加密传输、细粒度访问控制、日志审计和一致的安全基线，避免形成防护盲区。",
  },
  {
    id: "cloud-5",
    title: "容器安全",
    content: "容器化环境中有哪些常见安全风险及防护手段？",
    tags: ["容器安全", "镜像安全", "运行时"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "风险包括镜像漏洞、权限过大、机密泄露和运行时逃逸。防护手段有使用可信基础镜像、镜像扫描、最小化镜像体积、非root运行、只读文件系统、网络隔离、 Secrets管理和运行时安全检测工具。",
  },
  {
    id: "cloud-6",
    title: "云计算服务模式",
    content:
      "IaaS、PaaS、SaaS 有什么区别？各举一个例子。",
    tags: ["IaaS", "PaaS", "SaaS"],
    difficulty: "简单",
    category: "云计算工程师",
    sampleAnswer:
      "IaaS 提供基础设施如服务器、存储和网络，例如 AWS EC2。PaaS 提供开发运行平台，用户只需关注应用，例如 Heroku、阿里云 EDAS。SaaS 直接提供应用软件，例如钉钉、Salesforce。三者抽象层次递增，用户管理责任递减。",
  },
  {
    id: "cloud-7",
    title: "虚拟化技术",
    content:
      "虚拟化与容器化有什么区别？容器相比虚拟机有什么优势？",
    tags: ["虚拟化", "容器", "Docker"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "虚拟化通过 Hypervisor 在硬件上运行多个完整操作系统，隔离强但启动慢、资源占用大。容器共享宿主机内核，启动快、镜像小、密度高。容器适合微服务快速扩缩容，虚拟机适合强隔离和多操作系统场景。",
  },
  {
    id: "cloud-8",
    title: "对象存储",
    content:
      "对象存储与块存储、文件存储有什么区别？适用场景是什么？",
    tags: ["对象存储", "OSS", "存储"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "对象存储以对象为单位，适合海量非结构化数据如图片、视频、备份，支持 HTTP 访问。块存储如云盘，适合数据库等需要裸设备的场景。文件存储提供 POSIX 接口，适合共享文件系统。对象存储成本低、扩展性强。",
  },
  {
    id: "cloud-9",
    title: "VPC 网络设计",
    content:
      "如何在云上设计一个安全、可扩展的 VPC 网络？",
    tags: ["VPC", "网络", "安全"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "按业务和安全域划分子网，如公网层、应用层、数据层。配置路由表、NAT 网关、公网 IP 和私有连接。使用安全组和网络 ACL 分层控制访问，敏感资源放在私有子网。规划 IP 地址时要预留扩展空间。",
  },
  {
    id: "cloud-10",
    title: "负载均衡 SLB",
    content:
      "云上负载均衡有哪些类型？如何选择？",
    tags: ["负载均衡", "SLB", "高可用"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "通常分为四层负载均衡（TCP/UDP）和七层负载均衡（HTTP/HTTPS）。四层性能高、延迟低；七层支持 SSL 卸载、URL 路由和 WAF。按业务协议和是否需要应用层处理选择，对外服务常用七层，内部 RPC 可用四层。",
  },
  {
    id: "cloud-11",
    title: "自动伸缩",
    content:
      "如何配置云上自动伸缩策略以应对流量波动？",
    tags: ["自动伸缩", "弹性", "成本"],
    difficulty: "简单",
    category: "云计算工程师",
    sampleAnswer:
      "根据 CPU、内存、QPS 或自定义指标设置伸缩规则，配置最小、最大和期望实例数。结合定时策略应对可预测流量，如大促。设置冷却时间避免频繁扩缩容，配合负载均衡自动加入和移除实例。",
  },
  {
    id: "cloud-12",
    title: "云数据库 RDS",
    content:
      "使用云 RDS 时需要关注哪些运维要点？",
    tags: ["RDS", "数据库", "云运维"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "关注实例规格、存储类型、主从架构、自动备份、参数组、监控告警、慢查询日志、安全组和白名单。利用云厂商只读实例、自动故障切换和性能洞察能力，减少自建数据库的运维负担。",
  },
  {
    id: "cloud-13",
    title: "云缓存服务",
    content:
      "云厂商提供的 Redis/Memcached 服务与自建有什么区别？",
    tags: ["云缓存", "Redis", "托管服务"],
    difficulty: "简单",
    category: "云计算工程师",
    sampleAnswer:
      "云服务提供高可用、自动备份、监控告警、网络隔离和弹性扩容，用户无需关心底层运维。自建更灵活但需要自己处理部署、容灾、补丁和性能调优。中小企业优先使用托管服务降低运维成本。",
  },
  {
    id: "cloud-14",
    title: "云消息服务",
    content:
      "云上消息队列服务如何简化架构设计？",
    tags: ["消息服务", "云厂商", "解耦"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "云消息服务提供托管的 Kafka、RabbitMQ 或自研消息产品，省去集群部署和运维。支持高可用、自动扩缩容、死信队列和消息轨迹。架构上用于服务解耦、异步处理和削峰填谷，提升系统弹性。",
  },
  {
    id: "cloud-15",
    title: "云原生 CI/CD",
    content:
      "如何在云原生环境中实现持续交付？",
    tags: ["CI/CD", "云原生", "DevOps"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "代码提交触发镜像构建，推送到镜像仓库后通过 ArgoCD/Flux 或云厂商 DevOps 平台自动部署到 Kubernetes。采用 GitOps 管理声明式配置，结合灰度发布、自动回滚和流水线质量门禁，实现安全快速交付。",
  },
  {
    id: "cloud-16",
    title: "多云管理挑战",
    content:
      "多云环境下如何统一管理资源、监控和成本？",
    tags: ["多云", "云管", "FinOps"],
    difficulty: "困难",
    category: "云计算工程师",
    sampleAnswer:
      "使用 Terraform/Pulumi 等 IaC 抽象不同云厂商资源；通过 Prometheus 和统一日志平台聚合监控；建立成本分摊和预算告警机制。关键应用设计为云无关架构，避免过度依赖单一厂商专有服务。",
  },
  {
    id: "cloud-17",
    title: "Serverless",
    content:
      "Serverless 架构适合哪些场景？有哪些限制？",
    tags: ["Serverless", "函数计算", "架构"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "适合事件驱动、流量波动大、短生命周期任务，如 Webhook、图片处理、定时任务和 IoT 数据处理。限制包括冷启动延迟、执行时长限制、状态管理复杂和供应商锁定。长期使用需关注成本和可观测性。",
  },
  {
    id: "cloud-18",
    title: "云上备份容灾",
    content:
      "如何在云上实现跨地域容灾？",
    tags: ["容灾", "备份", "跨地域"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "数据层使用跨地域复制和定期快照；应用层多可用区或多地域部署，配合全局负载均衡；制定 RTO/RPO 目标并定期演练。核心系统采用主备或双活架构，确保单地域故障时能快速切换。",
  },
  {
    id: "cloud-19",
    title: "FinOps 实践",
    content:
      "云计算工程师如何在保障业务的同时控制云成本？",
    tags: ["FinOps", "成本优化", "云资源"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "建立资源标签和成本分摊体系，识别闲置和低利用率资源。使用预留实例、Spot 实例和自动伸缩降低计算成本。定期生成成本报告，推动业务团队优化架构。将成本意识纳入设计和评审流程。",
  },
  {
    id: "cloud-20",
    title: "职业规划",
    content:
      "你未来三到五年的云计算工程师职业规划是什么？",
    tags: ["职业规划", "云计算", "成长"],
    difficulty: "简单",
    category: "云计算工程师",
    sampleAnswer:
      "短期内掌握主流云厂商产品和 Kubernetes 生态，能独立完成云上架构设计和运维；中期深入云原生、FinOps 和混合云架构，主导企业上云和云原生转型；长期希望成为云架构专家，推动基础设施持续演进。",
  },
  {
    id: "cloud-21",
    title: "与开发团队协作",
    content:
      "云计算工程师如何与开发和运维团队高效协作？",
    tags: ["协作", "DevOps", "沟通"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "我会参与架构评审，提供云资源选型和成本建议。通过 IaC 和自助平台让开发能按需申请环境，同时设置配额和审批。建立统一的监控和告警体系，明确问题分级和响应流程，减少扯皮。",
  },
  {
    id: "cloud-22",
    title: "上云项目经验",
    content:
      "介绍一个你参与的上云或云原生改造项目。",
    tags: ["项目经验", "上云", "云原生"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "我参与过电商系统上云改造，将单体应用拆分为容器化微服务，部署到 Kubernetes，使用云数据库和对象存储。改造后系统可用性从 99.5% 提升到 99.95%，大促期间通过自动伸缩节省 30% 计算成本。",
  },
  {
    id: "cloud-23",
    title: "迁移上云",
    content:
      "将本地应用迁移到云端需要考虑哪些问题？",
    tags: ["迁移", "上云", "架构"],
    difficulty: "困难",
    category: "云计算工程师",
    sampleAnswer:
      "需评估应用依赖、数据量、网络架构、合规要求和迁移窗口。选择重新托管、重构、重新架构或替换策略。制定详细迁移计划，包括数据同步、回滚方案和验证测试。迁移后优化资源使用和云上架构。",
  },
  {
    id: "cloud-24",
    title: "安全合规",
    content:
      "云上如何满足等保或数据安全合规要求？",
    tags: ["合规", "安全", "等保"],
    difficulty: "中等",
    category: "云计算工程师",
    sampleAnswer:
      "利用云厂商安全产品配置访问控制、加密、审计和堡垒机。数据分类分级，敏感数据加密存储和传输。开启操作审计和日志留存，定期漏洞扫描和基线检查。结合等保测评要求补齐管理和技术措施。",
  },
  {
    id: "cloud-25",
    title: "关注的技术趋势",
    content:
      "你关注了云计算领域的哪些新技术？",
    tags: ["技术趋势", "云原生", "边缘计算"],
    difficulty: "简单",
    category: "云计算工程师",
    sampleAnswer:
      "我关注云原生安全、边缘计算、eBPF 可观测、WebAssembly 和 AI 基础设施。eBPF 能实现内核级可观测和安全防护，Wasm 适合轻量级边缘和 Serverless。我会跟踪社区进展，在合适场景下试点。",
  },
  // 数据科学家
  {
    id: "ds-1",
    title: "假设检验",
    content: "请简述假设检验的基本步骤及p值的含义。",
    tags: ["统计学", "假设检验", "p值"],
    difficulty: "简单",
    category: "数据科学家",
    sampleAnswer:
      "假设检验步骤包括建立原假设与备择假设、选择显著性水平、计算检验统计量和p值、做出决策。p值表示在原假设成立时观察到当前或更极端结果的概率，若p值小于显著性水平则拒绝原假设，否则无法拒绝。",
  },
  {
    id: "ds-2",
    title: "流失预测建模",
    content: "构建一个用户流失预测模型，你会如何设计完整流程？",
    tags: ["机器学习", "流失预测", "建模流程"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "首先定义流失标签和业务窗口，进行数据清洗和特征工程，构建行为、交易和画像特征。然后划分训练测试集，处理类别不平衡，尝试逻辑回归、XGBoost和LightGBM等模型。通过AUC、F1和lift评估，最终输出可解释的预测结果和运营策略。",
  },
  {
    id: "ds-3",
    title: "因果推断",
    content: "请解释A/B测试与因果推断的关系及适用场景。",
    tags: ["因果推断", "A/B测试", "实验设计"],
    difficulty: "困难",
    category: "数据科学家",
    sampleAnswer:
      "A/B测试通过随机分组获得因果效应，是因果推断的黄金标准，适用于可控制变量且样本充足的场景。当无法做实验时，可采用双重差分、倾向得分匹配或工具变量等准实验方法，从观测数据中推断因果关系，但需严格验证假设。",
  },
  {
    id: "ds-4",
    title: "模型结果解释",
    content: "如何将复杂的模型结果向非技术业务部门解释清楚？",
    tags: ["业务沟通", "可解释性", "可视化"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "我会避免堆砌技术指标，先用业务语言描述核心结论，再用特征重要性、SHAP值和分段效果解释原因。通过可视化图表展示趋势和对比，配合具体案例说明落地价值。同时说明模型局限和置信区间，帮助业务方理性决策。",
  },
  {
    id: "ds-5",
    title: "特征工程",
    content: "在构建推荐模型时，你会构造哪些类型的特征？",
    tags: ["特征工程", "推荐系统", "特征选择"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "我会构造用户特征如年龄、偏好和历史行为，物品特征如类别、价格和内容标签，上下文特征如时间、地点和设备，以及交叉特征如用户-类目点击率。同时做特征缩放、编码和选择，避免维度灾难和过拟合。",
  },
  {
    id: "ds-6",
    title: "回归分析",
    content:
      "线性回归和逻辑回归分别用于解决什么问题？有哪些假设条件？",
    tags: ["回归", "统计", "机器学习"],
    difficulty: "简单",
    category: "数据科学家",
    sampleAnswer:
      "线性回归预测连续变量，假设自变量与因变量线性相关、残差独立同分布、同方差。逻辑回归用于二分类，通过 sigmoid 将线性组合映射为概率。两者都可解释性强，是建模基线方法。",
  },
  {
    id: "ds-7",
    title: "分类算法",
    content:
      "请比较决策树、随机森林和 XGBoost 的优缺点。",
    tags: ["分类", "集成学习", "XGBoost"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "决策树易解释但易过拟合；随机森林通过 Bagging 多棵树降低方差，鲁棒性好；XGBoost 使用梯度提升，精度高、训练快，支持正则化和缺失值处理。实际中 XGBoost/LightGBM 常用于结构化数据竞赛和业务建模。",
  },
  {
    id: "ds-8",
    title: "聚类与降维",
    content:
      "PCA 和 t-SNE 有什么区别？如何选择？",
    tags: ["PCA", "t-SNE", "降维"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "PCA 是线性降维，保留全局方差最大方向，计算快，适合做特征压缩和去噪。t-SNE 是非线性降维，擅长保留局部结构，适合高维数据可视化，但计算慢且结果随机。通常先用 PCA 降维再用 t-SNE 可视化。",
  },
  {
    id: "ds-9",
    title: "时间序列分析",
    content:
      "ARIMA 模型的三个参数分别代表什么？",
    tags: ["时间序列", "ARIMA", "统计"],
    difficulty: "困难",
    category: "数据科学家",
    sampleAnswer:
      "ARIMA(p,d,q) 中 p 是自回归阶数，d 是差分次数使序列平稳，q 是移动平均阶数。通过 ACF/PACF 图或自动定阶选择参数。ARIMA 适合平稳或可通过差分平稳的序列，对强季节性数据可扩展为 SARIMA。",
  },
  {
    id: "ds-10",
    title: "贝叶斯方法",
    content:
      "贝叶斯统计与频率派统计的主要区别是什么？",
    tags: ["贝叶斯", "统计", "推断"],
    difficulty: "困难",
    category: "数据科学家",
    sampleAnswer:
      "频率派认为参数固定，通过样本估计参数和 p 值；贝叶斯派认为参数是随机变量，通过先验分布和数据更新得到后验分布。贝叶斯方法适合小样本、需要不确定性估计和先验知识可利用的场景。",
  },
  {
    id: "ds-11",
    title: "实验设计",
    content:
      "设计一个 A/B 测试时，如何确定样本量和实验周期？",
    tags: ["实验设计", "A/B测试", "统计"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "样本量取决于基线指标、预期提升效果 MDE、显著性水平和统计功效，可用公式或工具计算。实验周期要覆盖完整用户周期，避免周末效应和新奇效应。实验前需确认分流随机、指标定义和护栏指标。",
  },
  {
    id: "ds-12",
    title: "因果推断方法",
    content:
      "观测数据中推断因果关系有哪些常用方法？",
    tags: ["因果推断", "DID", "PSM"],
    difficulty: "困难",
    category: "数据科学家",
    sampleAnswer:
      "常用方法包括双重差分 DID、倾向得分匹配 PSM、回归断点 RDD 和工具变量 IV。DID 适合有处理组和对照组的时间序列；PSM 通过匹配降低选择偏差。使用时要验证平行趋势等关键假设，避免伪因果。",
  },
  {
    id: "ds-13",
    title: "抽样方法",
    content:
      "简单随机抽样、分层抽样和整群抽样各有什么适用场景？",
    tags: ["抽样", "统计", "实验"],
    difficulty: "简单",
    category: "数据科学家",
    sampleAnswer:
      "简单随机抽样实现简单，适合总体同质。分层抽样按特征分层后在层内抽样，能保证子群体代表性，降低方差。整群抽样以群体为单位抽取，适合群体内部差异大、群体间差异小且便于组织的场景。",
  },
  {
    id: "ds-14",
    title: "缺失值处理",
    content:
      "数据中缺失值有哪些处理方法？如何选择？",
    tags: ["缺失值", "数据清洗", "统计"],
    difficulty: "简单",
    category: "数据科学家",
    sampleAnswer:
      "处理方法包括删除缺失样本、均值/中位数填充、模型预测填充、前后值填充和多重插补。选择取决于缺失机制和比例：MCAR 可删除，少量缺失可填充，关键变量缺失需用模型或插补。同时记录缺失模式。",
  },
  {
    id: "ds-15",
    title: "模型部署",
    content:
      "数据科学家如何与工程师协作完成模型上线？",
    tags: ["模型部署", "协作", "MLOps"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "我会提供模型文件、特征处理逻辑、输入输出示例和性能指标。与工程师一起确定部署方式，如 REST API、批处理或流式。上线后监控模型效果和数据漂移，设置重训练触发条件。配合 MLOps 流程实现持续交付。",
  },
  {
    id: "ds-16",
    title: "可解释 AI",
    content:
      "如何向业务方解释复杂模型的预测结果？",
    tags: ["可解释性", "SHAP", "业务沟通"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "使用特征重要性、SHAP 值或 LIME 解释单个预测，展示各特征对结果的贡献。结合业务语言说明关键驱动因素，用可视化图表辅助。对高风险决策，提供置信区间和模型局限说明，帮助业务方理性判断。",
  },
  {
    id: "ds-17",
    title: "强化学习",
    content:
      "强化学习中的探索与利用如何平衡？",
    tags: ["强化学习", "探索利用", "算法"],
    difficulty: "困难",
    category: "数据科学家",
    sampleAnswer:
      "常用 ε-greedy、UCB、Thompson Sampling 等方法。ε-greedy 以一定概率随机探索；UCB 选择不确定性高且潜力大的动作；Thompson Sampling 从后验分布采样。平衡目标是快速找到最优策略同时避免长期损失。",
  },
  {
    id: "ds-18",
    title: "运筹优化",
    content:
      "数据科学家在什么场景下会使用运筹优化？",
    tags: ["运筹优化", "线性规划", "调度"],
    difficulty: "困难",
    category: "数据科学家",
    sampleAnswer:
      "运筹优化用于资源分配、路径规划、排班调度和供应链优化等需要在约束下求最优解的场景。常用方法包括线性规划、整数规划、启发式算法和遗传算法。建模关键是目标函数和约束条件的准确表达。",
  },
  {
    id: "ds-19",
    title: "数据清洗实践",
    content:
      "在数据科学项目中，数据清洗通常占多大比重？你有哪些经验？",
    tags: ["数据清洗", "数据质量", "经验"],
    difficulty: "简单",
    category: "数据科学家",
    sampleAnswer:
      "数据清洗常占项目 60%-80% 时间。我的经验是先做数据探查，理解字段含义和分布；处理异常值、缺失值和重复值；统一单位、格式和编码；验证标签正确性。做好文档记录，便于复现和团队协作。",
  },
  {
    id: "ds-20",
    title: "职业规划",
    content:
      "你未来三到五年的数据科学家职业规划是什么？",
    tags: ["职业规划", "数据科学", "成长"],
    difficulty: "简单",
    category: "数据科学家",
    sampleAnswer:
      "短期内提升统计建模和机器学习应用能力，能独立解决业务问题；中期深入因果推断、运筹优化或大模型应用，成为跨学科专家；长期希望用数据科学驱动产品和战略决策，产生可量化的业务影响。",
  },
  {
    id: "ds-21",
    title: "研究成果落地",
    content:
      "如何判断一个数据科学项目是否值得投入？",
    tags: ["项目评估", "业务价值", "ROI"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "我会评估问题的重要性、数据可得性、技术可行性、预期收益和落地难度。优先选择业务痛点明确、有可量化指标、能形成闭环的项目。通过小范围 POC 验证价值后再扩大投入，避免纸上谈兵。",
  },
  {
    id: "ds-22",
    title: "数据科学项目经验",
    content:
      "介绍一个你用数据科学创造业务价值的项目。",
    tags: ["项目经验", "数据科学", "业务价值"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "我曾构建客户流失预警模型，整合行为、交易和客服数据，用 XGBoost 预测高流失风险用户。模型 AUC 达到 0.85，运营团队对预警用户进行挽回，三个月内流失率下降 12%，挽回收入提升显著。",
  },
  {
    id: "ds-23",
    title: "论文复现",
    content:
      "复现前沿论文时，你会关注哪些细节？",
    tags: ["论文复现", "科研", "实践"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "关注数据来源、预处理步骤、特征工程、超参数、评估指标和随机种子。记录软硬件环境和库版本。遇到结果不一致时，先检查实现细节和数据差异，再分析论文未公开的技巧。复现是理解算法和提升能力的好方法。",
  },
  {
    id: "ds-24",
    title: "业务洞察",
    content:
      "数据科学家如何提出有洞察力的业务假设？",
    tags: ["业务洞察", "假设", "分析"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "我会结合业务访谈、行业知识和数据探索形成假设。从异常点、趋势变化、用户分群差异中寻找切入点。好的假设应可验证、与业务目标相关、能指导行动。通过数据验证后及时反馈业务方并迭代。",
  },
  {
    id: "ds-25",
    title: "跨部门协作",
    content:
      "数据科学家如何与产品、运营和工程团队高效协作？",
    tags: ["协作", "沟通", "数据科学"],
    difficulty: "中等",
    category: "数据科学家",
    sampleAnswer:
      "与产品和运营共同定义问题和成功指标，与工程协作实现特征和模型上线。用业务语言解释模型结果，避免过度技术化。定期同步进展，收集反馈并迭代。建立信任的关键是用数据和模型真正解决他们的问题。",
  },
  // 平面设计师
  {
    id: "graphic-1",
    title: "版式设计",
    content: "海报设计中如何建立清晰的信息层级？",
    tags: ["版式设计", "信息层级", "视觉传达"],
    difficulty: "简单",
    category: "平面设计师",
    sampleAnswer:
      "通过字号、字重、颜色和留白区分主标题、副标题、正文和辅助信息。将最重要内容放在视觉焦点，使用网格系统对齐元素，控制色彩数量，避免信息拥挤。层次清晰的海报能让观众在几秒内抓住核心信息。",
  },
  {
    id: "graphic-2",
    title: "色彩运用",
    content: "请说明色彩心理学在品牌设计中的应用。",
    tags: ["色彩", "品牌", "心理学"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "色彩能传递情感和联想，如蓝色代表信任与专业，红色代表热情与紧迫。品牌设计需结合目标受众、行业属性和文化差异选择主色与辅助色，保持视觉一致性，并通过色彩规范指导线上线下的应用。",
  },
  {
    id: "graphic-3",
    title: "字体选择",
    content: "不同场景下如何选择合适的字体？",
    tags: ["字体", "排版", "可读性"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "正式商务场景适合无衬线黑体以保证可读性，文艺主题可用衬线体或手写体增加气质。标题选择有冲击力的字体，正文注重易读性和行距。同时注意版权合规，避免混用风格冲突的字体。",
  },
  {
    id: "graphic-4",
    title: "设计工具",
    content: "你常用的设计软件和AI辅助工具有哪些？它们如何提升效率？",
    tags: ["设计工具", "AI辅助", "效率"],
    difficulty: "简单",
    category: "平面设计师",
    sampleAnswer:
      "常用Photoshop、Illustrator和Figma进行图像处理、矢量绘制和协作设计。AI工具可用于灵感生成、素材延展和自动抠图，大幅缩短初稿时间。设计师应将工具用于重复劳动，把精力放在创意和策略上。",
  },
  {
    id: "graphic-5",
    title: "作品集呈现",
    content: "如何在作品集中完整地展示一个品牌视觉项目？",
    tags: ["作品集", "品牌", "项目展示"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "作品集应包含项目背景、目标用户、设计策略、视觉呈现和应用延展。展示Logo、色彩规范、字体规范、样机效果和关键物料，说明设计决策背后的思考。用前后对比或数据反馈增强说服力，体现专业深度。",
  },
  {
    id: "graphic-6",
    title: "品牌调性",
    content:
      "如何通过视觉元素准确传递品牌调性？",
    tags: ["品牌", "视觉调性", "设计系统"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "从品牌定位中提取关键词，转化为色彩、字体、图形和摄影风格。确保所有触点视觉一致，并通过用户测试验证感知是否符合预期。",
  },
  {
    id: "graphic-7",
    title: "设计brief",
    content:
      "收到模糊的设计需求时，你会如何厘清brief？",
    tags: ["需求沟通", "brief", "逻辑思维"],
    difficulty: "简单",
    category: "平面设计师",
    sampleAnswer:
      "我会追问目标受众、传播场景、核心信息和预期效果，要求提供参考案例和品牌规范。把理解写成书面brief请对方确认，避免方向偏差。",
  },
  {
    id: "graphic-8",
    title: "海报创意",
    content:
      "如何在有限版面内同时做到吸睛和信息完整？",
    tags: ["海报", "创意", "信息层级"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "确定唯一视觉焦点和核心信息，用对比和留白引导视线。次要信息缩小或后置，确保三米外能get到主题，近看能获取详情。",
  },
  {
    id: "graphic-9",
    title: "客户审美冲突",
    content:
      "客户坚持的设计方案你认为不专业，如何沟通？",
    tags: ["客户沟通", "审美", "说服力"],
    difficulty: "困难",
    category: "平面设计师",
    sampleAnswer:
      "先倾听客户意图，用数据和案例说明专业判断，如色彩心理、可读性测试或竞品对标。提供优化版本并解释利弊，让客户参与决策。",
  },
  {
    id: "graphic-10",
    title: "社交媒体视觉",
    content:
      "不同社交平台对视觉设计有哪些差异化要求？",
    tags: ["社媒", "平台规范", "视觉适配"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "小红书重封面和竖图，抖音重前三秒动态视觉，微信重信息密度。需根据平台调性、尺寸规范和用户浏览习惯调整构图和文案层级。",
  },
  {
    id: "graphic-11",
    title: "字体版权",
    content:
      "商业设计中如何避免字体和素材版权风险？",
    tags: ["版权", "合规", "字体"],
    difficulty: "简单",
    category: "平面设计师",
    sampleAnswer:
      "使用正版授权字体和图库，建立企业素材白名单。对免费字体确认商用许可，避免从搜索引擎随意下载图片用于商业传播。",
  },
  {
    id: "graphic-12",
    title: "数据可视化",
    content:
      "复杂数据如何设计成易懂的图表？",
    tags: ["数据可视化", "图表", "信息设计"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "根据数据关系选择合适图表类型，减少3D和装饰元素，突出重点数据。添加清晰的标题、单位和来源，用色彩引导对比。",
  },
  {
    id: "graphic-13",
    title: "活动主视觉",
    content:
      "设计一场大型活动主视觉时，你会如何统筹线上线下物料？",
    tags: ["活动视觉", "延展", "物料"],
    difficulty: "困难",
    category: "平面设计师",
    sampleAnswer:
      "先确定核心视觉符号和版式网格，再延展到海报、展板、PPT、线上banner和周边。建立统一规范，确保不同尺寸和媒介都能识别。",
  },
  {
    id: "graphic-14",
    title: " revisions管理",
    content:
      "面对无休止的修改意见，你如何管理设计迭代？",
    tags: ["版本管理", "沟通", "效率"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "明确修改轮次和范围，每次提交附带设计说明。将意见分类为战略、审美和技术三类，优先处理影响目标的问题，避免反复微调。",
  },
  {
    id: "graphic-15",
    title: "极简设计",
    content:
      "极简风格是否意味着简单？如何把握极简的度？",
    tags: ["极简", "设计哲学", "留白"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "极简是去除干扰后的精准，不是简单。需在功能、信息和美感间取得平衡。通过用户测试确认核心信息未被牺牲，留白有呼吸感。",
  },
  {
    id: "graphic-16",
    title: "包装结构",
    content:
      "平面设计师在包装项目中需要关注哪些结构问题？",
    tags: ["包装", "结构", "印刷"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "需了解刀模、出血、折叠方式和材质特性，确保设计稿能准确落地。与包装工程师确认承重、开启体验和运输堆叠要求。",
  },
  {
    id: "graphic-17",
    title: "色彩管理",
    content:
      "如何保证屏幕稿与印刷成品色彩一致？",
    tags: ["色彩管理", "印刷", "CMYK"],
    difficulty: "困难",
    category: "平面设计师",
    sampleAnswer:
      "设计时使用CMYK模式并校准显示器，重要项目打样确认。与印刷厂沟通纸张、油墨和工艺对色彩的影响，建立色彩标准。",
  },
  {
    id: "graphic-18",
    title: "设计趋势",
    content:
      "你如何看待AI绘图对平面设计的冲击？",
    tags: ["AI", "趋势", "职业"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "AI提升初稿和素材生产效率，但品牌策略、创意概念和客户沟通仍离不开设计师。核心能力是提出问题和判断价值，而非单纯执行。",
  },
  {
    id: "graphic-19",
    title: "标志设计",
    content:
      "设计一个logo需要经过哪些步骤？",
    tags: ["logo", "品牌标识", "流程"],
    difficulty: "简单",
    category: "平面设计师",
    sampleAnswer:
      "先调研品牌、竞品和受众，提炼核心概念；手绘草图探索方向；数字化精修；测试不同尺寸和场景；最终输出规范手册。",
  },
  {
    id: "graphic-20",
    title: "作品集",
    content:
      "平面设计师的作品集怎样脱颖而出？",
    tags: ["作品集", "求职", "展示"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "精选最能体现思维和审美的项目，展示从brief到落地的完整过程。每个项目说明问题、策略、解决方案和结果，避免只放成品图。",
  },
  {
    id: "graphic-21",
    title: "文化敏感性",
    content:
      "跨国品牌视觉设计中如何避免文化误读？",
    tags: ["跨文化", "符号", "敏感"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "研究目标市场的色彩、符号和宗教禁忌，避免使用可能冒犯的图形。必要时进行本地用户测试，尊重文化差异。",
  },
  {
    id: "graphic-22",
    title: "动态图形",
    content:
      "平面设计能力如何迁移到动态视觉领域？",
    tags: ["动效", "视频", "拓展"],
    difficulty: "困难",
    category: "平面设计师",
    sampleAnswer:
      "在版式、节奏和叙事能力基础上，学习关键帧、转场和音效配合。从简单动画入手，逐步掌握After Effects等工具，理解时间维度设计。",
  },
  {
    id: "graphic-23",
    title: "设计评审",
    content:
      "你如何向非设计背景的客户解释你的设计决策？",
    tags: ["沟通", "决策", "客户"],
    difficulty: "中等",
    category: "平面设计师",
    sampleAnswer:
      "用业务语言而非设计术语，关联品牌目标和用户行为。借助A/B测试、眼动数据或竞品案例增强说服力，让客户理解设计价值。",
  },
  {
    id: "graphic-24",
    title: "设计系统维护",
    content:
      "如何维护一套不断扩展的品牌视觉规范？",
    tags: ["设计系统", "规范", "维护"],
    difficulty: "困难",
    category: "平面设计师",
    sampleAnswer:
      "建立可扩展的组件库和模板，记录使用规则和边界案例。定期评审新增需求，更新版本并同步团队，避免规范僵化。",
  },
  {
    id: "graphic-25",
    title: "职业规划",
    content:
      "你未来三年的平面设计职业发展方向是什么？",
    tags: ["职业规划", "成长", "方向"],
    difficulty: "简单",
    category: "平面设计师",
    sampleAnswer:
      "我希望从执行型设计师成长为能主导品牌视觉策略的设计师，同时提升动效和AI工具能力，参与更完整的品牌体验设计。",
  },
  // 工业设计师
  {
    id: "industrial-1",
    title: "设计流程",
    content: "请描述一个产品从概念到量产的设计流程。",
    tags: ["设计流程", "量产", "CMF"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "流程包括需求分析、用户研究、概念草图、方案评估、三维建模、手板制作、工程可行性分析、模具开发和量产跟进。每个阶段需与结构、供应链和市场团队协同，平衡美学、成本与可制造性。",
  },
  {
    id: "industrial-2",
    title: "人机工程学",
    content: "如何在产品设计中平衡美观与人机工程学？",
    tags: ["人机工程", "用户体验", "造型"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "我会先通过人体尺寸和握持姿势研究确定基础形态，再在此框架内进行美学创新。使用手板验证真实握感和操作便利性，必要时微调曲线和比例。最终目标是让产品既赏心悦目，又舒适易用。",
  },
  {
    id: "industrial-3",
    title: "材料工艺",
    content: "选择产品材料时需要考虑哪些因素？",
    tags: ["材料", "工艺", "成本"],
    difficulty: "简单",
    category: "工业设计师",
    sampleAnswer:
      "需考虑材料的强度、重量、质感、环保性、加工方式、成本和供应链稳定性。不同工艺如注塑、压铸、CNC和3D打印各有适用范围，需结合产品定位、产量和预算综合决策。",
  },
  {
    id: "industrial-4",
    title: "设计验证",
    content: "如何通过原型和手板验证设计方案？",
    tags: ["原型", "手板", "验证"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "原型验证包括外观手板、结构手板和功能样机三个阶段。外观手板确认造型比例和CMF效果，结构手板验证装配关系和强度，功能样机测试实际使用体验。通过用户测试和专家评审迭代方案，降低量产风险。",
  },
  {
    id: "industrial-5",
    title: "可持续设计",
    content: "如何在工业设计中融入可持续理念？",
    tags: ["可持续", "环保", "生命周期"],
    difficulty: "困难",
    category: "工业设计师",
    sampleAnswer:
      "可从材料选择、结构优化、模块化设计和回收体系入手。使用可再生或易回收材料，减少零部件数量，延长产品寿命，并考虑包装减量和运输效率。设计阶段就评估全生命周期环境影响，推动绿色制造。",
  },
  {
    id: "industrial-6",
    title: "用户共创",
    content:
      "如何在工业设计前期让用户有效参与共创？",
    tags: ["用户研究", "共创", "需求挖掘"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "可通过工作坊、情绪板、原型共创和居家观察让用户表达真实需求。记录使用场景和痛点，将反馈转化为设计约束，在方案评审时邀请用户投票，确保设计方向贴近市场。",
  },
  {
    id: "industrial-7",
    title: "成本控制",
    content:
      "设计阶段如何与供应链协同控制产品成本？",
    tags: ["成本", "供应链", "DFM"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "早期邀请供应商评估材料与工艺可行性，建立目标成本分解表。通过标准化件、减少装配工序和优化包装降低综合成本，在样机阶段验证并锁定BOM。",
  },
  {
    id: "industrial-8",
    title: "品牌DNA",
    content:
      "如何在产品家族中保持设计DNA的一致性？",
    tags: ["品牌", "设计语言", "产品家族"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "提炼标志性元素如比例、曲面、接口和色彩，形成设计规范。在新品开发中设定必须保留和可变元素，通过评审确保家族产品既统一又有层次。",
  },
  {
    id: "industrial-9",
    title: "智能化融合",
    content:
      "智能硬件时代，工业设计师的角色发生了什么变化？",
    tags: ["智能硬件", "交互", "趋势"],
    difficulty: "困难",
    category: "工业设计师",
    sampleAnswer:
      "工业设计师需同时考虑硬件形态、传感器布局和软件交互。要与电子、结构、算法团队紧密协作，把技术能力转化为用户可感知的体验价值。",
  },
  {
    id: "industrial-10",
    title: "作品集逻辑",
    content:
      "工业设计师的作品集应如何呈现从概念到量产的全过程？",
    tags: ["作品集", "项目展示", "逻辑"],
    difficulty: "简单",
    category: "工业设计师",
    sampleAnswer:
      "按问题定义、用户洞察、概念发散、方案评估、原型验证和量产跟进展开。每个环节说明设计决策与验证依据，用过程图和实物照片增强可信度。",
  },
  {
    id: "industrial-11",
    title: "安全规范",
    content:
      "设计儿童产品时如何考虑安全与合规？",
    tags: ["安全", "合规", "儿童产品"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "避免尖角、小零件和易脱落结构，选用无毒环保材料。参考GB6675等标准进行跌落、拉力和小部件测试，包装上也需标注适用年龄和警示语。",
  },
  {
    id: "industrial-12",
    title: "差异化竞争",
    content:
      "在同质化严重的品类中，工业设计如何实现差异化？",
    tags: ["差异化", "竞争策略", "创新"],
    difficulty: "困难",
    category: "工业设计师",
    sampleAnswer:
      "从用户未被满足的细分场景切入，通过CMF创新、交互方式或服务体验建立差异。同时保护外观专利，形成可持续的竞争壁垒。",
  },
  {
    id: "industrial-13",
    title: "失败案例复盘",
    content:
      "请分享一个设计未达预期的项目，你学到了什么？",
    tags: ["复盘", "成长", "失败案例"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "我曾设计的便携杯因忽视清洗便利性导致差评。复盘后我建立用户真实使用旅程清单，把可维护性纳入早期评估指标，后续项目返工率明显下降。",
  },
  {
    id: "industrial-14",
    title: "快速打样",
    content:
      "3D打印、CNC和手板各适用于什么验证阶段？",
    tags: ["原型", "工艺", "验证"],
    difficulty: "简单",
    category: "工业设计师",
    sampleAnswer:
      "3D打印适合早期形态验证和快速迭代；CNC适合结构配合和外观精度要求高的样机；手板用于最终方案确认、用户测试和展示。",
  },
  {
    id: "industrial-15",
    title: "包装与物流",
    content:
      "工业设计如何考虑包装、运输与仓储效率？",
    tags: ["包装", "物流", "可持续"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "设计阶段就评估产品可堆叠性和包装体积，采用缓冲材料和一纸成型结构减少包材。与物流团队确认托盘尺寸，降低运输和仓储成本。",
  },
  {
    id: "industrial-16",
    title: "维修与升级",
    content:
      "如何通过设计提升产品的可维修性和可升级性？",
    tags: ["可持续", "维修", "模块化"],
    difficulty: "困难",
    category: "工业设计师",
    sampleAnswer:
      "采用标准化接口和模块化结构，使用易拆解的卡扣和螺丝布局，提供维修手册和备件。延长产品生命周期，同时降低售后成本。",
  },
  {
    id: "industrial-17",
    title: "跨文化设计",
    content:
      "针对海外市场，工业设计需要考虑哪些文化差异？",
    tags: ["跨文化", "本地化", "用户研究"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "研究目标市场的审美偏好、色彩禁忌、人体尺寸和使用环境。例如中东市场偏好金色元素，欧美市场重视无障碍和环保认证。",
  },
  {
    id: "industrial-18",
    title: "竞品拆解",
    content:
      "你会如何拆解竞品并提炼可借鉴的设计策略？",
    tags: ["竞品分析", "拆解", "学习"],
    difficulty: "简单",
    category: "工业设计师",
    sampleAnswer:
      "从外观、结构、材料、工艺和成本五个维度拆解，拍摄爆炸图并记录公差配合。提炼优点和缺陷，形成可应用的设计原则。",
  },
  {
    id: "industrial-19",
    title: "设计评审",
    content:
      "如何组织一次有效的设计评审？",
    tags: ["评审", "沟通", "决策"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "提前发出方案材料并明确评审目标，邀请产品、结构、市场和用户代表参加。按设计目标、用户价值、可制造性和成本逐项讨论，记录决策和待办。",
  },
  {
    id: "industrial-20",
    title: "设计工具演进",
    content:
      "AI和参数化设计对工业设计流程有何影响？",
    tags: ["AI", "参数化", "工具"],
    difficulty: "困难",
    category: "工业设计师",
    sampleAnswer:
      "AI可用于灵感发散和形态生成，参数化设计便于快速调整尺寸和结构。设计师需掌握新工具，但核心仍是判断方案是否满足用户需求和商业目标。",
  },
  {
    id: "industrial-21",
    title: "防水防尘",
    content:
      "设计户外电子产品时如何考虑防护等级？",
    tags: ["防护等级", "户外", "可靠性"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "根据使用场景确定IP等级，通过密封圈、防水胶和结构干涉实现防护。预留排水和透气结构，进行盐雾、高低温和跌落测试验证。",
  },
  {
    id: "industrial-22",
    title: "医疗产品",
    content:
      "医疗类产品工业设计有哪些特殊要求？",
    tags: ["医疗", "安全", "人机工程"],
    difficulty: "困难",
    category: "工业设计师",
    sampleAnswer:
      "需满足生物相容性、消毒耐受和电磁兼容等法规要求。界面要清晰易读，操作要防误触，色彩需缓解患者焦虑。",
  },
  {
    id: "industrial-23",
    title: "职业素养",
    content:
      "工业设计师如何平衡个人审美与商业目标？",
    tags: ["职业素养", "审美", "商业"],
    difficulty: "简单",
    category: "工业设计师",
    sampleAnswer:
      "审美是手段而非目的。设计方案应服务于品牌定位、用户需求和成本约束。通过数据验证和用户反馈，让审美判断与商业结果对齐。",
  },
  {
    id: "industrial-24",
    title: "趋势洞察",
    content:
      "未来三年工业设计领域你最关注哪些趋势？",
    tags: ["趋势", "洞察", "创新"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "我关注可持续材料、生成式AI辅助设计、情感化交互和本地化制造。这些趋势将改变设计流程和产品形态，设计师需持续学习。",
  },
  {
    id: "industrial-25",
    title: "项目推进",
    content:
      "当工程师认为你的设计无法量产时，你会怎么处理？",
    tags: ["跨部门协作", "沟通", "可行性"],
    difficulty: "中等",
    category: "工业设计师",
    sampleAnswer:
      "先了解具体技术难点和约束，与工程师一起 brainstorm 替代方案。必要时调整形态或分阶段实现，保持设计核心价值不变。",
  },
  // 视频剪辑师
  {
    id: "video-1",
    title: "剪辑节奏",
    content: "如何把握短视频的剪辑节奏与情绪曲线？",
    tags: ["剪辑节奏", "短视频", "情绪"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "短视频前3秒要抓住注意力，中段保持信息密度，结尾引导互动或情绪升华。通过镜头时长、音乐鼓点和转场速度控制节奏，情绪曲线与内容高潮配合。多版本测试不同节奏，根据完播率和互动数据迭代。",
  },
  {
    id: "video-2",
    title: "转场技巧",
    content: "不同类型的影片适合什么样的转场方式？",
    tags: ["转场", "蒙太奇", "叙事"],
    difficulty: "简单",
    category: "视频剪辑师",
    sampleAnswer:
      "纪录片适合直接切换保持真实感，剧情片可用匹配剪辑或淡入淡出传递时空变化，Vlog可尝试快速跳剪和动态转场增强节奏。转场应服务于叙事，避免为了炫技而打断观众注意力。",
  },
  {
    id: "video-3",
    title: "调色思路",
    content: "请说明一次调色的完整思路，如何保持影调统一？",
    tags: ["调色", "影调", "色彩校正"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "先进行一级调色校正曝光和白平衡，统一画面基础；二级调色塑造风格，如冷暖对比或电影感。使用LUT和示波器辅助，对同场景镜头套用相似参数，关键帧跟踪光线变化。建立调色预设保证全片影调一致。",
  },
  {
    id: "video-4",
    title: "音效配乐",
    content: "剪辑中如何选择和处理背景音乐与音效？",
    tags: ["音效", "配乐", "版权"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "音乐风格应符合内容情绪，节奏与剪辑点对齐，音量避让人声。音效用于强化动作和环境氛围，增强代入感。注意使用正版音乐素材，避免版权风险，必要时创作或购买授权曲库。",
  },
  {
    id: "video-5",
    title: "高效协作",
    content: "面对大量素材和频繁修改意见，你如何管理项目与交付？",
    tags: ["项目管理", "素材管理", "交付"],
    difficulty: "简单",
    category: "视频剪辑师",
    sampleAnswer:
      "我会建立清晰的素材命名和文件夹结构，使用代理剪辑提升流畅度。每次修改按版本号保存，记录反馈清单。与导演或客户确认时间线和交付规格，统一导出参数，避免反复返工。",
  },
  {
    id: "video-6",
    title: "叙事结构",
    content:
      "如何用剪辑构建一个引人入胜的叙事结构？",
    tags: ["叙事", "结构", "剪辑"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "明确故事主线和情绪弧线，用开头抓人、中段推进、结尾升华的结构。通过剪辑控制信息释放节奏，让观众产生代入感。",
  },
  {
    id: "video-7",
    title: "剪辑软件",
    content:
      "你常用的剪辑软件有哪些，各有什么优势？",
    tags: ["剪辑软件", "工具", "效率"],
    difficulty: "简单",
    category: "视频剪辑师",
    sampleAnswer:
      "常用Premiere和Final Cut Pro进行专业剪辑，DaVinci Resolve进行调色，剪映适合快速出片。根据项目需求选择工具。",
  },
  {
    id: "video-8",
    title: "镜头语言",
    content:
      "如何通过剪辑强化镜头语言？",
    tags: ["镜头语言", "剪辑", "表达"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "利用景别切换、运动衔接和节奏变化传递情绪。特写强调细节，长镜头营造真实感，蒙太奇制造对比和隐喻。",
  },
  {
    id: "video-9",
    title: "音乐版权",
    content:
      "商业项目中如何选择合规的音乐素材？",
    tags: ["音乐版权", "合规", "素材"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "使用正版授权音乐库，购买商用授权。注意授权范围是否包含传播平台和期限，避免使用无版权来源的音乐。",
  },
  {
    id: "video-10",
    title: "广告剪辑",
    content:
      "广告片与纪录片剪辑思路有何不同？",
    tags: ["广告", "纪录片", "剪辑风格"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "广告片重节奏、卖点和情绪冲击，信息密度高；纪录片重真实、叙事和留白，节奏相对舒缓。剪辑要服务于影片类型和目标。",
  },
  {
    id: "video-11",
    title: "客户沟通",
    content:
      "客户反复要求修改剪辑，你如何管理？",
    tags: ["客户沟通", "修改", "管理"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "确认修改范围和轮次，用时间码标注具体意见。区分有效反馈和个人偏好，引导客户聚焦目标受众和传播效果。",
  },
  {
    id: "video-12",
    title: "调色风格",
    content:
      "不同影片类型适合什么样的调色风格？",
    tags: ["调色", "风格", "影调"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "商业片常明亮饱和，文艺片偏克制低饱和，悬疑片偏冷暗。调色要匹配叙事情绪和导演意图，避免过度风格化。",
  },
  {
    id: "video-13",
    title: "字幕设计",
    content:
      "字幕在视频中扮演什么角色，如何设计？",
    tags: ["字幕", "设计", "可读性"],
    difficulty: "简单",
    category: "视频剪辑师",
    sampleAnswer:
      "字幕辅助信息传递，尤其在无声播放场景。设计要考虑字体、大小、位置和停留时长，确保清晰易读且不遮挡关键画面。",
  },
  {
    id: "video-14",
    title: "多机位剪辑",
    content:
      "多机位素材如何高效剪辑？",
    tags: ["多机位", "剪辑", "效率"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "使用时间线同步或多机位剪辑功能，按叙事逻辑切换机位。先粗剪选定镜头，再精剪节奏和细节，保证画面连贯。",
  },
  {
    id: "video-15",
    title: "情绪剪辑",
    content:
      "如何通过剪辑调动观众情绪？",
    tags: ["情绪", "节奏", "剪辑"],
    difficulty: "困难",
    category: "视频剪辑师",
    sampleAnswer:
      "通过镜头时长、音乐、音效和色彩控制情绪。短镜头加快节奏制造紧张，长镜头和静默营造压抑或感动，情绪转折要自然。",
  },
  {
    id: "video-16",
    title: "交付规范",
    content:
      "不同平台的视频交付有哪些技术要求？",
    tags: ["交付", "格式", "平台"],
    difficulty: "简单",
    category: "视频剪辑师",
    sampleAnswer:
      "注意分辨率、帧率、码率、色彩空间和音频电平。短视频平台常需竖屏，影院或电视需符合 broadcast 标准，按客户要求输出。",
  },
  {
    id: "video-17",
    title: "创意与执行",
    content:
      "剪辑如何在创意和客户需求之间找到平衡？",
    tags: ["创意", "客户", "平衡"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "理解客户目标和受众，在框架内发挥创意。用demo或参考片对齐方向，避免方向性返工，同时保留自己的专业判断。",
  },
  {
    id: "video-18",
    title: "AI剪辑",
    content:
      "AI在视频剪辑中有哪些应用？你如何看待？",
    tags: ["AI", "剪辑", "趋势"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "AI可用于自动粗剪、字幕生成、素材筛选和降噪。它能提升效率，但创意判断、情绪把控和艺术表达仍需剪辑师主导。",
  },
  {
    id: "video-19",
    title: "纪录片伦理",
    content:
      "剪辑纪录片时如何处理真实性与故事性的关系？",
    tags: ["纪录片", "伦理", "真实性"],
    difficulty: "困难",
    category: "视频剪辑师",
    sampleAnswer:
      "故事性不能牺牲真实性。不能断章取义或颠倒时间线误导观众。剪辑应尊重事实和受访者，必要时用字幕说明。",
  },
  {
    id: "video-20",
    title: "节奏控制",
    content:
      "一场对话戏如何通过剪辑控制节奏？",
    tags: ["对话戏", "节奏", "剪辑"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "可通过反应镜头、停顿、特写和正反打调节节奏。紧张时减少停顿、加快切换；温情时延长停留、放慢节奏。",
  },
  {
    id: "video-21",
    title: "素材备份",
    content:
      "大型项目如何做好素材备份和管理？",
    tags: ["素材管理", "备份", "安全"],
    difficulty: "简单",
    category: "视频剪辑师",
    sampleAnswer:
      "建立三份备份原则，使用可靠存储介质。项目文件和素材分类命名，工程文件版本化管理，防止数据丢失。",
  },
  {
    id: "video-22",
    title: "预告片剪辑",
    content:
      "电影预告片剪辑有哪些技巧？",
    tags: ["预告片", "剪辑", "悬念"],
    difficulty: "困难",
    category: "视频剪辑师",
    sampleAnswer:
      "预告片要制造悬念而不剧透，精选最吸引人的镜头和台词。通过节奏 escalation 和音乐高潮激发观影欲望。",
  },
  {
    id: "video-23",
    title: "反馈整合",
    content:
      "面对多个人的剪辑意见，你如何整合？",
    tags: ["反馈", "整合", "沟通"],
    difficulty: "中等",
    category: "视频剪辑师",
    sampleAnswer:
      "收集所有意见并分类，识别冲突点。与导演或负责人对齐核心方向，优先处理影响叙事和效果的问题，解释不采纳的原因。",
  },
  {
    id: "video-24",
    title: "个人风格",
    content:
      "剪辑师如何形成自己的剪辑风格？",
    tags: ["个人风格", "成长", "剪辑"],
    difficulty: "简单",
    category: "视频剪辑师",
    sampleAnswer:
      "多看多学优秀影片，分析不同剪辑师的手法。在实践中不断尝试和总结，让风格服务于内容，而非刻意追求。",
  },
  {
    id: "video-25",
    title: "职业发展",
    content:
      "你未来三年在剪辑领域的职业规划是什么？",
    tags: ["职业规划", "剪辑", "成长"],
    difficulty: "简单",
    category: "视频剪辑师",
    sampleAnswer:
      "我希望提升叙事和调色能力，参与更完整的影视项目。同时学习AI工具和新媒介形式，从执行型剪辑师成长为有导演思维的剪辑指导。",
  },
  // 新媒体运营
  {
    id: "newmedia-1",
    title: "内容选题",
    content: "如何持续产出高打开率的新媒体选题？",
    tags: ["选题", "内容策划", "用户洞察"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "建立选题库并定期复盘爆款，结合热点日历、用户评论和搜索关键词挖掘需求。标题要制造好奇或利益点，内容开头快速切入痛点。通过A/B测试和数据反馈迭代选题方向，保持更新频率和垂直度。",
  },
  {
    id: "newmedia-2",
    title: "平台算法",
    content: "你如何看待抖音、小红书等平台的推荐算法对内容运营的影响？",
    tags: ["平台算法", "推荐机制", "流量"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "推荐算法以用户停留、互动和完播率为核心指标。运营需在前几秒抓住注意力，优化封面、标题和前三秒脚本。同时了解各平台调性差异，比如小红书重图文种草，抖音重视频完播，针对性调整内容形态。",
  },
  {
    id: "newmedia-3",
    title: "账号冷启动",
    content: "从0到1搭建一个新账号，你会做哪些关键动作？",
    tags: ["起号", "冷启动", "粉丝增长"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "首先明确账号定位、目标人群和内容差异化。前20条内容集中打标签，通过固定更新时间和互动引导建立模型。利用评论区互动、合拍和话题挑战获取初始流量，分析数据找到高转粉内容后放大复制。",
  },
  {
    id: "newmedia-4",
    title: "数据指标",
    content: "新媒体运营需要关注哪些核心数据指标？",
    tags: ["数据分析", "转化率", "互动率"],
    difficulty: "简单",
    category: "新媒体运营",
    sampleAnswer:
      "核心指标包括曝光量、点击率、完播率、互动率、转粉率和转化率。不同内容目标关注的指标不同，品牌推广看重曝光和互动，带货内容更关注点击转化和ROI。定期复盘数据，找出内容优化的杠杆点。",
  },
  {
    id: "newmedia-5",
    title: "舆情应对",
    content: "账号出现负面评论或舆情危机，你如何处理？",
    tags: ["舆情", "危机公关", "用户沟通"],
    difficulty: "困难",
    category: "新媒体运营",
    sampleAnswer:
      "第一时间确认舆情规模和真实性，避免情绪化回应。对合理投诉迅速道歉并给出解决方案，对恶意攻击保留证据并依规处理。通过私信和官方声明统一口径，必要时联动公关部门。事后复盘，完善内容审核和风险预警机制。",
  },
  {
    id: "newmedia-6",
    title: "人设打造",
    content:
      "如何打造一个有记忆点的新媒体人设？",
    tags: ["人设", "IP", "记忆点"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "明确目标受众和差异化定位，提炼语言风格、视觉符号和价值观。保持内容一致性，通过固定栏目和互动强化人设认知。",
  },
  {
    id: "newmedia-7",
    title: "短视频脚本",
    content:
      "短视频脚本如何设计才能提升完播率？",
    tags: ["短视频", "脚本", "完播率"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "前3秒抓住注意力，设置悬念或冲突。中段保持节奏和信息密度，结尾引导互动或关注。多用画面语言，控制时长。",
  },
  {
    id: "newmedia-8",
    title: "直播运营",
    content:
      "新媒体直播运营需要关注哪些环节？",
    tags: ["直播", "运营", "转化"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "关注选品、脚本、预热、场控、互动和售后。通过数据分析流量来源、停留时长和转化率，持续优化直播节奏和话术。",
  },
  {
    id: "newmedia-9",
    title: "矩阵布局",
    content:
      "如何搭建新媒体矩阵实现协同效应？",
    tags: ["矩阵", "多平台", "协同"],
    difficulty: "困难",
    category: "新媒体运营",
    sampleAnswer:
      "根据平台特性分配主账号和垂直账号，统一品牌调性但差异化内容。账号间互相导流，形成内容生态和用户闭环。",
  },
  {
    id: "newmedia-10",
    title: "热点借势",
    content:
      "如何安全有效地借势热点？",
    tags: ["热点", "借势", "风险"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "快速判断热点与品牌相关性，避免敏感和灾难性话题。创作要有速度、有观点、有品牌关联，不硬蹭。",
  },
  {
    id: "newmedia-11",
    title: "用户互动",
    content:
      "如何提升评论区互动率？",
    tags: ["互动", "评论区", "运营"],
    difficulty: "简单",
    category: "新媒体运营",
    sampleAnswer:
      "在内容中设置讨论话题或提问，主动回复早期评论。用置顶评论引导方向，举办评论抽奖或挑战活动激励参与。",
  },
  {
    id: "newmedia-12",
    title: "内容矩阵",
    content:
      "同一内容如何适配不同平台？",
    tags: ["内容适配", "多平台", "效率"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "提取核心观点，按平台调性调整形式和长度。如长文拆条做短视频，视频截取金句做图文，链接回主阵地。",
  },
  {
    id: "newmedia-13",
    title: "达人合作",
    content:
      "与达人合作时如何评估效果？",
    tags: ["达人", "合作", "效果"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "评估曝光、互动、搜索指数和转化数据。不仅看粉丝量，更看互动率、内容质量和与品牌的契合度，计算综合CPM和ROI。",
  },
  {
    id: "newmedia-14",
    title: "IP变现",
    content:
      "新媒体IP有哪些常见变现路径？",
    tags: ["IP变现", "商业模式", "内容"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "包括广告、带货、知识付费、会员、线下活动和品牌联名。变现需与IP调性一致，避免过度消耗粉丝信任。",
  },
  {
    id: "newmedia-15",
    title: "内容合规",
    content:
      "新媒体内容如何规避合规风险？",
    tags: ["合规", "审核", "风险"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "熟悉广告法、平台规则和敏感词。避免虚假宣传、绝对化用语和低俗内容。建立内部审核流程，对医疗、金融等高风险内容特别谨慎。",
  },
  {
    id: "newmedia-16",
    title: "粉丝增长",
    content:
      "粉丝增长进入瓶颈期，如何突破？",
    tags: ["涨粉", "瓶颈", "突破"],
    difficulty: "困难",
    category: "新媒体运营",
    sampleAnswer:
      "分析现有粉丝画像和内容数据，尝试新形式、新话题或跨平台联动。通过活动、合作和投放获取新流量，同时提升内容质量。",
  },
  {
    id: "newmedia-17",
    title: "内容日历",
    content:
      "如何制定新媒体内容日历？",
    tags: ["内容日历", "规划", "节奏"],
    difficulty: "简单",
    category: "新媒体运营",
    sampleAnswer:
      "结合热点、品牌节点和用户活跃时间规划内容。确定更新频率、主题和负责人，预留弹性应对突发热点。",
  },
  {
    id: "newmedia-18",
    title: "用户洞察",
    content:
      "如何从评论和数据中洞察用户需求？",
    tags: ["用户洞察", "数据", "评论"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "定期整理高频评论和私信，识别用户痛点、兴趣和建议。结合阅读、点赞、收藏和转发数据，发现高潜力选题方向。",
  },
  {
    id: "newmedia-19",
    title: "AIGC应用",
    content:
      "AIGC如何辅助新媒体内容生产？",
    tags: ["AIGC", "AI", "效率"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "可用于选题灵感、标题优化、脚本初稿和图文生成。但需人工审核调性、事实和创意，避免内容同质化和版权风险。",
  },
  {
    id: "newmedia-20",
    title: "品牌合作",
    content:
      "新媒体账号接品牌广告时要注意什么？",
    tags: ["广告", "品牌合作", "合规"],
    difficulty: "简单",
    category: "新媒体运营",
    sampleAnswer:
      "选择与账号调性匹配的品牌，明确合作形式、发布时间和数据要求。标注广告，真实体验产品，维护粉丝信任。",
  },
  {
    id: "newmedia-21",
    title: "团队管理",
    content:
      "新媒体团队如何高效协作？",
    tags: ["团队", "协作", "流程"],
    difficulty: "简单",
    category: "新媒体运营",
    sampleAnswer:
      "明确选题、脚本、拍摄、剪辑和发布的分工。用协同工具管理进度，建立选题库和数据复盘机制，保持创意流动。",
  },
  {
    id: "newmedia-22",
    title: "长视频与短视频",
    content:
      "长视频和短视频在运营策略上有何不同？",
    tags: ["长视频", "短视频", "策略"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "短视频重前3秒完播和快速传播，适合获客；长视频重深度和价值，适合建立信任和粉丝粘性。需根据平台调性选择。",
  },
  {
    id: "newmedia-23",
    title: "掉粉分析",
    content:
      "账号持续掉粉，可能是什么原因？",
    tags: ["掉粉", "分析", "用户"],
    difficulty: "中等",
    category: "新媒体运营",
    sampleAnswer:
      "可能原因包括内容质量下降、更新不稳定、广告过多、人设崩塌或平台环境变化。通过数据和用户调研定位原因并调整。",
  },
  {
    id: "newmedia-24",
    title: "个人IP",
    content:
      "个人IP与企业账号运营有何区别？",
    tags: ["个人IP", "企业号", "差异"],
    difficulty: "简单",
    category: "新媒体运营",
    sampleAnswer:
      "个人IP更强调人格魅力和真实感，企业号更强调品牌一致性和商业转化。两者可互补，但需避免混淆定位。",
  },
  {
    id: "newmedia-25",
    title: "内容变现平衡",
    content:
      "如何在内容质量和商业变现间取得平衡？",
    tags: ["变现", "内容质量", "平衡"],
    difficulty: "困难",
    category: "新媒体运营",
    sampleAnswer:
      "商业内容占比不宜过高，选择与粉丝相关且有价值的产品。用优质内容维持信任，广告也要有创意和信息价值。",
  },
  // 电商运营
  {
    id: "ecommerce-1",
    title: "爆款打造",
    content: "打造一款电商爆品的完整运营思路是什么？",
    tags: ["爆款", "选品", "运营策略"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "爆款打造从选品开始，分析市场需求、竞争格局和供应链能力。通过测款获取点击和转化数据，聚焦潜力款加大推广。优化主图、详情页和评价管理，结合限时优惠、KOL种草和广告投放放大流量，持续监控ROI和库存周转。",
  },
  {
    id: "ecommerce-2",
    title: "流量获取",
    content: "如何平衡免费流量与付费流量的投入？",
    tags: ["流量", "SEO", "广告投放"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "免费流量通过优化标题关键词、主图点击率和内容种草提升；付费流量通过直通车、钻展和达人投放精准获客。两者应形成互补：初期付费流量测款和打标签，中后期依靠搜索排名和复购降低付费依赖，保持健康利润。",
  },
  {
    id: "ecommerce-3",
    title: "转化率优化",
    content: "商品详情页如何优化以提升转化率？",
    tags: ["转化率", "详情页", "用户体验"],
    difficulty: "简单",
    category: "电商运营",
    sampleAnswer:
      "详情页前3屏要突出核心卖点和信任背书，使用场景图和短视频展示使用效果。设置清晰的促销信息、尺码参数和售后保障。评价区维护真实好评，减少用户决策阻力。通过热力图和A/B测试持续优化页面结构。",
  },
  {
    id: "ecommerce-4",
    title: "大促活动",
    content: "双十一等大促活动，你会如何做全链路规划？",
    tags: ["大促", "活动策划", "供应链"],
    difficulty: "困难",
    category: "电商运营",
    sampleAnswer:
      "大促分为预热、爆发和返场三个阶段。前期制定目标、选品、备货和营销节奏；中期实时监控流量、转化和库存，灵活调整投放；后期处理售后、催付和复盘。需与供应链、客服和财务紧密协同，确保履约能力和利润率。",
  },
  {
    id: "ecommerce-5",
    title: "用户复购",
    content: "如何提升老客户的复购率和LTV？",
    tags: ["复购", "会员运营", "LTV"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "建立会员体系和积分激励，定期推送个性化优惠和上新提醒。通过包裹卡、私域社群和短信触达提升互动。分析用户购买周期，在合适时机触发复购活动。同时优化产品质量和服务体验，让用户形成品牌忠诚度。",
  },
  {
    id: "ecommerce-6",
    title: "选品逻辑",
    content:
      "电商选品时主要看哪些指标？",
    tags: ["选品", "市场", "数据"],
    difficulty: "简单",
    category: "电商运营",
    sampleAnswer:
      "看市场需求、竞争程度、利润空间、供应链稳定性和复购率。结合店铺定位和目标人群，选择有差异化或价格优势的品类。",
  },
  {
    id: "ecommerce-7",
    title: "直播运营",
    content:
      "如何做好一场电商直播？",
    tags: ["直播", "带货", "运营"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "提前选品、排品和准备脚本，做好预热引流。直播中控场、促单和互动，结束后复盘流量、转化和客单价数据。",
  },
  {
    id: "ecommerce-8",
    title: "竞品监控",
    content:
      "如何监控竞品并快速响应？",
    tags: ["竞品", "监控", "策略"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "跟踪竞品价格、主图、活动、销量和评价。分析其促销节奏和流量来源，及时调整自身定价、推广和差异化卖点。",
  },
  {
    id: "ecommerce-9",
    title: "评价管理",
    content:
      "如何应对中差评并维护店铺评分？",
    tags: ["评价", "评分", "客服"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "主动联系客户了解原因，合理诉求及时补偿或退换。改进产品和服务问题，鼓励满意客户留评，对恶意差评申诉处理。",
  },
  {
    id: "ecommerce-10",
    title: "私域电商",
    content:
      "电商如何做私域沉淀和复购？",
    tags: ["私域", "复购", "用户运营"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "通过包裹卡、客服和直播引导加企微或社群。提供专属优惠、新品预告和会员服务，提升复购率和LTV。",
  },
  {
    id: "ecommerce-11",
    title: "内容电商",
    content:
      "内容电商与传统电商运营有何不同？",
    tags: ["内容电商", "种草", "运营"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "内容电商通过短视频、图文和直播种草激发需求，重内容创意和达人合作。传统电商更多依赖搜索和货架流量，重商品和转化。",
  },
  {
    id: "ecommerce-12",
    title: "全渠道运营",
    content:
      "如何布局多平台电商运营？",
    tags: ["全渠道", "多平台", "布局"],
    difficulty: "困难",
    category: "电商运营",
    sampleAnswer:
      "根据各平台用户特点调整商品、价格和推广策略。统一库存和会员数据，避免渠道冲突，实现线上线下相互引流。",
  },
  {
    id: "ecommerce-13",
    title: "跨境运营",
    content:
      "跨境电商运营需要关注哪些问题？",
    tags: ["跨境", "合规", "物流"],
    difficulty: "困难",
    category: "电商运营",
    sampleAnswer:
      "关注目标市场法规、税务、物流和支付。做好本地化 Listing、客服和售后，管理汇率和库存风险，合规经营。",
  },
  {
    id: "ecommerce-14",
    title: "数据分析",
    content:
      "电商运营日常需要分析哪些数据？",
    tags: ["数据分析", "电商", "指标"],
    difficulty: "简单",
    category: "电商运营",
    sampleAnswer:
      "分析流量、点击率、转化率、客单价、ROI、退款率、复购率和库存周转。通过数据定位问题并优化运营动作。",
  },
  {
    id: "ecommerce-15",
    title: "价格战",
    content:
      "面对激烈价格战，你如何保持利润？",
    tags: ["价格战", "利润", "竞争"],
    difficulty: "困难",
    category: "电商运营",
    sampleAnswer:
      "避免纯低价竞争，通过差异化卖点、组合销售、会员权益和服务提升附加值。优化供应链降低成本，聚焦高利润款。",
  },
  {
    id: "ecommerce-16",
    title: "客服培训",
    content:
      "如何培训客服提升询单转化率？",
    tags: ["客服", "转化", "培训"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "培训产品知识、话术和促单技巧，建立常见问题库。通过质检和数据分析发现薄弱点，用优秀案例和角色扮演持续提升。",
  },
  {
    id: "ecommerce-17",
    title: "新品上架",
    content:
      "新品上架后如何快速获取流量和销量？",
    tags: ["新品", "流量", "冷启动"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "优化标题、主图和详情页，通过老客户、社群和直通车测款。利用平台新品扶持和活动资源，积累基础销量和评价。",
  },
  {
    id: "ecommerce-18",
    title: "库存管理",
    content:
      "电商如何做好库存管理？",
    tags: ["库存", "供应链", "周转"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "根据销售预测和补货周期设定安全库存，利用ERP系统监控。对大促提前备货，对滞销品及时清仓，降低资金占用和缺货风险。",
  },
  {
    id: "ecommerce-19",
    title: "平台规则",
    content:
      "如何应对电商平台规则变化？",
    tags: ["平台规则", "合规", "应变"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "持续关注平台公告和行业动态，评估规则变化对店铺的影响。及时调整运营策略，避免违规扣分，必要时与平台小二沟通。",
  },
  {
    id: "ecommerce-20",
    title: "会员运营",
    content:
      "如何设计电商会员体系提升忠诚度？",
    tags: ["会员", "忠诚度", "权益"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "设计等级、积分和专属权益，如生日礼、优先购和专享折扣。通过会员日、积分兑换和专属客服增强粘性。",
  },
  {
    id: "ecommerce-21",
    title: "视觉优化",
    content:
      "电商产品主图和详情页如何优化？",
    tags: ["视觉", "主图", "详情页"],
    difficulty: "简单",
    category: "电商运营",
    sampleAnswer:
      "主图突出卖点、场景和差异化，详情页按用户决策逻辑排版。多用短视频和买家秀，A/B测试找到高转化版本。",
  },
  {
    id: "ecommerce-22",
    title: "团队管理",
    content:
      "电商运营团队如何分工协作？",
    tags: ["团队", "分工", "管理"],
    difficulty: "简单",
    category: "电商运营",
    sampleAnswer:
      "可按平台、品类或职能分工，如推广、内容、客服和供应链。明确目标和数据看板，定期复盘并共享信息。",
  },
  {
    id: "ecommerce-23",
    title: "投放优化",
    content:
      "如何优化付费投放的ROI？",
    tags: ["投放", "ROI", "优化"],
    difficulty: "困难",
    category: "电商运营",
    sampleAnswer:
      "优化人群定向、创意素材和落地页，提高点击和转化。根据数据调整预算分配，淘汰低效计划，放大高ROI计划。",
  },
  {
    id: "ecommerce-24",
    title: "趋势判断",
    content:
      "如何判断一个品类是否有潜力？",
    tags: ["趋势", "品类", "判断"],
    difficulty: "中等",
    category: "电商运营",
    sampleAnswer:
      "看搜索热度、社媒讨论、竞品增长和供应链成熟度。结合季节性和消费趋势，在小范围测试后决定是否加大投入。",
  },
  {
    id: "ecommerce-25",
    title: "大促复盘",
    content:
      "大促结束后应从哪些维度复盘？",
    tags: ["大促", "复盘", "数据"],
    difficulty: "简单",
    category: "电商运营",
    sampleAnswer:
      "复盘销售额、流量、转化、客单价、库存和利润率。分析各渠道贡献和活动效果，总结执行问题并优化下次大促。",
  },
  // 品牌公关
  {
    id: "pr-1",
    title: "品牌定位",
    content: "如何为一个新品牌制定差异化的品牌定位？",
    tags: ["品牌定位", "差异化", "传播"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "通过行业研究和用户洞察找到市场空白和情感共鸣点。明确目标人群、核心价值和差异化主张，用一句话定位语凝练表达。围绕定位设计品牌故事、视觉识别和传播语调，在所有触点保持一致，逐步占领用户心智。",
  },
  {
    id: "pr-2",
    title: "公关稿件",
    content: "撰写新闻稿时如何兼顾媒体价值和品牌信息？",
    tags: ["新闻稿", "媒体关系", "内容"],
    difficulty: "简单",
    category: "品牌公关",
    sampleAnswer:
      "新闻稿要以真实、有价值的事件为核心，突出新闻点和社会意义，避免过度广告化。在事实陈述中自然融入品牌定位和核心数据，提供高清图片和采访便利。尊重媒体调性，帮助记者快速成稿。",
  },
  {
    id: "pr-3",
    title: "危机公关",
    content: "公司出现负面舆情，你的危机公关处理流程是什么？",
    tags: ["危机公关", "舆情", "危机处理"],
    difficulty: "困难",
    category: "品牌公关",
    sampleAnswer:
      "黄金4小时内成立危机小组，研判舆情性质和影响。对内统一口径，对外发布诚恳声明并公布处理措施。持续监测舆情走势，主动回应关切，必要时邀请第三方背书。事后复盘，完善风险预警和发言人制度。",
  },
  {
    id: "pr-4",
    title: "KOL合作",
    content: "如何筛选和评估KOL的合作效果？",
    tags: ["KOL", "媒介", "效果评估"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "筛选时关注粉丝画像与品牌受众的匹配度、内容质量、互动率和过往口碑。合作中明确Brief和授权边界，避免虚假宣传。评估维度包括曝光、互动、转化、舆情反馈和长尾搜索量，用CPM和CPE综合衡量。",
  },
  {
    id: "pr-5",
    title: "品牌活动",
    content: "策划一场品牌发布会需要把控哪些关键环节？",
    tags: ["发布会", "活动策划", "传播"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "关键环节包括主题策划、嘉宾邀约、场地搭建、流程彩排、媒体接待、内容传播和应急预案。发布会不仅是现场活动，更要设计前置预热和二次传播素材，通过直播、短视频和媒体报道扩大影响力，并同步监测舆情。",
  },
  {
    id: "pr-6",
    title: "品牌定位",
    content:
      "如何为品牌找到清晰的定位？",
    tags: ["品牌定位", "差异化", "用户心智"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "分析市场、竞品和目标受众，找到未被满足的需求和品牌可占据的独特价值。用简洁语言概括定位，并贯穿所有传播触点。",
  },
  {
    id: "pr-7",
    title: "传播策略",
    content:
      "制定年度品牌传播策略需要考虑哪些因素？",
    tags: ["传播策略", "年度规划", "品牌"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "结合业务目标、品牌阶段、预算和受众媒介习惯。规划核心主题、关键节点、渠道组合和KPI，保持内容一致性和节奏感。",
  },
  {
    id: "pr-8",
    title: "媒体关系",
    content:
      "如何建立和维护媒体关系？",
    tags: ["媒体关系", "传播", "资源"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "了解不同媒体定位和记者关注点，提供有价值的新闻素材和独家内容。长期保持沟通，尊重记者工作节奏，建立互信。",
  },
  {
    id: "pr-9",
    title: "舆情监测",
    content:
      "企业如何做好日常舆情监测？",
    tags: ["舆情监测", "预警", "危机"],
    difficulty: "简单",
    category: "品牌公关",
    sampleAnswer:
      "利用舆情工具监控品牌、产品和行业关键词，设置预警阈值。定期输出舆情报告，对负面信息快速研判并响应。",
  },
  {
    id: "pr-10",
    title: "危机公关",
    content:
      "产品出现安全事故，公关团队如何应对？",
    tags: ["危机公关", "产品安全", "应对"],
    difficulty: "困难",
    category: "品牌公关",
    sampleAnswer:
      "第一时间成立危机小组，核实事实并统一口径。向公众真诚道歉、说明措施和进展，配合监管调查，持续修复信任。",
  },
  {
    id: "pr-11",
    title: "事件营销",
    content:
      "如何策划有话题性的事件营销？",
    tags: ["事件营销", "话题", "创意"],
    difficulty: "困难",
    category: "品牌公关",
    sampleAnswer:
      "找到品牌与用户情感的连接点，设计有冲突性或参与感的创意。选择合适时机和渠道释放，预埋二次传播路径并评估风险。",
  },
  {
    id: "pr-12",
    title: "KOL合作",
    content:
      "品牌如何选择合适的KOL进行合作？",
    tags: ["KOL", "达人", "品牌合作"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "考察KOL的粉丝画像、内容调性、互动数据和商业信誉。选择与品牌匹配、能真实种草而非单纯曝光的合作对象。",
  },
  {
    id: "pr-13",
    title: "企业社会责任",
    content:
      "企业如何做好CSR传播？",
    tags: ["CSR", "社会责任", "品牌"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "选择与业务相关、能长期投入的公益领域，注重实际成效而非口号。用真实故事和数据呈现，避免过度营销化。",
  },
  {
    id: "pr-14",
    title: "新闻发言人",
    content:
      "新闻发言人应具备哪些能力？",
    tags: ["发言人", "媒体", "沟通"],
    difficulty: "简单",
    category: "品牌公关",
    sampleAnswer:
      "需具备清晰的表达、应变能力和对业务的深度理解。能准确传递信息、控制节奏，在敏感问题上保持冷静和专业。",
  },
  {
    id: "pr-15",
    title: "品牌焕新",
    content:
      "品牌焕新传播如何既有声量又避免老用户流失？",
    tags: ["品牌焕新", "传播", "用户"],
    difficulty: "困难",
    category: "品牌公关",
    sampleAnswer:
      "提前与核心用户沟通焕新原因，保留品牌记忆点。通过故事化传播解释新价值，分阶段推出并收集反馈，让用户参与共创。",
  },
  {
    id: "pr-16",
    title: "公关效果",
    content:
      "如何评估公关传播的效果？",
    tags: ["效果评估", "公关", "指标"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "从声量、Tone值、核心信息传达、媒体质量、搜索指数和舆情变化等维度评估。长期看品牌认知、美誉度和业务影响。",
  },
  {
    id: "pr-17",
    title: "跨界营销",
    content:
      "品牌跨界营销成功的关键是什么？",
    tags: ["跨界", "营销", "品牌"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "关键在于品牌调性契合、目标用户重叠和创意有话题。双方资源投入对等，传播节奏协同，给用户带来新鲜感和价值感。",
  },
  {
    id: "pr-18",
    title: "内部沟通",
    content:
      "公关危机时如何做好内部沟通？",
    tags: ["内部沟通", "危机", "员工"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "及时向员工说明情况和应对措施，避免谣言传播。统一对外口径，鼓励员工传递正面信息，稳定团队情绪。",
  },
  {
    id: "pr-19",
    title: "行业标准",
    content:
      "如何参与行业标准或白皮书制定以提升品牌话语权？",
    tags: ["行业标准", "话语权", "B2B"],
    difficulty: "困难",
    category: "品牌公关",
    sampleAnswer:
      "联合行业协会、研究机构和头部企业，输出专业研究成果。通过白皮书、论坛和媒体报道建立思想领导力，影响行业认知。",
  },
  {
    id: "pr-20",
    title: "负面评论",
    content:
      "社交媒体上出现大量负面评论，你如何处理？",
    tags: ["负面评论", "社媒", "应对"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "区分真实投诉、误解和恶意攻击。对真实问题快速回应并解决，对误解澄清说明，对恶意攻击保留证据依规处理。",
  },
  {
    id: "pr-21",
    title: "品牌联名",
    content:
      "品牌联名有哪些常见风险？如何规避？",
    tags: ["联名", "风险", "品牌"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "风险包括调性不符、法律纠纷和一方负面事件波及。需做好尽职调查，明确权责和授权范围，制定危机预案。",
  },
  {
    id: "pr-22",
    title: "数字化公关",
    content:
      "数字化时代公关工作有哪些变化？",
    tags: ["数字化", "公关", "传播"],
    difficulty: "中等",
    category: "品牌公关",
    sampleAnswer:
      "传播渠道更加多元和即时，数据和算法影响传播效果。公关需具备数据分析、内容创作和舆情快速响应能力。",
  },
  {
    id: "pr-23",
    title: "声誉管理",
    content:
      "企业声誉管理的核心是什么？",
    tags: ["声誉", "品牌", "管理"],
    difficulty: "简单",
    category: "品牌公关",
    sampleAnswer:
      "核心是长期一致地践行承诺，提供优质产品和服务。建立信任需要时间，但破坏可能在一瞬间，需持续维护和快速修复。",
  },
  {
    id: "pr-24",
    title: "投资者关系",
    content:
      "上市公司如何做好投资者关系？",
    tags: ["IR", "投资者", "披露"],
    difficulty: "困难",
    category: "品牌公关",
    sampleAnswer:
      "确保信息披露真实、准确、完整、及时。通过业绩说明会、路演和日常沟通传递价值，维护与分析师和机构投资者的信任。",
  },
  {
    id: "pr-25",
    title: "公关职业",
    content:
      "你认为公关人最核心的能力是什么？",
    tags: ["公关", "能力", "职业"],
    difficulty: "简单",
    category: "品牌公关",
    sampleAnswer:
      "我认为是洞察力和沟通力：洞察公众情绪和商业目标，用合适的内容和渠道建立品牌与公众之间的信任关系。",
  },
  // 商务拓展
  {
    id: "bd-1",
    title: "客户挖掘",
    content: "如何精准挖掘并筛选高潜力的合作客户？",
    tags: ["客户开发", "商机", "筛选"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "先明确合作目标和理想客户画像，通过行业报告、工商信息、竞品合作和展会线索建立名单。筛选时评估客户业务匹配度、预算规模、决策链长度和合作意愿。优先跟进能带来标杆效应或战略协同的客户。",
  },
  {
    id: "bd-2",
    title: "合作谈判",
    content: "商务谈判中如何争取有利条款同时维护合作关系？",
    tags: ["谈判", "合作", "商务"],
    difficulty: "困难",
    category: "商务拓展",
    sampleAnswer:
      "谈判前充分准备双方诉求和底线，采用利益交换而非零和博弈。倾听对方顾虑，用数据和案例证明合作价值。在价格、账期、exclusivity等条款上寻求平衡，必要时引入分期试点或阶梯分成，确保共赢并签署清晰协议。",
  },
  {
    id: "bd-3",
    title: "资源整合",
    content: "请举例说明你整合内外部资源达成合作的经历。",
    tags: ["资源整合", "案例", "协作"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "我曾推动与一家银行联名营销。内部协调产品、法务和运营支持，外部撬动银行渠道和客户资源。通过共同承担成本、共享权益，实现了双方品牌曝光和用户增长，当月新增用户提升25%，合作后续续约两年。",
  },
  {
    id: "bd-4",
    title: "渠道拓展",
    content: "拓展新渠道时如何评估ROI和优先级？",
    tags: ["渠道", "ROI", "优先级"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "评估维度包括获客成本、用户质量、覆盖规模、合作难度和战略契合度。通过小规模试点测算实际转化和LTV，再决定是否加大投入。优先选择投入产出比高、可持续运营且与品牌定位匹配的渠道。",
  },
  {
    id: "bd-5",
    title: "合作复盘",
    content: "合作完成后，你会从哪些维度进行复盘？",
    tags: ["复盘", "数据分析", "关系维护"],
    difficulty: "简单",
    category: "商务拓展",
    sampleAnswer:
      "复盘包括目标达成率、投入产出、合作流程顺畅度、双方满意度和可复制性。通过数据和合作方反馈总结经验，沉淀为SOP和案例库。及时致谢并探讨下一阶段合作，维护长期伙伴关系。",
  },
  {
    id: "bd-6",
    title: "BD与销售区别",
    content:
      "商务拓展与销售的核心区别是什么？",
    tags: ["BD", "销售", "区别"],
    difficulty: "简单",
    category: "商务拓展",
    sampleAnswer:
      "BD侧重战略合作、生态建设和长期价值，交易周期长、决策复杂；销售侧重产品成交和业绩达成。BD为销售创造机会，销售把机会变现。",
  },
  {
    id: "bd-7",
    title: "合作伙伴筛选",
    content:
      "如何筛选合适的战略合作伙伴？",
    tags: ["合作伙伴", "筛选", "战略"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "评估对方的行业地位、用户画像契合度、资源互补性和合作意愿。考察其商业信誉和长期稳定性，确保合作能实现1+1>2。",
  },
  {
    id: "bd-8",
    title: "谈判筹码",
    content:
      "商务谈判中如何准备和运用筹码？",
    tags: ["谈判", "筹码", "策略"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "明确己方核心诉求和底线，梳理资源、数据和案例等筹码。了解对方需求，设计互惠方案，用交换而非让步达成合作。",
  },
  {
    id: "bd-9",
    title: "渠道拓展",
    content:
      "如何拓展并管理渠道合作伙伴？",
    tags: ["渠道", "拓展", "管理"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "制定渠道政策和激励机制，招募有客户资源和能力的伙伴。提供培训、物料和线索支持，定期评估产出并优化渠道结构。",
  },
  {
    id: "bd-10",
    title: "生态建设",
    content:
      "平台型企业如何构建商业生态？",
    tags: ["生态", "平台", "战略"],
    difficulty: "困难",
    category: "商务拓展",
    sampleAnswer:
      "明确生态定位和核心能力，吸引开发者、服务商和用户加入。制定分成规则和合作标准，提供工具和支持，形成网络效应。",
  },
  {
    id: "bd-11",
    title: "异业合作",
    content:
      "如何策划一次成功的异业合作？",
    tags: ["异业合作", "整合", "创新"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "找到双方用户重叠点和互补资源，设计共赢的合作形式和权益。明确分工、目标和数据追踪方式，联合传播放大效果。",
  },
  {
    id: "bd-12",
    title: "BD目标",
    content:
      "商务拓展的KPI应如何设定？",
    tags: ["KPI", "目标", "考核"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "可包括合作数量、合作带来的收入/流量、战略项目落地和生态影响力。结合长期价值与短期产出，避免只看签约数量。",
  },
  {
    id: "bd-13",
    title: "关系维护",
    content:
      "如何维护与重要合作伙伴的长期关系？",
    tags: ["关系维护", "合作", "信任"],
    difficulty: "简单",
    category: "商务拓展",
    sampleAnswer:
      "定期高层互访和业务复盘，主动分享行业洞察和资源。及时解决合作中的问题，寻找新合作机会，把单次合作变成长期伙伴关系。",
  },
  {
    id: "bd-14",
    title: "合同谈判",
    content:
      "BD在合同谈判中应关注哪些条款？",
    tags: ["合同", "谈判", "风险"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "关注合作范围、权责划分、分成结算、知识产权、保密、违约责任和退出机制。必要时请法务和财务参与审核。",
  },
  {
    id: "bd-15",
    title: "行业深耕",
    content:
      "进入一个新行业做BD，如何快速建立人脉？",
    tags: ["行业", "人脉", "BD"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "参加行业会议和活动，加入行业协会和社群。通过现有客户转介绍，输出专业内容建立影响力，逐步积累关键人脉。",
  },
  {
    id: "bd-16",
    title: "战略合作",
    content:
      "如何推动从单次项目合作到战略合作？",
    tags: ["战略合作", "升级", "价值"],
    difficulty: "困难",
    category: "商务拓展",
    sampleAnswer:
      "先通过试点项目证明价值，建立信任。逐步扩大合作范围，共同制定长期目标和联合方案，争取高层支持和资源投入。",
  },
  {
    id: "bd-17",
    title: "BD工具",
    content:
      "商务拓展常用哪些工具和系统？",
    tags: ["工具", "CRM", "效率"],
    difficulty: "简单",
    category: "商务拓展",
    sampleAnswer:
      "常用CRM管理合作线索和进度，用会议和文档工具协同。数据分析工具评估合作效果，知识库沉淀合作方案和行业信息。",
  },
  {
    id: "bd-18",
    title: "政府关系",
    content:
      "企业在商务拓展中如何维护政府关系？",
    tags: ["政府关系", "合规", "资源"],
    difficulty: "困难",
    category: "商务拓展",
    sampleAnswer:
      "遵守法规，积极参与政府项目和产业政策对接。保持透明沟通，及时报告发展情况，争取政策支持但避免不当利益输送。",
  },
  {
    id: "bd-19",
    title: "跨国合作",
    content:
      "跨国商务拓展需要注意什么？",
    tags: ["跨国", "本地化", "合规"],
    difficulty: "困难",
    category: "商务拓展",
    sampleAnswer:
      "了解目标市场法规、文化和商业习惯，尊重当地合规要求。建立本地团队或伙伴，注意时差、语言和合同法律适用问题。",
  },
  {
    id: "bd-20",
    title: "创新业务",
    content:
      "如何评估和推进创新业务合作？",
    tags: ["创新业务", "评估", "风险"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "评估市场机会、资源匹配度和战略价值。通过小范围试点验证模式，控制风险敞口，成功后快速复制放大。",
  },
  {
    id: "bd-21",
    title: "危机合作",
    content:
      "合作过程中出现重大分歧，如何处理？",
    tags: ["分歧", "危机", "沟通"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "回到合作协议和共同目标，客观分析分歧原因。通过高层对话寻求解决方案，必要时调整合作范围或终止合作并妥善处理善后。",
  },
  {
    id: "bd-22",
    title: "资源整合",
    content:
      "BD如何整合内外部资源推动项目？",
    tags: ["资源整合", "项目", "协同"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "明确项目所需资源，协调内部产品、运营和法务支持。撬动合作伙伴的客户、渠道和品牌资源，形成资源合力。",
  },
  {
    id: "bd-23",
    title: "市场洞察",
    content:
      "商务拓展需要关注哪些市场信息？",
    tags: ["市场洞察", "竞争", "机会"],
    difficulty: "简单",
    category: "商务拓展",
    sampleAnswer:
      "关注行业趋势、政策法规、竞品动态和客户需求变化。识别潜在合作机会和威胁，为战略决策提供输入。",
  },
  {
    id: "bd-24",
    title: "BD职业",
    content:
      "你认为优秀BD人员应具备哪些素质？",
    tags: ["素质", "BD", "能力"],
    difficulty: "简单",
    category: "商务拓展",
    sampleAnswer:
      "需要战略思维、商业敏感、沟通谈判和项目管理能力。同时要有韧性和人脉积累，能在复杂环境中推动合作落地。",
  },
  {
    id: "bd-25",
    title: "数据复盘",
    content:
      "合作结束后如何做数据化复盘？",
    tags: ["复盘", "数据", "合作"],
    difficulty: "中等",
    category: "商务拓展",
    sampleAnswer:
      "对比合作目标和实际产出，分析流量、收入、用户和品牌指标。总结合作模式和经验教训，优化后续合作策略。",
  },
  // 财务会计
  {
    id: "finance-1",
    title: "财务报表",
    content: "请简述三大财务报表之间的勾稽关系。",
    tags: ["财务报表", "勾稽关系", "会计基础"],
    difficulty: "简单",
    category: "财务会计",
    sampleAnswer:
      "利润表反映经营成果，净利润会进入资产负债表的所有者权益中。现金流量表以现金为基础，与资产负债表中的货币资金变动对应。三张报表通过未分配利润、货币资金等科目相互勾稽，共同描绘企业财务状况。",
  },
  {
    id: "finance-2",
    title: "成本管控",
    content: "你如何通过财务分析支持业务部门降本增效？",
    tags: ["成本管理", "财务分析", "业务支持"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "我会拆解成本结构，识别变动成本与固定成本，找出占比较高或异常波动的科目。通过同比、环比和标杆对比定位浪费点，配合业务制定采购议价、库存优化和费用预算控制方案，并跟踪执行效果。",
  },
  {
    id: "finance-3",
    title: "税务筹划",
    content: "企业在合规前提下可以进行哪些税务筹划？",
    tags: ["税务", "合规", "筹划"],
    difficulty: "困难",
    category: "财务会计",
    sampleAnswer:
      "税务筹划需建立在真实业务和合规基础上，包括合理选择纳税人身份、利用税收优惠政策、优化业务架构、规范关联交易定价和费用税前扣除。所有筹划应有商业实质，避免被认定为偷逃税，并保持与税务机关的沟通。",
  },
  {
    id: "finance-4",
    title: "费用审核",
    content: "日常费用报销审核中你重点关注哪些风险点？",
    tags: ["费用审核", "内控", "风险"],
    difficulty: "简单",
    category: "财务会计",
    sampleAnswer:
      "重点关注发票真实性、费用归属期间、审批权限、预算额度、业务相关性和重复报销。对大额或异常费用要求补充说明和证明材料。通过OCR识别和系统规则提升审核效率，同时防范虚假报销和税务风险。",
  },
  {
    id: "finance-5",
    title: "预算管理",
    content: "如何编制年度预算并监控执行偏差？",
    tags: ["预算", "预算管理", "监控"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "年度预算应基于战略目标、历史数据和市场预测，采用自上而下和自下而上结合的方式编制。分解到月度和责任部门后，通过滚动预测和差异分析监控执行，对重大偏差及时预警并调整资源配置。",
  },
  {
    id: "finance-6",
    title: "现金流管理",
    content:
      "企业如何加强现金流管理避免资金链断裂？",
    tags: ["现金流", "资金", "风险管理"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "建立现金流预测模型，加强应收账款催收和存货周转。合理安排资本支出和融资，保留安全现金储备，监控关键现金流指标。",
  },
  {
    id: "finance-7",
    title: "财务分析",
    content:
      "常用的财务分析方法有哪些？",
    tags: ["财务分析", "比率", "杜邦"],
    difficulty: "简单",
    category: "财务会计",
    sampleAnswer:
      "包括比率分析、趋势分析、结构分析和杜邦分析。通过偿债、营运、盈利和成长能力指标综合评价企业财务状况。",
  },
  {
    id: "finance-8",
    title: "内部控制",
    content:
      "如何建立有效的内部控制体系？",
    tags: ["内控", "风险", "合规"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "识别关键业务流程和风险点，建立不相容职务分离、授权审批和资产保护等控制。定期测试有效性并及时整改缺陷。",
  },
  {
    id: "finance-9",
    title: "新会计准则",
    content:
      "新收入准则对财务报表有何影响？",
    tags: ["会计准则", "收入确认", "影响"],
    difficulty: "困难",
    category: "财务会计",
    sampleAnswer:
      "新收入准则按履约义务确认收入，可能改变确认时点和金额。对建筑、软件和零售等行业影响较大，需重新评估合同条款和系统。",
  },
  {
    id: "finance-10",
    title: "审计配合",
    content:
      "年审期间财务如何配合外部审计？",
    tags: ["审计", "年审", "配合"],
    difficulty: "简单",
    category: "财务会计",
    sampleAnswer:
      "提前准备账簿、凭证、合同和银行对账单等资料。及时回复审计问题，对差异主动解释，确保审计顺利和报表按时披露。",
  },
  {
    id: "finance-11",
    title: "财务数字化",
    content:
      "财务数字化转型有哪些典型应用场景？",
    tags: ["财务数字化", "RPA", "共享中心"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "包括电子发票、RPA自动对账、费用报销系统、财务共享中心和智能分析。目标是提升效率、降低差错并支持决策。",
  },
  {
    id: "finance-12",
    title: "投融资决策",
    content:
      "如何评估一个投资项目的财务可行性？",
    tags: ["投资", "NPV", "可行性"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "预测项目现金流，计算NPV、IRR和投资回收期。考虑风险调整折现率，进行敏感性分析，综合判断项目是否创造价值。",
  },
  {
    id: "finance-13",
    title: "资金管理",
    content:
      "集团企业如何优化资金集中管理？",
    tags: ["资金集中", "集团", "效率"],
    difficulty: "困难",
    category: "财务会计",
    sampleAnswer:
      "建立资金池或财务公司，统一归集和调配资金。优化内部结算和融资结构，降低资金成本和沉淀，加强全球资金监控。",
  },
  {
    id: "finance-14",
    title: "成本核算",
    content:
      "制造业成本核算有哪些常用方法？",
    tags: ["成本核算", "制造", "方法"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "常用品种法、分批法和分步法。根据生产特点选择，准确归集直接材料、人工和制造费用，为定价和降本提供依据。",
  },
  {
    id: "finance-15",
    title: "财务合规",
    content:
      "财务人员如何防范职业风险？",
    tags: ["合规", "职业风险", "职业道德"],
    difficulty: "简单",
    category: "财务会计",
    sampleAnswer:
      "坚持准则和职业道德，拒绝做假账和违规操作。保留完整工作记录，对异常交易保持警觉，必要时向上级或监管机构报告。",
  },
  {
    id: "finance-16",
    title: "业财融合",
    content:
      "财务如何从事后核算走向业务伙伴？",
    tags: ["业财融合", "财务BP", "价值"],
    difficulty: "困难",
    category: "财务会计",
    sampleAnswer:
      "财务主动参与业务决策，提供预算、分析和风险评估。用业务语言沟通，建立共享指标，从核算型财务转向价值创造型财务。",
  },
  {
    id: "finance-17",
    title: "税务风险",
    content:
      "企业常见税务风险有哪些？如何防范？",
    tags: ["税务风险", "合规", "筹划"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "常见风险包括虚开发票、收入确认不当和关联交易定价不合理。防范需完善税务内控、加强培训、定期自查和与税务机关沟通。",
  },
  {
    id: "finance-18",
    title: "财务共享",
    content:
      "建设财务共享中心有哪些利弊？",
    tags: ["共享中心", "效率", "转型"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "利在于标准化、规模效应和降低成本；弊在于初期投入大、对系统要求高、可能影响业务响应。适合业务标准化程度高的企业。",
  },
  {
    id: "finance-19",
    title: "财务报表分析",
    content:
      "如何通过财务报表识别企业潜在风险？",
    tags: ["报表分析", "风险", "预警"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "关注异常科目、大幅波动、关联交易和现金流与利润背离。结合行业特点和审计意见，识别虚增收入、资金占用等风险信号。",
  },
  {
    id: "finance-20",
    title: "费用管控",
    content:
      "销售费用高企，如何进行有效管控？",
    tags: ["费用管控", "销售费用", "预算"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "拆解费用结构，分析投入产出。建立预算和审批制度，优化渠道和促销策略，通过费效比考核引导费用合理使用。",
  },
  {
    id: "finance-21",
    title: "财务职业规划",
    content:
      "你未来三年的财务职业发展规划是什么？",
    tags: ["职业规划", "成长", "财务"],
    difficulty: "简单",
    category: "财务会计",
    sampleAnswer:
      "我希望深化财务分析和业财融合能力，考取相关专业资格，逐步从核算岗位转向财务BP或管理会计岗位，参与业务决策。",
  },
  {
    id: "finance-22",
    title: "汇率风险",
    content:
      "外贸企业如何管理汇率波动风险？",
    tags: ["汇率", "风险", "套期保值"],
    difficulty: "困难",
    category: "财务会计",
    sampleAnswer:
      "可采用自然对冲、远期结售汇、期权等金融工具。选择合适计价货币，优化收付款周期，建立汇率风险监控机制。",
  },
  {
    id: "finance-23",
    title: "财务信息化",
    content:
      "ERP实施中财务模块应注意什么？",
    tags: ["ERP", "信息化", "实施"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "明确业务需求和流程，做好科目、客商和项目等主数据规划。加强测试和培训，确保上线后月结和报表稳定运行。",
  },
  {
    id: "finance-24",
    title: "资产减值",
    content:
      "何时需要计提资产减值准备？",
    tags: ["减值", "资产", "准则"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "当资产存在减值迹象，如市价大幅下跌、技术陈旧或经营环境恶化时，需进行减值测试并计提准备，避免资产高估。",
  },
  {
    id: "finance-25",
    title: "预算差异",
    content:
      "预算执行出现重大差异，如何处理？",
    tags: ["预算", "差异分析", "控制"],
    difficulty: "中等",
    category: "财务会计",
    sampleAnswer:
      "分析差异原因是预测偏差、执行问题还是外部环境变化。区分可控与不可控因素，制定纠偏措施并调整后续预算或预测。",
  },
  // 咨询顾问
  {
    id: "consultant-1",
    title: "问题拆解",
    content: "面对一个模糊的商业问题，你会如何结构化拆解？",
    tags: ["结构化思维", "问题拆解", "MECE"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "先用访谈和数据界定问题边界，再采用MECE原则将问题分解为互斥且穷尽的子问题。例如利润下降可拆为收入下降和成本上升，继续下钻到量价、客户结构、费用科目等。优先验证对结果影响最大的分支。",
  },
  {
    id: "consultant-2",
    title: "行业研究",
    content: "进入一个陌生行业做项目，你会如何快速建立认知？",
    tags: ["行业研究", "快速学习", "访谈"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "我会先阅读行业报告、券商研究和头部企业财报，建立产业链和价值链框架。再访谈行业专家和一线人员，了解竞争格局、关键成功因素和痛点。将信息整理为假设树，通过数据和案例不断验证和修正。",
  },
  {
    id: "consultant-3",
    title: "客户沟通",
    content: "客户对方案有强烈质疑时，你如何推进共识？",
    tags: ["客户沟通", "说服", "共识"],
    difficulty: "困难",
    category: "咨询顾问",
    sampleAnswer:
      "先倾听并澄清质疑背后的真实顾虑，用数据和案例回应核心分歧。避免陷入情绪化对抗，转而寻找共同目标。必要时调整方案表述方式或拆分试点验证，让客户参与决策过程，逐步建立信任并达成共识。",
  },
  {
    id: "consultant-4",
    title: "数据驱动",
    content: "咨询项目中如何运用数据支撑观点？",
    tags: ["数据分析", "商业分析", "洞察"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "我会明确数据与假设的对应关系，清洗并验证数据来源，避免Garbage In Garbage Out。通过对比分析、趋势预测和敏感性测试得出洞察，用图表清晰呈现。同时说明数据局限，让结论更具说服力。",
  },
  {
    id: "consultant-5",
    title: "方案落地",
    content: "咨询方案落地难，你如何推动客户执行？",
    tags: ["落地", "变革管理", "执行"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "落地关键是让客户团队拥有方案所有权。我会制定清晰的行动计划、责任人和里程碑，配套培训和工具模板。通过快速 wins 建立信心，定期复盘进展，识别阻力并争取高层支持，确保变革持续发生。",
  },
  {
    id: "consultant-6",
    title: "假设驱动",
    content:
      "咨询项目中如何运用假设驱动的方法？",
    tags: ["假设驱动", "方法论", "效率"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "先基于经验和初步信息提出假设，再设计分析计划验证或证伪。优先验证对结论影响最大的假设，避免无效数据收集。",
  },
  {
    id: "consultant-7",
    title: "商业模式",
    content:
      "如何快速理解一个公司的商业模式？",
    tags: ["商业模式", "价值链", "分析"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "从客户细分、价值主张、收入来源、成本结构和关键资源能力切入。画出价值链和利润池，识别核心竞争力和增长逻辑。",
  },
  {
    id: "consultant-8",
    title: "PPT呈现",
    content:
      "咨询报告如何做到逻辑清晰、说服力强？",
    tags: ["PPT", "逻辑", "呈现"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "采用金字塔原理，结论先行、论据支撑。每页一个核心观点，图表简洁，数据准确。提前了解听众关注点，用故事线串联。",
  },
  {
    id: "consultant-9",
    title: "时间管理",
    content:
      "项目时间紧、任务重，你如何管理？",
    tags: ["时间管理", "压力", "效率"],
    difficulty: "简单",
    category: "咨询顾问",
    sampleAnswer:
      "拆解任务到每日目标，区分轻重缓急。利用工具跟踪进度，及时识别阻塞并升级。保持与团队同步，避免重复劳动。",
  },
  {
    id: "consultant-10",
    title: "客户访谈",
    content:
      "如何设计并执行高管访谈？",
    tags: ["访谈", "高管", "技巧"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "提前研究受访者背景和关注点，准备开放式问题。尊重时间，倾听多于讲述，追问关键信息。访谈后及时整理并交叉验证。",
  },
  {
    id: "consultant-11",
    title: "战略落地",
    content:
      "战略咨询方案如何确保落地？",
    tags: ["战略", "落地", "变革"],
    difficulty: "困难",
    category: "咨询顾问",
    sampleAnswer:
      "落地关键是让客户参与方案制定，明确责任人和里程碑。配套培训、工具和考核机制，通过试点验证并逐步推广。",
  },
  {
    id: "consultant-12",
    title: "数据分析局限",
    content:
      "数据不足时，咨询顾问如何做出判断？",
    tags: ["数据局限", "判断", "经验"],
    difficulty: "困难",
    category: "咨询顾问",
    sampleAnswer:
      "结合行业经验、专家访谈和类比推理弥补数据不足。明确判断的置信度和风险，与客户沟通数据局限并建议进一步验证。",
  },
  {
    id: "consultant-13",
    title: "团队协作",
    content:
      "咨询项目团队通常年轻且多元，你如何协作？",
    tags: ["团队", "协作", "项目管理"],
    difficulty: "简单",
    category: "咨询顾问",
    sampleAnswer:
      "明确分工和交付标准，定期同步进展。鼓励不同背景成员提出视角，项目经理及时协调冲突并把控质量。",
  },
  {
    id: "consultant-14",
    title: "可行性分析",
    content:
      "如何评估一个市场进入方案的可行性？",
    tags: ["市场进入", "可行性", "风险"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "评估市场规模、增长、竞争、客户吸引力、自身能力和法规风险。通过情景分析测算收益，识别关键成功因素和必备资源。",
  },
  {
    id: "consultant-15",
    title: "组织变革",
    content:
      "企业在组织变革中常遇到哪些阻力？",
    tags: ["组织变革", "阻力", "管理"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "常见阻力包括利益受损、习惯惯性、信息不足和信任缺失。需高层推动、清晰沟通、培训赋能和激励机制配套，逐步建立变革信心。",
  },
  {
    id: "consultant-16",
    title: "竞标与提案",
    content:
      "如何准备一份有竞争力的咨询提案？",
    tags: ["提案", "竞标", "销售"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "深入理解客户痛点和决策标准，展示相关经验和方法论。明确项目目标、方法和团队配置，突出差异化价值和可衡量成果。",
  },
  {
    id: "consultant-17",
    title: "成本控制",
    content:
      "制造企业降本增效有哪些常见抓手？",
    tags: ["降本", "制造", "运营"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "可从采购议价、工艺优化、库存周转、能耗管理和人工效率入手。结合精益生产和数字化工具，系统性地识别和消除浪费。",
  },
  {
    id: "consultant-18",
    title: "定价咨询",
    content:
      "如何帮助企业优化定价策略？",
    tags: ["定价", "策略", "利润"],
    difficulty: "困难",
    category: "咨询顾问",
    sampleAnswer:
      "分析成本结构、客户价格敏感度和竞争格局。运用价值定价、差别定价或动态定价方法，通过试点验证并监控利润变化。",
  },
  {
    id: "consultant-19",
    title: "知识沉淀",
    content:
      "咨询公司如何做好知识管理？",
    tags: ["知识管理", "复用", "学习"],
    difficulty: "简单",
    category: "咨询顾问",
    sampleAnswer:
      "建立项目案例库、方法论模板和专家网络。定期组织分享和培训，让经验在项目间流动，避免重复造轮子。",
  },
  {
    id: "consultant-20",
    title: "职业转型",
    content:
      "咨询顾问转型甲方或创业有哪些优势与挑战？",
    tags: ["职业转型", "优势", "挑战"],
    difficulty: "简单",
    category: "咨询顾问",
    sampleAnswer:
      "优势是结构化思维和跨行业视野；挑战是缺乏一线执行经验。转型需补充运营和管理能力，从顾问思维转向结果负责思维。",
  },
  {
    id: "consultant-21",
    title: "会议纪要",
    content:
      "咨询项目中如何做好会议纪要？",
    tags: ["纪要", "沟通", "文档"],
    difficulty: "简单",
    category: "咨询顾问",
    sampleAnswer:
      "记录时间、参与人、讨论要点、决策和行动项。行动项需明确责任人和截止时间，会后及时发送并跟踪落实。",
  },
  {
    id: "consultant-22",
    title: "创新咨询",
    content:
      "如何为企业设计创新增长策略？",
    tags: ["创新", "增长", "战略"],
    difficulty: "困难",
    category: "咨询顾问",
    sampleAnswer:
      "从市场趋势、技术变化和用户痛点中寻找机会。通过创新工作坊、MVP验证和生态合作，帮助企业建立可持续的创新机制。",
  },
  {
    id: "consultant-23",
    title: "并购整合",
    content:
      "企业并购后整合有哪些关键点？",
    tags: ["并购", "整合", "文化"],
    difficulty: "困难",
    category: "咨询顾问",
    sampleAnswer:
      "整合战略、组织、文化和系统。明确协同目标和责任，加强沟通减少不确定性，保留关键人才，快速实现业务融合。",
  },
  {
    id: "consultant-24",
    title: "客户期望管理",
    content:
      "客户期望过高或不清晰时，你如何管理？",
    tags: ["期望管理", "沟通", "边界"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "项目初期明确目标、范围和交付物，书面确认。过程中及时同步进展和风险，对不合理期望用数据和合同说话，协商调整。",
  },
  {
    id: "consultant-25",
    title: "行业洞察",
    content:
      "你如何保持对多个行业的洞察？",
    tags: ["行业洞察", "学习", "广度"],
    difficulty: "中等",
    category: "咨询顾问",
    sampleAnswer:
      "定期阅读行业报告、财报和新闻，访谈行业专家。从底层逻辑如供需、价值链和竞争格局切入，建立可迁移的分析框架。",
  },
  // K12教师
  {
    id: "k12-1",
    title: "教学设计",
    content: "如何根据学情设计一堂高效的学科课？",
    tags: ["教学设计", "学情分析", "教学目标"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "课前通过测试和作业了解学生知识薄弱点，设定可测量的三维目标。课堂采用导入、探究、练习和总结四环节，结合分层任务和小组合作。课后布置针对性作业并跟踪反馈，实现教、学、评一体化。",
  },
  {
    id: "k12-2",
    title: "课堂管理",
    content: "遇到学生扰乱课堂纪律，你会如何处理？",
    tags: ["课堂管理", "纪律", "沟通"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "我会先以眼神或走近等方式非语言提醒，避免中断教学。若持续影响课堂，课后单独沟通，了解行为背后的原因。与学生共同制定改进目标，必要时联系家长协同教育，保护学生自尊心的同时维护课堂秩序。",
  },
  {
    id: "k12-3",
    title: "分层教学",
    content: "班级学生水平差异大，如何进行分层教学？",
    tags: ["分层教学", "因材施教", "个性化"],
    difficulty: "困难",
    category: "K12教师",
    sampleAnswer:
      "我会根据诊断结果将学生分为基础、提高和拓展三层，设计不同难度和目标的学习任务。课堂提问和小组合作兼顾各层，课后作业分层布置。定期动态调整分层，并给学困生更多辅导，给优生更多挑战性任务。",
  },
  {
    id: "k12-4",
    title: "家校沟通",
    content: "家长对孩子成绩过度焦虑，你如何进行沟通？",
    tags: ["家校沟通", "心理辅导", "沟通技巧"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "我会先肯定家长对孩子教育的重视，再客观分析学生的学习状态和进步空间，避免只谈分数。给出具体可行的家庭辅导建议，如阅读习惯和时间管理。保持定期沟通，帮助家长建立成长型思维，减轻焦虑。",
  },
  {
    id: "k12-5",
    title: "教学反思",
    content: "上完课后，你如何进行教学反思与改进？",
    tags: ["教学反思", "持续改进", "评课"],
    difficulty: "简单",
    category: "K12教师",
    sampleAnswer:
      "我会回顾教学目标是否达成，观察学生课堂反应和作业完成情况，找出亮点和不足。通过听课评课、同事交流和教学日志记录改进点，在下次课中调整教学策略，形成持续优化的闭环。",
  },
  {
    id: "k12-6",
    title: "新课标理解",
    content:
      "你如何看待新课程标准对教学提出的要求？",
    tags: ["新课标", "核心素养", "教学改革"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "新课标强调核心素养、学科实践和综合评价。教师需从知识传授转向能力培养，设计真实情境任务，关注学生全面发展。",
  },
  {
    id: "k12-7",
    title: "差异化作业",
    content:
      "如何设计分层作业以适应不同学生？",
    tags: ["分层作业", "差异化", "减负"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "根据学生水平设计基础、提高和拓展三层作业。允许学生选择，提供弹性完成时间。及时反馈并动态调整难度。",
  },
  {
    id: "k12-8",
    title: "课堂导入",
    content:
      "一堂好课的导入应具备哪些特点？",
    tags: ["导入", "教学设计", "吸引力"],
    difficulty: "简单",
    category: "K12教师",
    sampleAnswer:
      "导入应简洁有趣、紧扣目标、激活旧知。可通过问题、故事、实验或生活情境引入，激发学生探究欲望。",
  },
  {
    id: "k12-9",
    title: "学生激励",
    content:
      "如何激发学生的学习内驱力？",
    tags: ["激励", "内驱力", "学习兴趣"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "设置有挑战但可达成的目标，给予及时具体反馈。关注学生兴趣和进步，营造安全的探索氛围，让学习变得有意义。",
  },
  {
    id: "k12-10",
    title: "教学技术",
    content:
      "信息技术如何有效融入课堂教学？",
    tags: ["教育技术", "信息化", "教学"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "技术应服务于教学目标，如用多媒体呈现抽象概念、用互动工具收集学情、用平台延伸课后学习。避免为用技术而用技术。",
  },
  {
    id: "k12-11",
    title: "班级文化",
    content:
      "如何建设积极向上的班级文化？",
    tags: ["班级文化", "凝聚力", "德育"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "与学生共同制定班规和愿景，开展主题班会和团队活动。树立榜样，营造尊重、包容和互助的氛围，让每个学生有归属感。",
  },
  {
    id: "k12-12",
    title: "学困生转化",
    content:
      "面对学习困难学生，你会采取哪些措施？",
    tags: ["学困生", "辅导", "转化"],
    difficulty: "困难",
    category: "K12教师",
    sampleAnswer:
      "分析原因是否为基础薄弱、方法不当或心理因素。制定个别辅导计划，家校协同，多鼓励小进步，帮助重建学习信心。",
  },
  {
    id: "k12-13",
    title: "考试评价",
    content:
      "如何看待分数与素质教育的关系？",
    tags: ["评价", "分数", "素质"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "分数是评价学习效果的一种方式，但不是全部。应结合过程性评价、能力表现和综合素质，促进学生全面发展。",
  },
  {
    id: "k12-14",
    title: "教学反思",
    content:
      "上完公开课或比赛课后，你如何进行深度反思？",
    tags: ["公开课", "反思", "成长"],
    difficulty: "简单",
    category: "K12教师",
    sampleAnswer:
      "回看录像，从目标达成、学生参与、时间分配和生成性问题等维度分析。听取同行建议，记录改进点并在后续课堂实践。",
  },
  {
    id: "k12-15",
    title: "家校矛盾",
    content:
      "家长对教学方法有异议，你如何处理？",
    tags: ["家校", "沟通", "冲突"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "耐心倾听家长顾虑，解释教学理念和设计意图。提供学生学习证据，邀请家长参与课堂或活动，寻求共识和配合。",
  },
  {
    id: "k12-16",
    title: "学生安全",
    content:
      "校园突发安全事件，教师应如何处置？",
    tags: ["安全", "应急", "责任"],
    difficulty: "困难",
    category: "K12教师",
    sampleAnswer:
      "立即保护学生安全，启动应急预案，报告学校和家长。配合调查和后续心理疏导，复盘事件完善防范措施。",
  },
  {
    id: "k12-17",
    title: "课程思政",
    content:
      "学科教学中如何自然融入思政教育？",
    tags: ["课程思政", "德育", "学科"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "结合学科内容和历史人物、科学精神、社会责任等素材，自然渗透价值观教育。避免生硬说教，让学生在探究中感悟。",
  },
  {
    id: "k12-18",
    title: "教师情绪",
    content:
      "面对职业倦怠，你如何调节自己？",
    tags: ["情绪管理", "职业倦怠", "自我关怀"],
    difficulty: "简单",
    category: "K12教师",
    sampleAnswer:
      "合理分配工作与生活，培养运动、阅读等兴趣爱好。与同行交流，寻找工作中的成就感和意义，必要时寻求专业支持。",
  },
  {
    id: "k12-19",
    title: "小组合作",
    content:
      "如何提高小组合作学习的有效性？",
    tags: ["小组合作", "探究", "课堂"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "明确任务分工和合作规则，设计需要协作解决的问题。关注每个成员参与度，及时评价小组过程和个人贡献。",
  },
  {
    id: "k12-20",
    title: "作业设计",
    content:
      "双减背景下，作业设计应有哪些转变？",
    tags: ["双减", "作业设计", "质量"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "减少机械重复作业，增加实践性、探究性和个性化作业。控制总量和时长，注重反馈和订正，让作业真正巩固学习。",
  },
  {
    id: "k12-21",
    title: "学生心理",
    content:
      "发现学生有抑郁倾向，你如何处理？",
    tags: ["心理", "危机", "学生"],
    difficulty: "困难",
    category: "K12教师",
    sampleAnswer:
      "保持关注和倾听，不轻视也不过度反应。及时转介学校心理老师或专业机构，通知家长并持续跟进，保护学生隐私。",
  },
  {
    id: "k12-22",
    title: "教研活动",
    content:
      "如何参与教研组活动并促进共同成长？",
    tags: ["教研", "合作", "专业发展"],
    difficulty: "简单",
    category: "K12教师",
    sampleAnswer:
      "积极分享经验和困惑，参与集体备课和听课评课。围绕真实教学问题开展小课题研究，把教研成果应用到课堂。",
  },
  {
    id: "k12-23",
    title: "教师角色",
    content:
      "人工智能时代，教师的角色会发生哪些变化？",
    tags: ["AI", "教师角色", "未来教育"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "教师从知识传授者更多转变为学习设计者、引导者和情感支持者。需善用AI工具，同时培养学生的批判思维和创造力。",
  },
  {
    id: "k12-24",
    title: "班级管理",
    content:
      "新接手一个纪律较差的班级，你会怎么做？",
    tags: ["班级管理", "纪律", "策略"],
    difficulty: "中等",
    category: "K12教师",
    sampleAnswer:
      "先建立信任和规则，了解学生背景和诉求。通过小事树立威信，及时表扬正面行为，对问题行为一致、公正地处理。",
  },
  {
    id: "k12-25",
    title: "核心素养",
    content:
      "你理解的学科核心素养是什么？",
    tags: ["核心素养", "学科", "能力"],
    difficulty: "简单",
    category: "K12教师",
    sampleAnswer:
      "核心素养是学生通过学科学习形成的正确价值观、必备品格和关键能力。教学应超越知识点，培养学生解决真实问题的能力。",
  },
  // 医生
  {
    id: "doctor-1",
    title: "病史采集",
    content: "请简述规范化的病史采集流程及注意事项。",
    tags: ["病史采集", "问诊", "临床思维"],
    difficulty: "简单",
    category: "医生",
    sampleAnswer:
      "病史采集包括主诉、现病史、既往史、个人史、家族史和过敏史等。注意使用开放式和封闭式问题结合，尊重患者隐私，避免诱导性提问。同时要观察患者神态、情绪，建立信任关系，确保信息真实完整。",
  },
  {
    id: "doctor-2",
    title: "急症处理",
    content: "面对突发胸痛患者，你的初步评估和处理思路是什么？",
    tags: ["急症", "胸痛", "分诊"],
    difficulty: "困难",
    category: "医生",
    sampleAnswer:
      "首先快速评估生命体征和气道、呼吸、循环。询问疼痛性质、部位、放射和诱因，立即做心电图和心肌酶谱，排除急性冠脉综合征、肺栓塞和主动脉夹层等危重症。同步建立静脉通道、吸氧、镇痛，并请相关科室会诊。",
  },
  {
    id: "doctor-3",
    title: "医患沟通",
    content: "如何向患者及家属解释病情和治疗方案？",
    tags: ["医患沟通", "知情同意", "人文关怀"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "用通俗易懂的语言解释疾病原因、诊断依据和治疗选择，避免过多专业术语。说明各种方案的利弊、风险和预期效果，给予决策时间。尊重患者意愿，签署知情同意书，同时表达关心和支持，建立良好的信任关系。",
  },
  {
    id: "doctor-4",
    title: "病例分析",
    content: "请分析一个你印象深刻的疑难病例的诊疗思路。",
    tags: ["病例分析", "诊断", "治疗"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "我会从病史、体征、辅助检查出发，列出可能诊断并按概率和危险程度排序。通过进一步检查和鉴别诊断逐步排除，必要时组织多学科讨论。治疗上遵循循证医学原则，动态评估疗效并及时调整方案。",
  },
  {
    id: "doctor-5",
    title: "职业素养",
    content: "作为医生，如何平衡医疗规范与患者个性化需求？",
    tags: ["职业素养", "循证医学", "伦理"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "医疗规范是安全底线，个性化需求应在规范框架内尽量满足。我会充分评估患者特殊情况，参考指南和最新证据，与患者共同制定方案。对不合理要求耐心解释风险，必要时寻求伦理委员会支持，始终把患者安全放在首位。",
  },
  {
    id: "doctor-6",
    title: "临床思维",
    content:
      "请简述临床诊断的基本思维过程。",
    tags: ["临床思维", "诊断", "推理"],
    difficulty: "简单",
    category: "医生",
    sampleAnswer:
      "临床思维包括收集病史、查体和辅助检查资料，提出鉴别诊断，按概率和危险程度排序。通过进一步检查排除或确认，动态修正诊断。",
  },
  {
    id: "doctor-7",
    title: "用药安全",
    content:
      "如何避免临床用药错误？",
    tags: ["用药安全", "合理用药", "风险"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "核对患者过敏史和药物相互作用，注意剂量、途径和禁忌。双人核对高危药物，利用信息化系统预警，加强用药教育。",
  },
  {
    id: "doctor-8",
    title: "慢病管理",
    content:
      "高血压患者长期管理应注意哪些方面？",
    tags: ["慢病", "高血压", "随访"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "强调生活方式干预和规律服药，定期监测血压和靶器官损害。建立随访档案，提高患者依从性，及时处理并发症。",
  },
  {
    id: "doctor-9",
    title: "医学伦理",
    content:
      "当患者要求过度医疗时，你如何沟通？",
    tags: ["医学伦理", "沟通", "合理医疗"],
    difficulty: "困难",
    category: "医生",
    sampleAnswer:
      "向患者解释诊疗指南和证据，说明过度医疗的风险和负担。尊重患者知情权，共同制定符合医学原则的合理方案。",
  },
  {
    id: "doctor-10",
    title: "病历书写",
    content:
      "规范病历书写的重要性是什么？",
    tags: ["病历", "文书", "法律"],
    difficulty: "简单",
    category: "医生",
    sampleAnswer:
      "病历是诊疗过程的法律文书和科研资料，需客观、准确、及时、完整。规范书写有利于保障医患双方权益和医疗质量。",
  },
  {
    id: "doctor-11",
    title: "感染控制",
    content:
      "医院内感染控制有哪些关键措施？",
    tags: ["院感", "感染控制", "无菌"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "包括手卫生、消毒隔离、无菌操作、抗菌药物合理使用和环境清洁。加强监测和培训，对暴发事件及时调查处置。",
  },
  {
    id: "doctor-12",
    title: "MDT会诊",
    content:
      "多学科会诊对疑难病例有何价值？",
    tags: ["MDT", "疑难病例", "协作"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "MDT整合多专科意见，制定个体化综合治疗方案。避免单科局限，提高诊断准确率和治疗效果，改善患者预后。",
  },
  {
    id: "doctor-13",
    title: "科研与临床",
    content:
      "临床医生如何平衡科研与临床工作？",
    tags: ["科研", "临床", "平衡"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "从临床问题出发开展研究，利用碎片化时间阅读文献。参与团队协作，把科研成果反哺临床实践，提升诊疗水平。",
  },
  {
    id: "doctor-14",
    title: "手术知情同意",
    content:
      "如何做好手术前的知情同意沟通？",
    tags: ["知情同意", "手术", "沟通"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "用通俗语言说明手术目的、过程、替代方案、可能风险和预期效果。给予患者提问和考虑时间，签署知情同意书。",
  },
  {
    id: "doctor-15",
    title: "急诊分诊",
    content:
      "急诊分诊的原则是什么？",
    tags: ["急诊", "分诊", "优先级"],
    difficulty: "简单",
    category: "医生",
    sampleAnswer:
      "按病情危重程度而非先来后到的顺序分诊。快速识别危及生命的情况，优先处理，同时做好信息登记和候诊管理。",
  },
  {
    id: "doctor-16",
    title: "患者隐私",
    content:
      "在临床工作中如何保护患者隐私？",
    tags: ["隐私", "医德", "合规"],
    difficulty: "简单",
    category: "医生",
    sampleAnswer:
      "不在公共场合讨论病情，妥善保管病历资料。未经同意不泄露患者信息，教学科研需脱敏处理，遵守相关法律法规。",
  },
  {
    id: "doctor-17",
    title: "医患纠纷",
    content:
      "面对医患纠纷，医生应如何应对？",
    tags: ["医患纠纷", "沟通", "法律"],
    difficulty: "困难",
    category: "医生",
    sampleAnswer:
      "保持冷静，及时报告医院相关部门。依法处理，保存完整病历和沟通记录。通过协商、调解或法律途径解决，避免冲突升级。",
  },
  {
    id: "doctor-18",
    title: "健康科普",
    content:
      "医生参与健康科普应注意什么？",
    tags: ["科普", "健康传播", "责任"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "确保内容科学准确、通俗易懂，避免夸大疗效或制造焦虑。符合医学伦理和平台规范，引导公众建立健康生活方式。",
  },
  {
    id: "doctor-19",
    title: "精准医疗",
    content:
      "精准医疗将给临床带来哪些改变？",
    tags: ["精准医疗", "基因", "个体化"],
    difficulty: "困难",
    category: "医生",
    sampleAnswer:
      "通过基因组、蛋白质组等信息实现个体化诊断和治疗。提高疗效、减少不良反应，但也带来伦理、成本和数据安全挑战。",
  },
  {
    id: "doctor-20",
    title: "手术并发症",
    content:
      "术后患者出现并发症，你的处理思路是什么？",
    tags: ["并发症", "术后", "处理"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "快速评估生命体征和并发症类型，明确病因后针对性处理。及时向上级汇报，与患者及家属沟通，做好记录和后续随访。",
  },
  {
    id: "doctor-21",
    title: "医学人文",
    content:
      "医学人文精神在临床中如何体现？",
    tags: ["人文", "医德", "关怀"],
    difficulty: "简单",
    category: "医生",
    sampleAnswer:
      "体现在尊重患者、倾听诉求、保护尊严和关注心理社会需求。把患者当作完整的人，而不仅是疾病的载体。",
  },
  {
    id: "doctor-22",
    title: "继续教育",
    content:
      "医生应如何保持专业知识更新？",
    tags: ["继续教育", "学习", "循证"],
    difficulty: "简单",
    category: "医生",
    sampleAnswer:
      "定期阅读指南和高质量文献，参加学术会议和培训。在实践中应用循证医学，关注学科前沿并反思总结。",
  },
  {
    id: "doctor-23",
    title: "罕见病",
    content:
      "面对罕见病患者，医生应注意哪些问题？",
    tags: ["罕见病", "诊断", "伦理"],
    difficulty: "困难",
    category: "医生",
    sampleAnswer:
      "罕见病诊断困难，需多学科协作和基因检测。治疗上关注可及性和费用，帮助患者对接救助资源，给予心理支持。",
  },
  {
    id: "doctor-24",
    title: "医疗质量",
    content:
      "如何在日常工作中持续改进医疗质量？",
    tags: ["医疗质量", "改进", "安全"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "遵循诊疗规范和临床路径，参与质控指标监测。对不良事件和近失事件进行根因分析，落实改进措施并跟踪效果。",
  },
  {
    id: "doctor-25",
    title: "远程医疗",
    content:
      "远程医疗有哪些优势与局限？",
    tags: ["远程医疗", "数字化", "医疗"],
    difficulty: "中等",
    category: "医生",
    sampleAnswer:
      "优势是打破地域限制、提高资源可及性。局限在于无法完整查体、设备依赖和法律责任界定。适合复诊、慢病管理和咨询。",
  },
  // 热点话题
  {
    id: "hot-1",
    title: "AI 对工作的影响",
    content: "你如何看待生成式 AI 对传统岗位的冲击与机遇？",
    tags: ["AI", "趋势洞察", "职业规划"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "生成式 AI 会替代部分重复性工作，但同时创造提示词工程、AI 训练、人机协作等新兴岗位。我的策略是主动学习 AI 工具，把精力投入到需要创造力、判断力和情感连接的高价值工作中，让 AI 成为效率放大器。",
  },
  {
    id: "hot-2",
    title: "ESG 与企业责任",
    content: "你认为企业应该如何平衡商业价值与 ESG（环境、社会、治理）责任？",
    tags: ["ESG", "可持续发展", "商业伦理"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "ESG 不是成本而是长期竞争力。企业应将环保、社会责任与治理融入战略和日常运营：节能减排、供应链合规、员工多元包容、透明治理。短期可能增加投入，但长期能降低风险、提升品牌与融资能力。",
  },
  {
    id: "hot-3",
    title: "数字化转型",
    content: "传统企业推进数字化转型时，最常见的阻力有哪些？如何破解？",
    tags: ["数字化", "变革管理", "组织协同"],
    difficulty: "困难",
    category: "热点话题",
    sampleAnswer:
      "常见阻力包括领导认知不足、部门数据孤岛、员工技能缺口、短期 ROI 压力。破解方法：一把手推动、小步快跑做试点、统一数据标准、培养复合型人才、把数字化与业务 KPI 挂钩，用成功案例带动全局。",
  },
  {
    id: "hot-4",
    title: "数据安全与隐私",
    content: "在业务创新与数据隐私保护之间，你认为应如何取舍？",
    tags: ["数据安全", "隐私保护", "合规"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "隐私保护是创新的底线而非对立面。应在合规框架下做创新：数据最小化采集、匿名化处理、用户授权透明、建立安全审计机制。良好的隐私保护反而能增强用户信任，成为产品差异化优势。",
  },
  {
    id: "hot-5",
    title: "远程办公与协作",
    content: "远程办公普及后，如何保持团队效率与凝聚力？",
    tags: ["远程办公", "团队管理", "协作效率"],
    difficulty: "简单",
    category: "热点话题",
    sampleAnswer:
      "远程办公需要更明确的目标、异步沟通文化和结果导向的考核。通过每日站会、周度同步、清晰的文档沉淀保持信息透明；通过线上团建、1 对 1 沟通维系凝聚力。关键是信任与制度并重。",
  },
  {
    id: "hot-6",
    title: "科技伦理",
    content:
      "AI换脸、深度伪造等技术滥用，社会应如何治理？",
    tags: ["科技伦理", "AI", "治理"],
    difficulty: "困难",
    category: "热点话题",
    sampleAnswer:
      "需从技术、法律和伦理多管齐下：平台建立检测和标识机制，立法明确侵权责任和处罚，公众提升媒介素养。平衡创新与安全，避免一刀切抑制技术发展。",
  },
  {
    id: "hot-7",
    title: "老龄化社会",
    content:
      "面对人口老龄化，个人和社会应如何应对？",
    tags: ["老龄化", "社会", "养老"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "社会需完善养老、医疗和长期护理体系，发展银发经济。个人应提前规划健康、财富和社交，终身学习适应长寿时代。",
  },
  {
    id: "hot-8",
    title: "教育公平",
    content:
      "在线教育能否促进教育公平？还存在哪些障碍？",
    tags: ["教育公平", "在线教育", "资源"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "在线教育能突破地域限制共享优质资源，但数字鸿沟、自控力和商业逐利可能加剧不平等。需配套硬件、师资和监管，真正惠及弱势群体。",
  },
  {
    id: "hot-9",
    title: "碳中和",
    content:
      "实现碳中和对企业和个人意味着什么？",
    tags: ["碳中和", "环保", "转型"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "企业需加快绿色转型、优化能源结构和供应链。个人可践行低碳出行、节约用电和绿色消费。碳中和既是责任，也是长期竞争力来源。",
  },
  {
    id: "hot-10",
    title: "青年就业",
    content:
      "当前青年就业压力大，你认为主要原因和应对方式是什么？",
    tags: ["就业", "青年", "经济"],
    difficulty: "困难",
    category: "热点话题",
    sampleAnswer:
      "原因包括经济增速放缓、产业结构调整和教育与市场需求错配。应对需扩大有效需求、支持新就业形态、加强职业教育和终身技能培训。",
  },
  {
    id: "hot-11",
    title: "数字经济",
    content:
      "数字经济如何改变传统产业？",
    tags: ["数字经济", "产业转型", "创新"],
    difficulty: "简单",
    category: "热点话题",
    sampleAnswer:
      "数字经济通过数据驱动决策、在线化服务和智能化生产提升效率。传统产业需拥抱数字化工具，重构商业模式和客户关系。",
  },
  {
    id: "hot-12",
    title: "文化自信",
    content:
      "如何理解文化自信，年轻人如何传承传统文化？",
    tags: ["文化自信", "传统文化", "传承"],
    difficulty: "简单",
    category: "热点话题",
    sampleAnswer:
      "文化自信是对自身文化价值的认同。年轻人可用新媒体、文创产品和现代设计活化传统，让文化既有根又有时代表达。",
  },
  {
    id: "hot-13",
    title: "平台经济",
    content:
      "平台经济在便利生活的同时，如何规范其发展？",
    tags: ["平台经济", "监管", "创新"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "应坚持规范与发展并重，明确平台责任和算法透明度，保护劳动者和消费者权益。监管要留有创新空间，避免过度干预。",
  },
  {
    id: "hot-14",
    title: "医疗改革",
    content:
      "你对推进分级诊疗有何建议？",
    tags: ["医疗改革", "分级诊疗", "公共健康"],
    difficulty: "困难",
    category: "热点话题",
    sampleAnswer:
      "需提升基层医疗能力和吸引力，完善医保差异化支付引导患者下沉。建立上下级医院协作和远程医疗机制，让患者在家门口看得好病。",
  },
  {
    id: "hot-15",
    title: "消费降级",
    content:
      "如何看待消费降级与消费升级并存的现象？",
    tags: ["消费", "经济", "趋势"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "消费者更注重性价比和真实需求，高端与平价市场都有机会。企业需精准定位，提供质价匹配的产品和服务，避免盲目高端化。",
  },
  {
    id: "hot-16",
    title: "乡村振兴人才",
    content:
      "如何吸引年轻人返乡创业、助力乡村振兴？",
    tags: ["乡村振兴", "人才", "创业"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "完善基础设施和公共服务，提供创业扶持、资金和市场对接。发挥乡贤和返乡青年的带动作用，让乡村有产业、有舞台、有归属感。",
  },
  {
    id: "hot-17",
    title: "网络空间治理",
    content:
      "如何在保障言论自由的同时治理网络谣言？",
    tags: ["网络治理", "谣言", "言论"],
    difficulty: "困难",
    category: "热点话题",
    sampleAnswer:
      "平台压实主体责任，建立快速辟谣和事实核查机制。依法打击恶意造谣，同时保护正常批评和监督，提升公众信息辨别力。",
  },
  {
    id: "hot-18",
    title: "终身学习",
    content:
      "在快速变化的时代，终身学习为何重要？",
    tags: ["终身学习", "成长", "适应"],
    difficulty: "简单",
    category: "热点话题",
    sampleAnswer:
      "知识更新加速，单一技能易被替代。终身学习帮助个人适应变化、拓展可能，也是社会保持创新活力的基础。",
  },
  {
    id: "hot-19",
    title: "全球化逆流",
    content:
      "面对全球化逆流，中国企业应如何突围？",
    tags: ["全球化", "企业", "出海"],
    difficulty: "困难",
    category: "热点话题",
    sampleAnswer:
      "企业需提升核心技术、品牌和服务能力，开拓多元化市场。合规经营、本地化运营和供应链韧性是应对不确定性的关键。",
  },
  {
    id: "hot-20",
    title: "公共卫生",
    content:
      "从公共卫生事件中，我们学到了哪些经验？",
    tags: ["公共卫生", "应急", "健康"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "应加强疾病预防、监测预警和应急物资储备。提升基层卫生能力，推动医防融合，同时重视信息公开和公众健康教育。",
  },
  {
    id: "hot-21",
    title: "人工智能就业",
    content:
      "AI会取代哪些工作，又会创造哪些机会？",
    tags: ["AI", "就业", "未来"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "AI可能替代重复性、规则明确的工作，但会创造AI训练、数据治理、人机协作和创意类岗位。关键是持续学习和提升不可替代的能力。",
  },
  {
    id: "hot-22",
    title: "共同富裕",
    content:
      "如何理解共同富裕与高质量发展的关系？",
    tags: ["共同富裕", "发展", "公平"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "共同富裕不是平均主义，而是通过高质量发展做大蛋糕，同时完善分配制度、扩大中等收入群体，让发展成果更公平惠及全体人民。",
  },
  {
    id: "hot-23",
    title: "城市更新",
    content:
      "城市更新中如何平衡保护与发展？",
    tags: ["城市更新", "保护", "发展"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "保留历史文脉和社区记忆，避免大拆大建。引入产业和公共服务，改善居住条件，让老城焕发活力的同时留住乡愁。",
  },
  {
    id: "hot-24",
    title: "信息茧房",
    content:
      "算法推荐造成信息茧房，你怎么看？",
    tags: ["算法", "信息茧房", "媒介"],
    difficulty: "中等",
    category: "热点话题",
    sampleAnswer:
      "算法提升了信息匹配效率，但过度个性化可能窄化视野。平台应引入多元内容推荐，用户也要主动拓展信息源，保持独立思考。",
  },
  {
    id: "hot-25",
    title: "职业观念",
    content:
      "躺平、内卷等话题流行，反映了怎样的社会心态？",
    tags: ["职业观", "社会心态", "年轻人"],
    difficulty: "简单",
    category: "热点话题",
    sampleAnswer:
      "反映了年轻人在高压竞争下的焦虑和反思。社会应提供更多公平机会和发展通道，个人也需在奋斗与休息间找到平衡。",
  },
];

export const sampleHistoryReports: Report[] = [
  {
    id: "r-1",
    jobTitle: "产品经理",
    identity: "社招",
    type: "行为面试",
    difficulty: "中等",
    date: "2026-06-20T10:30:00.000Z",
    totalScore: 85,
    level: "良好",
    dimensions: [
      { name: "岗位匹配度", score: 22, fullScore: 25 },
      { name: "逻辑完整度", score: 21, fullScore: 25 },
      { name: "表达流畅度", score: 20, fullScore: 25 },
      { name: "专业能力", score: 22, fullScore: 25 },
    ],
    suggestions: [
      "增加项目量化结果，用数据体现价值",
      "突出个人贡献而非团队整体",
      "在回答中更明确地呼应岗位要求",
    ],
    comment:
      "你的表达流畅，逻辑较清晰，能够结合项目经验回答问题。但部分答案缺少数据支撑，建议采用 STAR 法则组织答案，并突出个人贡献。",
    answers: [],
    questions: [],
  },
  {
    id: "r-2",
    jobTitle: "前端工程师",
    identity: "应届生",
    type: "专业面试",
    difficulty: "中等",
    date: "2026-06-18T14:20:00.000Z",
    totalScore: 78,
    level: "良好",
    dimensions: [
      { name: "岗位匹配度", score: 20, fullScore: 25 },
      { name: "逻辑完整度", score: 19, fullScore: 25 },
      { name: "表达流畅度", score: 20, fullScore: 25 },
      { name: "专业能力", score: 19, fullScore: 25 },
    ],
    suggestions: [
      "加强对底层原理的理解，避免只停留在 API 使用层面",
      "项目介绍中补充具体技术指标",
      "多练习将复杂概念用简洁语言表达",
    ],
    comment:
      "基础概念掌握较好，回答思路清晰。但在项目经验和深度原理方面还有提升空间，建议结合实际案例说明技术选型原因。",
    answers: [],
    questions: [],
  },
  {
    id: "r-3",
    jobTitle: "运营专员",
    identity: "转行",
    type: "行为面试",
    difficulty: "简单",
    date: "2026-06-15T09:00:00.000Z",
    totalScore: 90,
    level: "优秀",
    dimensions: [
      { name: "岗位匹配度", score: 23, fullScore: 25 },
      { name: "逻辑完整度", score: 22, fullScore: 25 },
      { name: "表达流畅度", score: 23, fullScore: 25 },
      { name: "专业能力", score: 22, fullScore: 25 },
    ],
    suggestions: [
      "继续保持案例驱动的回答风格",
      "尝试补充更多行业数据增强说服力",
      "关注最新运营玩法与平台规则",
    ],
    comment:
      "表现非常优秀，逻辑严密，案例丰富，表达自信。对运营岗位的核心能力有清晰认知，建议在数据化表达上更进一步。",
    answers: [],
    questions: [],
  },
];
