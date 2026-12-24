import { dePaulCourses, portlandCourses } from "./courses";
import {
  pair as t,
  type Profile,
  type Experience,
  type Education,
  type Certification,
  type SkillGroup,
} from "@/types/portfolio";

export const profile: Profile = {
  name: t("Cheng Qian", "钱铖"),
  initials: "CQ",
  specialty: t("Data Analytics & Business Intelligence", "数据分析与商业智能"),
  intro: t(
    "I study Business Analytics and Artificial Intelligence at DePaul University and use statistical analysis, data visualization and predictive modeling to help teams make better business decisions.",
    "我在德保罗大学攻读商业分析与人工智能硕士，运用统计分析、数据可视化和预测建模支持业务决策。",
  ),
  about: t(
    "I’m a graduate student in Business Analytics and Artificial Intelligence at DePaul University with a bachelor’s degree in Data Science. I use Python, R, SQL, Tableau and Excel to check data quality, analyze complex datasets and turn findings into dashboards and reports that help teams make decisions.",
    "我在德保罗大学攻读商业分析与人工智能硕士，本科专业是数据科学。我使用 Python、R、SQL、Tableau 和 Excel 核验数据质量、分析复杂数据集，并通过仪表板和报告帮助团队明确下一步行动。",
  ),
  focus: t(
    "I combine statistical analysis, data visualization and predictive modeling to solve business problems. My focus is on identifying opportunities for growth and helping teams improve operational efficiency.",
    "我结合统计分析、数据可视化和预测建模，解决实际业务问题，帮助团队发现增长机会、提升运营效率。",
  ),
  github: "https://github.com/qiancheng435",
  tableau: "https://public.tableau.com/app/profile/jinxiuprospect",
  kaggle: "https://www.kaggle.com/qiancheng435",
  linkedin: "https://www.linkedin.com/in/qiancheng435",
  resume: "/resume/Cheng-Qian.pdf",
  email: "qiancheng435@gmail.com",
  location: t("Chicago, IL", "美国伊利诺伊州芝加哥"),
  available: true,
  workModes: t("On-site, hybrid or remote", "接受现场、混合或远程办公"),
};
export const experience: Experience[] = [
  {
    company: t(
      "Guangzhou Urban Planning Survey and Design Research Institute",
      "广州市城市规划勘测设计研究院",
    ),
    position: t(
      "Land and Spatial Planning Research Assistant",
      "国土空间规划研究助理",
    ),
    location: t("Guangzhou, China", "中国广州"),
    dates: t("Jun 2026 - Aug 2026", "2026 年 6 月至 8 月"),
    bullets: [
      t(
        "Built an automated Python web search using Serper API and government data sources to identify, retrieve, and structure agricultural enterprises, industrial projects, parks, and production bases across Guangzhou, replacing manual multi-source research with a scalable data collection workflow.",
        "使用 Python、Serper API 和政府数据源构建自动化网络检索流程，识别、获取并结构化整理广州各地农业企业、产业项目、园区和生产基地的信息，用可扩展的数据采集流程替代多来源人工检索。",
      ),
      t(
        "Integrated and validated multi-source datasets combining government records, enterprise attributes, Baidu/Amap POI data, geographic coordinates, production value, supply chain system, and industry classifications; performed geocoding, coordinate transformation, deduplication, and data-quality checks to improve dataset reliability.",
        "整合并核验政府记录、企业属性、百度地图与高德地图兴趣点、地理坐标、产值、供应链体系及行业分类等多源数据，开展地理编码、坐标转换、去重和数据质量检查，提高数据可靠性。",
      ),
      t(
        "Analyzed the spatial distribution and industry composition of Guangzhou’s agricultural economy across districts and supply chain system, identifying geographic and sector-level patterns to support agricultural industry research, regional planning, and strategic decision-making.",
        "从行政区和供应链体系两个维度分析广州农业经济的空间分布和产业构成，识别地域与行业层面的规律，为农业产业研究、区域规划和战略决策提供支持。",
      ),
    ],
    skills: ["Python", "Serper API", "Baidu Maps", "Amap"],
  },
  {
    company: t("Portland State University", "波特兰州立大学"),
    position: t(
      "Maseeh College International Program Assistant",
      "马西工程与计算机科学学院国际项目助理",
    ),
    location: t("Portland, OR", "美国俄勒冈州波特兰"),
    dates: t("Sep 2024 – Jun 2025", "2024 年 9 月至 2025 年 6 月"),
    bullets: [
      t(
        "Supported instructors serving 100+ students by reviewing coursework, providing structured feedback, and coordinating academic support in a remote learning environment.",
        "协助为 100 多名学生授课的教师批阅作业、提供结构化反馈，并在远程教学环境中协调学业支持。",
      ),
      t(
        "Consolidated, standardized, and translated course information in Excel to develop a bilingual course catalog, improving accessibility of program information for prospective students.",
        "使用 Excel 汇总、规范和翻译课程信息，编制双语课程目录，方便有意申请的学生了解项目信息。",
      ),
      t(
        "Coordinated student engagement activities and designed promotional materials in Canva, supporting event outreach and student participation across international programs.",
        "协调学生参与活动，并使用 Canva 设计宣传材料，支持国际项目的活动推广和学生参与。",
      ),
    ],
    skills: ["Excel", "Canva"],
  },
];
export const education: Education[] = [
  {
    logo: "/education/depaul.svg",
    university: t("DePaul University", "德保罗大学"),
    degree: t(
      "Master of Science in Business Analytics and Artificial Intelligence",
      "商业分析与人工智能理学硕士",
    ),
    location: t("Chicago, IL", "芝加哥"),
    graduation: t("Expected Jun 2028", "预计 2028 年 6 月毕业"),
    gpa: "4.00",
    honors: t("Dean’s Scholarship", "院长奖学金"),
    coursework: dePaulCourses,
  },
  {
    logo: "/education/portland-state.svg",
    university: t("Portland State University", "波特兰州立大学"),
    degree: t("Bachelor of Science in Data Science", "数据科学理学学士"),
    location: t("Portland, OR", "波特兰"),
    graduation: t("Sep 2019 – Dec 2025", "2019 年 9 月至 2025 年 12 月"),
    gpa: "3.55",
    honors: t(
      "Dean’s List (3 terms) · Out-of-State Opportunity Scholarship",
      "三次入选院长荣誉名单 · 州外学生机会奖学金",
    ),
    coursework: portlandCourses,
    previewCodes: [
      "STAT 363",
      "STAT 364",
      "STAT 387",
      "STAT 409",
      "CS 486",
      "MTH 371",
    ],
  },
];
export const certifications: Certification[] = [];
export const skills: SkillGroup[] = [
  {
    name: t("Programming & Libraries", "编程与程序库"),
    skills: ["Python", "SQL", "R", "pandas", "NumPy", "scikit-learn"],
  },
  {
    name: t("Data Analytics", "数据分析"),
    skills: [
      "EDA",
      "RFM",
      t("Data cleaning", "数据清洗"),
      t("Data validation", "数据验证"),
      t("Feature engineering", "特征工程"),
    ],
  },
  {
    name: t("Statistical Modeling", "统计建模"),
    skills: [
      "ANOVA",
      "GLMM",
      t("Hypothesis testing", "假设检验"),
      t("Regression", "回归分析"),
      t("Statistical inference", "统计推断"),
    ],
  },
  {
    name: t("Machine Learning", "机器学习"),
    skills: [
      "KNN",
      "SVM",
      "PCA",
      "K-means",
      t("Random forests", "随机森林"),
      t("Gradient boosting", "梯度提升"),
      t("Cross-validation", "交叉验证"),
    ],
  },
  {
    name: t("Visualization & Reporting", "可视化与报告"),
    skills: ["Tableau", "Power BI", "Excel", "SPSS"],
  },
  {
    name: t("Databases & Tools", "数据库与工具"),
    skills: ["DuckDB", "Access", "Parquet", "Jupyter", "Git"],
  },
];
