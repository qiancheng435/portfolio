import { pair as t, type Course } from "@/types/portfolio";

function management(number: number, en: string, zh: string): Course {
  return {
    code: "MGT " + number,
    name: t(en, zh),
    url: "https://catalog.depaul.edu/search/?P=MGT%20" + number,
  };
}
export const dePaulCourses = [
  management(506, "Prescriptive Analytics for Managers", "管理者的决策分析"),
  management(
    567,
    "Statistical Tools for Business Analytics",
    "商业分析统计工具",
  ),
  management(585, "Fundamentals of Business Analytics", "商业分析基础"),
  management(586, "Data Visualization and Storytelling", "数据可视化与叙事"),
  management(588, "Database Management Systems", "数据库管理系统"),
  management(594, "Predictive AI for Managers", "管理者的预测型人工智能"),
];

const subjects = {
  CS: "cs-computer-science",
  MTH: "mth-mathematical-sciences",
  PHL: "phl-philosophy",
  STAT: "stat-statistics",
};

// Older catalogs preserve the course numbers in use before renumbering.
function psu(
  code: `${keyof typeof subjects} ${string}`,
  en: string,
  zh: string,
  year = "2025-2026",
): Course {
  const [subject, number] = code.split(" ") as [keyof typeof subjects, string];
  const path = `${subjects[subject]}/${number[0]}00/${subject.toLowerCase()}-${number.toLowerCase()}`;
  return {
    code,
    name: t(en, zh),
    url: `https://pdx.smartcatalogiq.com/en/${year}/bulletin/courses/${path}`,
  };
}

// Subject priority for analytics and BI, then ascending course number.
// PSU records the transferred UNIX course as CS LD, without a numeric code.
export const portlandCourses: Course[] = [
  psu("STAT 361", "Introduction to Statistical Methods", "统计方法导论"),
  psu(
    "STAT 363",
    "Statistical Computing and Data Visualization in R",
    "R 统计计算与数据可视化",
  ),
  psu("STAT 364", "Modern Regression Analysis", "现代回归分析"),
  psu("STAT 387", "Introduction to Statistical Learning", "统计学习导论"),
  psu("STAT 409", "Data Science Practicum", "数据科学实践"),
  psu(
    "STAT 451",
    "Applied Statistics for Engineers and Scientists I",
    "工程与科学应用统计 I",
  ),
  psu(
    "STAT 452",
    "Applied Statistics for Engineers and Scientists II",
    "工程与科学应用统计 II",
  ),

  psu("CS 161", "Introduction to Computer Science I", "计算机科学导论 I"),
  psu("CS 162", "Introduction to Computer Science II", "计算机科学导论 II"),
  psu("CS 163", "Data Structures", "数据结构"),
  psu("CS 201", "Computer Systems Programming", "计算机系统编程", "2022-2023"),
  psu("CS 250", "Discrete Structures I", "离散结构 I"),
  psu("CS 284", "Algorithmic Thinking", "算法思维"),
  psu(
    "CS 486",
    "Introduction to Database Management Systems",
    "数据库管理系统导论",
  ),
  {
    code: "CS LD",
    name: t("Introduction to UNIX", "UNIX 入门"),
    url: "https://www.pcc.edu/ccog/archive/cs/140u/201403/",
  },

  psu("MTH 231", "Data Science Seminar", "数据科学研讨课"),
  psu("MTH 251", "Calculus I", "微积分 I", "2022-2023"),
  psu("MTH 252", "Calculus II", "微积分 II", "2022-2023"),
  psu("MTH 253", "Calculus III", "微积分 III", "2022-2023"),
  psu("MTH 261", "Introduction to Linear Algebra", "线性代数导论"),
  psu("MTH 343", "Applied Linear Algebra", "应用线性代数"),
  psu("MTH 356", "Discrete Mathematics", "离散数学"),
  psu("MTH 371", "Large-Scale Data Algorithms", "大规模数据算法"),

  psu("PHL 314U", "Computer Ethics", "计算机伦理"),
];
