import { pair as t, type Project } from "@/types/portfolio";
const analytics = t("Data Analytics", "数据分析");
const analyst = t("Data Analyst", "数据分析师");
const finance = t("Finance", "金融");
const retail = t("Retail", "零售");
export const samples: Project[] = [
  {
    slug: "document-intelligence",
    title: t("Contract Search", "文档智能检索"),
    category: t("Artificial Intelligence", "人工智能"),
    industry: t("Legal", "法律"),
    date: "2026-10",
    icon: "ai",
    sample: true,
    role: t("ML Engineer", "机器学习工程师"),
    tech: ["Python", "FastAPI", "PyTorch"],
    summary: t(
      "Search across contracts and trace each answer to the original clause.",
      "跨合同文档检索答案，并将每条回答追溯至原文段落。",
    ),
    sections: {
      problem: t(
        "A reviewer needs to compare notice periods across agreements with different wording.",
        "审阅人员需要比较措辞各异的协议中的通知期限。",
      ),
      approach: t(
        "Split agreements by clause and rank excerpts by semantic similarity. Show page numbers beside every proposed answer.",
        "按条款切分协议，根据语义相似度排序，在每条候选答案旁显示原文页码。",
      ),
      challenges: t(
        "Longer excerpts help preserve exceptions but make a comparison harder to scan.",
        "较长的摘录可以保留例外条款，但会增加阅读比较的难度。",
      ),
    },
  },
  {
    slug: "portfolio-risk",
    title: t("Portfolio Risk Monitor", "组合风险监测"),
    category: finance,
    industry: finance,
    date: "2026-08",
    icon: "finance",
    sample: true,
    role: t("Quant Analyst", "量化分析师"),
    tech: ["Python", "pandas", "Plotly"],
    summary: t(
      "Explore portfolio drawdowns, sector exposure and volatility under different market scenarios.",
      "对比不同市场情景下的组合回撤、行业敞口及波动率。",
    ),
    sections: {
      objectives: t(
        "Show which positions drive a hypothetical portfolio’s largest losses.",
        "识别模拟组合中造成最大损失的持仓。",
      ),
      approach: t(
        "Align daily prices, calculate weighted returns and plot losses relative to the previous peak.",
        "对齐每日价格，计算加权回报，并绘制相对历史峰值的损失。",
      ),
      challenges: t(
        "Different trading calendars can hide stale prices. Flag missing observations before aggregation.",
        "不同交易日历可能掩盖过期价格，汇总前需标记缺失值。",
      ),
    },
  },
  {
    slug: "api-observatory",
    title: t("API Observatory", "API 可观测平台"),
    category: t("Software Engineering", "软件工程"),
    industry: t("Technology", "科技"),
    date: "2026-04",
    icon: "code",
    sample: true,
    role: t("Developer", "开发工程师"),
    tech: ["TypeScript", "React", "PostgreSQL"],
    summary: t(
      "Track endpoint latency and error patterns across releases in a compact operations dashboard.",
      "通过运维仪表板跟踪不同版本的接口延迟和错误分布。",
    ),
    sections: {
      problem: t(
        "An average response time can hide a slow endpoint after a release.",
        "平均响应时间可能掩盖发布后变慢的接口。",
      ),
      architecture: t(
        "Store request timings by route and release in PostgreSQL. Serve percentile summaries to a React dashboard.",
        "在 PostgreSQL 中按路由及版本存储请求时间，向 React 面板提供分位数汇总。",
      ),
    },
  },
  {
    slug: "invoice-flow",
    title: t("Invoice Flow", "发票处理流程"),
    category: t("Automation", "自动化"),
    industry: finance,
    date: "2025-11",
    icon: "automation",
    sample: true,
    role: t("Data Engineer", "数据工程师"),
    tech: ["Python", "SQL", "Airflow"],
    summary: t(
      "Match incoming invoices to purchase orders and route discrepancies for manual review.",
      "自动核对发票与采购订单，将异常项转交人工复核。",
    ),
    sections: {
      overview: t(
        "A proposed workflow for reconciling supplier invoices with a purchase ledger.",
        "用于核对供应商发票与采购台账的流程设计。",
      ),
      implementation: t(
        "Normalize invoice identifiers, join on supplier and order number, and queue unmatched rows with a reason code.",
        "统一发票编号，按供应商与订单号关联，将未匹配的记录和原因代码加入队列。",
      ),
    },
  },
  {
    slug: "mobility-study",
    title: t("Urban Mobility Study", "城市出行研究"),
    category: t("Research", "研究"),
    industry: t("Transport", "交通"),
    date: "2025-08",
    icon: "research",
    sample: true,
    role: t("Researcher", "研究员"),
    tech: ["R", "SQL", "QGIS"],
    summary: t(
      "Compare transit access and commute times across neighborhoods using spatial analysis.",
      "利用空间分析比较不同社区的公交可达性和通勤时间。",
    ),
    sections: {
      objectives: t(
        "Identify areas where a nearby stop still leaves residents with a long commute.",
        "识别虽有近距离车站但通勤仍较长的区域。",
      ),
      approach: t(
        "Compare walking catchments with scheduled travel times at peak and off-peak hours.",
        "比较高峰和非高峰时段的步行覆盖范围与计划出行时间。",
      ),
    },
  },
  {
    slug: "demand-forecast",
    title: t("Demand Forecast", "需求预测"),
    category: analytics,
    industry: retail,
    date: "2025-02",
    icon: "data",
    sample: true,
    role: analyst,
    tech: ["Python", "SQL", "scikit-learn"],
    summary: t(
      "Compare weekly demand forecasts with seasonal baselines for store-level inventory planning.",
      "对比周需求预测与季节基准，辅助门店库存规划。",
    ),
    sections: {
      problem: t(
        "Planners need to distinguish predictable seasonal demand from short-lived spikes.",
        "计划人员需要区分可预测的季节性需求和短期峰值。",
      ),
      approach: t(
        "Use rolling evaluation windows to compare a tree model with sales from the same week last year.",
        "采用滚动评估窗口，将树模型预测与上一年同周销量进行比较。",
      ),
    },
  },
];
