import { samples } from "./samples";
import { pair as t, type Project } from "@/types/portfolio";
const analytics = t("Data Analytics", "数据分析");
const analyst = t("Data Analyst", "数据分析师");
const research = t("Research", "研究");
const retail = t("Retail", "零售");
export const projects: Project[] = [
  {
    slug: "retail-analytics",
    title: t("Retail Analytics", "零售分析"),
    category: analytics,
    role: analyst,
    industry: retail,
    date: "2026-12",
    icon: "retail",
    featured: true,
    summary: t(
      "The top 20% of households by past spend accounted for 50.63% of revenue over the next 90 days.",
      "历史消费最高的 20% 家庭在随后 90 天贡献了 50.63% 的营收。",
    ),
    tech: ["SQL", "Python", "Tableau", "DuckDB"],
    openSource: true,
    github: "https://github.com/qiancheng435/retail-sales-customer-analytics",
    live: "https://public.tableau.com/views/Retail_Analytics_17979172058300/SalesOverview?:showVizHome=no&:embed=yes&:tabs=yes&:toolbar=yes",
    metrics: [
      { value: 6, label: t("Tableau dashboards", "个 Tableau 仪表板") },
    ],
    sections: {
      overview: t(
        "The 2017 Complete Journey grocery panel covers 155,848 baskets from 2,469 households. Six Tableau dashboards connect sales trends to decisions about customer outreach and shelf displays.",
        "Complete Journey 数据集记录了 2017 年 2,469 户家庭的 155,848 个购物篮。六个 Tableau 仪表板把销售趋势与客户触达、货架陈列决策联系起来。",
      ),
      problem: t(
        "If a team can contact only one household in five, should it focus on high spenders or shoppers who have stopped visiting?",
        "如果团队只能联系五分之一的家庭，是优先联系高消费顾客，还是长期未光顾的顾客？",
      ),
      objectives: t(
        "Compare targeting rules at the same capacity, identify changes in campaign audiences and assess which displays merit a trial.",
        "在相同触达能力下比较筛选规则，识别营销受众变化，并判断哪些陈列方案值得试验。",
      ),
      responsibilities: t(
        "I validated transaction joins, built customer segments and documented each dashboard measure back to its source.",
        "我验证交易表关联，建立客户分群，并记录每项仪表板指标的数据来源。",
      ),
      approach: t(
        "I ranked households by past spend and by recency, frequency and monetary value (RFM), then measured the share of revenue each group accounted for over the next 90 days.",
        "我分别按历史消费和最近消费时间、频率与金额（RFM）排序，再计算各组在随后 90 天内贡献的收入占比。",
      ),
      architecture: t(
        "Parquet files feed DuckDB fact and dimension tables. SQL aggregates and Python analyses supply a common set of metrics for reports, notebooks and Tableau extracts.",
        "Parquet 文件导入 DuckDB 事实表与维度表。SQL 汇总与 Python 分析为报告、笔记本和 Tableau 提取文件提供统一指标。",
      ),
      implementation: t(
        "I checked basket keys and join cardinality, reconstructed campaign audiences from pre-launch records and compared display weeks with matched selling weeks.",
        "我核验购物篮主键与关联基数，用投放前的记录还原活动受众，并对比陈列周和匹配销售周。",
      ),
      results: t(
        "At 20% capacity, the past-spend group accounted for 50.63% of subsequent revenue. The RFM group accounted for 46.56%. These are historical shares, not incremental sales.",
        "在 20% 的触达范围内，历史消费组占后续营收的 50.63%，RFM 组占 46.56%。这些数字反映历史占比，不能解释为新增销售额。",
      ),
      challenges: t(
        "Year-end labels differed from launch labels for 51.74% of qualifying assignments. Using year-end segments would introduce information unavailable at launch.",
        "符合条件的分配记录中，51.74% 的年末标签与投放时不同。用年末分群会引入投放时尚不可用的信息。",
      ),
      lessons: t(
        "Use separate lists for high-value service and reactivation. Test display changes with a holdout before committing more shelf space.",
        "高价值客户服务和流失唤回应使用不同名单。扩大陈列面积前，先设置对照组验证效果。",
      ),
    },
    images: [
      {
        path: "/projects/SalesOverview.png",
        alt: t(
          "Sales overview with monthly revenue and category breakdown",
          "月度营收及品类分布总览",
        ),
      },
      {
        path: "/projects/Targeting.png",
        alt: t(
          "Revenue capture by targeting strategy",
          "不同客户筛选策略覆盖的收入",
        ),
      },
    ],
  },
  {
    slug: "targeted-campus-financial-aid-modeling",
    title: t("Campus Financial Aid", "校园助学金评估"),
    category: analytics,
    role: analyst,
    industry: t("Education", "教育"),
    date: "2025-08",
    icon: "finance",
    tech: ["Python", "TOPSIS", "K-means"],
    featured: true,
    github:
      "https://github.com/qiancheng435/targeted-campus-financial-aid-modeling",
    summary: t(
      "Used 23,000+ campus card transactions to model financial need and propose four aid tiers.",
      "基于 23,000 多笔校园卡交易评估经济需求，提出四档助学金分配方案。",
    ),
    sections: {
      overview: t(
        "In July and August 2025, I analyzed campus card spending patterns for more than 300 students.",
        "该项目于 2025 年 7 月至 8 月开展，分析了 300 多名学生的校园卡消费模式。",
      ),
      problem: t(
        "How can a university prioritize financial aid reviews when students spend similar amounts but have different daily routines?",
        "当学生消费总额相近、日常消费习惯却不同时，学校如何确定助学金审核的优先顺序？",
      ),
      responsibilities: t(
        "I cleaned campus card records in Python, built spending indicators and compared patterns across students.",
        "我用 Python 清洗校园卡记录，构建消费指标，并比较学生之间的消费模式。",
      ),
      approach: t(
        "I measured purchase frequency, average transaction size, low spending, location diversity, essential purchases, daily spending and volatility. Entropy weighting determined the contribution of each indicator to a TOPSIS ranking.",
        "我从消费频率、单笔均额、低消费行为、地点多样性、必要支出占比、日均消费和消费波动七个方面构建指标，采用熵权法确定权重，再用 TOPSIS 综合排序。",
      ),
      results: t(
        "The model identified 50 candidates for review. K-means clustering grouped them into four proposed aid tiers.",
        "模型筛选出 50 名候选人，再通过 K-means 聚类形成四个建议资助档次。",
      ),
      challenges: t(
        "Campus card records omit off-campus expenses. Spending patterns alone cannot establish a student’s eligibility for aid.",
        "校园卡数据无法覆盖校外支出，仅凭消费模式无法判定学生是否符合资助条件。",
      ),
    },
  },
  {
    slug: "birdsong-disturbance-analysis",
    title: t("Birdsong Disturbance", "城市公园鸟鸣干扰研究"),
    category: research,
    role: t("Capstone Researcher", "毕业项目研究员"),
    industry: t("Urban Ecology", "城市生态"),
    date: "2025-06",
    icon: "research",
    tech: ["R", "GLMM"],
    github: "https://github.com/qiancheng435/birdsong-disturbance-analysis",
    summary: t(
      "Studied how visitors and dogs affected birdsong across three Portland parks using 300+ field observations.",
      "通过 300 多条实地观察记录，研究波特兰三座公园中游客与犬只活动对鸟鸣的影响。",
    ),
    sections: {
      overview: t(
        "For my data science capstone, I analyzed field observations from three urban parks in Portland, Oregon, for an honors research project.",
        "在数据科学毕业项目中，我为一项荣誉研究分析了美国俄勒冈州波特兰三座城市公园的实地观察数据。",
      ),
      objectives: t(
        "Examine how singing and chirping vary with visitors, dog presence and leash use, with particular attention to Song Sparrows.",
        "研究游客活动、犬只出现及牵绳状态与鸟类鸣唱和短鸣的关系，重点关注歌带鹀。",
      ),
      approach: t(
        "I used exploratory analysis and chi-square tests, then fitted logistic regression and generalized linear mixed models in R to compare responses across species and sites.",
        "先进行探索性分析和卡方检验，再用 R 拟合逻辑回归和广义线性混合模型，比较不同鸟种和地点的反应。",
      ),
      results: t(
        "Dog-related activity stood out as a source of disturbance. I recommended clearer leash rules, dog-restricted areas and signs aimed at park visitors.",
        "研究发现犬只相关活动是重要干扰因素。我建议加强牵绳管理、划设犬只限制区域，并增设游客提示牌。",
      ),
    },
  },
  {
    slug: "snail-length-prediction",
    title: t("Snail Length Prediction", "蜗牛壳长预测"),
    category: t("Machine Learning", "机器学习"),
    role: t("Co-author", "共同作者"),
    industry: t("Biology", "生物学"),
    date: "2025-06",
    icon: "data",
    tech: ["R", "Bagging", "Random Forest"],
    github: "https://github.com/qiancheng435/snail-length-prediction",
    summary: t(
      "Compared regression and tree models to predict shell length from the shape of a snail’s shell.",
      "比较回归与树模型，利用蜗牛壳的形态特征预测壳长。",
    ),
    sections: {
      overview: t(
        "In this joint study, we explored which shell measurements best predict length in a cave-dwelling snail species.",
        "在这项合作研究中，我们分析了哪些形态测量值最能预测一种洞穴蜗牛的壳长。",
      ),
      approach: t(
        "We compared simple and multiple regression, examined interactions between shell type and aperture height, and tested bagging and random forests.",
        "我们比较一元和多元回归，检验壳型与壳口高度之间的交互作用，并测试装袋法与随机森林。",
      ),
      results: t(
        "Umbilicus length was the strongest individual predictor. The regression explained about 92% of the variation in log shell length. Bagging had lower prediction error than the random forest.",
        "脐孔长度是预测力最强的单项指标。回归模型解释了对数壳长约 92% 的变异，装袋法的预测误差低于随机森林。",
      ),
      challenges: t(
        "Regression residuals failed normality checks, so confidence and prediction intervals require caution.",
        "回归残差未通过正态性检验，因此需要谨慎解读置信区间和预测区间。",
      ),
    },
  },
  ...(process.env.NEXT_PUBLIC_SHOW_SAMPLES === "true" ? samples : []),
];
export const documented = projects.filter((p) => !p.sample);
export const technologies = (list: Project[]) =>
  [...new Set(list.flatMap((p) => p.tech))].sort();
