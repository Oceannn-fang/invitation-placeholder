// 奶蛙版约会邀请配置（占位版独立站点）
// 固定称呼为 hbr，打开后跳过填名字，直接进入提问页。
const SHARED_CONFIG = {
  invitationId: "naiwa-date-20261223",
  // 通知反馈：下面三种任选其一填好即可，都留空时页面走「复制回复」本地兜底，对方复制后贴回给你。
  // 1) Web3Forms 邮件通知：打开 https://web3forms.com 输入邮箱，把邮件里收到的 Access Key 填到 web3formsKey（免费 250 条/月）。
  // 2) Server酱 微信通知：打开 https://sct.ftqq.com 微信扫码，把拿到的 SendKey 填到 serverChanKey（免费每天 5 条）。
  // 3) Formspree：endpoint 填 https://formspree.io/f/xxxx（免费 50 条/月）。
  // notifyProvider 留空时按 web3formsKey > serverChanKey > endpoint 自动选；也可写死 "web3forms" | "serverchan" | "formspree"。
  notifyProvider: "web3forms",
  web3formsKey: "814bfbac-88d2-427b-9e46-1b4fc3b24fac",
  serverChanKey: "SCT508208TXzAvCVDmQa5vcLhSLAd6pfuO",
  endpoint: "https://formspree.io/f/【待填】",
  emailSubject: "奶蛙约会邀请有回复啦",
  timezone: "Asia/Shanghai",
  event: { title: "奶蛙约会", durationMinutes: 120 },

  theme: "blush", // 在 style.css 中已改成奶油黄 + 草莓粉 + 奶白
  effect: "hearts", // confetti | hearts | stars | balloons | snow | roses

  // 七个主图位（素材均来自本地 gifs/，不热链；统一用 WebP，避免 webm 视频在微信内置浏览器无法播放）
  // 动图用 -min.webp（24fps、体积更小）；poster 是静态首帧，加载完成前先显示，避免边下边播卡顿
  images: {
    open:    { url: "gifs/naiwa-open-phone.webp" },
    ask:     { url: "gifs/naiwa-ask-stare-min.webp", poster: "gifs/naiwa-ask-stare-poster.webp" },
    sad:     { url: "gifs/naiwa-sad-opt.webp" },
    happy:   { url: "gifs/naiwa-happy-wave-min.webp", poster: "gifs/naiwa-happy-wave-poster.webp" },
    note:    { url: "gifs/naiwa-ticket-opt.webp" },
    success: { url: "gifs/naiwa-success-opt.webp" },
    forced:  { url: "gifs/naiwa-mustgo-min.webp", poster: "gifs/naiwa-mustgo-poster.webp" },
  },

  sadText: "真的不和奶蛙一起出去吗……",
  // 1–3 撒娇挽留，4–7 委屈，8–9 生气，第 10 条后进入「拒绝无效」页
  noMessages: [
    "再想想嘛～",
    "真的不要吗？",
    "就陪奶蛙出去一次嘛",
    "你忍心这样拒绝奶蛙吗……",
    "奶蛙有点委屈，眼眶都红了",
    "是不是奶蛙哪里做得不够好……",
    "呜……奶蛙真的会难过的",
    "哼！奶蛙生气了，哄不好的那种！",
    "我的拳头想喝血了！！",
    "拒绝无效！今天你去也得去！",
  ],

  // 见面地点不再写死，改成让对方选由谁来定
  placeQuestion: {
    title: "见面地点谁来定？",
    options: [
      { key: "naiwa", label: "奶蛙来定" },
      { key: "you", label: "你来定" },
    ],
  },

  // 活动（固定这些选项，可多选）
  activities: ["吃好吃的", "喝酒", "散步", "逛公园", "咖啡店", "你来定"],

  // 勾选的活动名里包含 foodTriggerKeywords 进入「想吃的类型」；包含 alcoholKeywords 则把酒类细分显示出来
  foodTriggerKeywords: ["吃", "美食", "探店"],
  alcoholKeywords: ["喝酒"],

  // 美食大类（可多选）：name 是类型，meta 是具体例子，可带 emoji
  foodPicks: [
    { name: "🍝 西餐", meta: "牛排、意面、披萨" },
    { name: "🍣 日料", meta: "寿司、刺身、烧鸟" },
    { name: "🍢 烧烤", meta: "烤串、炭火烤肉" },
    { name: "🍲 火锅", meta: "川味、潮汕牛肉" },
    { name: "🌶️ 川湘菜", meta: "小炒肉、酸菜鱼" },
    { name: "🥟 本地菜", meta: "家常菜、地方特色" },
    { name: "🍜 面馆粉面", meta: "拉面、米粉、馄饨" },
    { name: "🥢 韩餐", meta: "烤肉、炸鸡、泡菜" },
    { name: "🍛 东南亚菜", meta: "泰餐、越南粉" },
    { name: "🥗 轻食简餐", meta: "三明治、沙拉" },
    { name: "🍰 甜品", meta: "蛋糕、舒芙蕾" },
    { name: "🍖 小吃夜宵", meta: "小龙虾、串串" },
  ],

  // 没选「喝酒」时，随餐可选的常见饮品（可不选）
  drinks: ["奶茶", "柠檬茶", "咖啡", "豆浆", "果汁", "汽水", "不喝啦"],

  // 选了「喝酒」时，酒类细分
  alcoholChoices: ["调酒", "精酿", "自然酒", "在家喝"],
};

window.CONFIG = Object.assign({}, SHARED_CONFIG, {
  variant: "placeholder",
  askName: false,
  recipientName: "hbr",
});
