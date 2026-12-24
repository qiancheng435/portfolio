import { pair as t, type Text } from "@/types/portfolio";

type Moment = {
  src: string;
  event: Text;
  title: Text;
  alt: Text;
  position: string;
};

export const moments: Moment[] = [
  {
    src: "/moments/turkey-trot.jpg",
    event: t("Turkey Trot 8K", "火鸡跑 · 8 公里"),
    title: t("Running My First Race", "第一次参加跑步比赛"),
    alt: t(
      "Wearing my medal and holding race bib 7811 at the finish.",
      "赛后戴着奖牌，手持 7811 号号码布。",
    ),
    position: "50% 57%",
  },
  {
    src: "/moments/graduation.jpg",
    event: t("Portland State University", "波特兰州立大学"),
    title: t("Celebrating Graduation", "庆祝毕业"),
    alt: t(
      "In my cap and gown beside the Portland State University sign.",
      "穿着学士服在波特兰州立大学校牌旁合影。",
    ),
    position: "50% 82%",
  },
  {
    src: "/moments/poster.jpg",
    event: t("Healthcare System Poster Session", "医疗体系海报展示会"),
    title: t("Presenting Medicare for All", "展示全民医保方案"),
    alt: t(
      "Our team beside our poster on the U.S. healthcare system.",
      "团队成员在介绍美国医疗体系的海报旁合影。",
    ),
    position: "50% 48%",
  },
  {
    src: "/moments/pantry.jpg",
    event: t("Community Service", "社区服务"),
    title: t("Volunteering at a Food Pantry", "在食物援助站做志愿者"),
    alt: t(
      "Wearing a mask beside shelves of donated food and fresh produce.",
      "戴着口罩，身旁的货架上摆着食品和新鲜果蔬。",
    ),
    position: "87% 50%",
  },
  {
    src: "/moments/dumplings.jpg",
    event: t("Thanksgiving", "感恩节"),
    title: t("Making Dumplings Together", "和朋友一起包饺子"),
    alt: t(
      "Four of us at the kitchen counter with dough and a rolling pin.",
      "四个人围在厨房台面旁，桌上放着面团和擀面杖。",
    ),
    position: "33% 50%",
  },
  {
    src: "/moments/retreat.jpg",
    event: t("Youth Retreat", "青年营会"),
    title: t("Gathering with Friends", "与朋友们相聚"),
    alt: t(
      "Our retreat group posing together on a small stage.",
      "参加青年营会的伙伴们在小舞台上合影。",
    ),
    position: "50% 65%",
  },
];
