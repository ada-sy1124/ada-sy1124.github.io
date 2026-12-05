// 在这里填写个人资料。保留引号和逗号；不需要的列表项可直接删除。
// 也可以填写「个人资料模板.md」后交给我更新网站。
window.PERSONAL_SITE = {
  name: "你的名字",
  brand: "我的个人主页",
  pageTitle: "我的个人主页",
  description: "一个关于我、我的经历与作品的个人空间。",
  role: "你的身份 / 研究方向 / 热爱之事",
  intro: "在这里写下一段简短的自我介绍。让初次见面的人，认识你的方向、热爱，以及正在做的事。",
  tagline: "保持好奇，慢慢生长。",

  // 照片放入 assets 文件夹，再填写相对路径，例如 assets/portrait.jpg。
  // 留空时展示花朵插画，不会显示损坏的图片。
  portrait: "",
  portraitAlt: "我的照片",

  about: [
    "这里是你的自我介绍。可以聊聊你的学习或工作背景，是什么让你对现在的方向产生兴趣，以及你希望继续探索什么。",
    "也可以写一点生活里的自己：一本喜欢的书、一项坚持的爱好，或一个正在实现的小目标。不必面面俱到，真实就很好。"
  ],
  interests: ["你的专业方向", "你的兴趣爱好", "正在探索的事"],
  facts: [
    { label: "目前的身份", value: "填写你的职业或专业" },
    { label: "生活坐标", value: "填写你所在的城市" },
    { label: "最近在做", value: "填写正在投入的一件事" }
  ],
  experience: [
    {
      period: "开始时间 — 现在",
      organization: "你的学校 / 公司 / 团队",
      role: "专业、学位或职位",
      description: "用两三句话介绍这段经历，以及你在其中完成的事、学到的东西。"
    },
    {
      period: "开始时间 — 结束时间",
      organization: "另一段值得记录的经历",
      role: "你的角色",
      description: "可以是教育经历、实习、研究、志愿活动，或一段对你有意义的探索。"
    }
  ],
  projects: [
    {
      category: "项目展示",
      title: "你的项目名称",
      description: "介绍项目解决了什么问题、你负责的部分，以及最终完成的成果。",
      tags: ["关键词", "技术 / 工具"],
      style: "lilac",
      image: "",
      imageAlt: "",
      url: ""
    },
    {
      category: "研究 / 写作",
      title: "你的研究或文章",
      description: "介绍一个研究课题、一篇文章，或一次值得分享的深入思考。",
      tags: ["研究方向", "文章主题"],
      style: "peach",
      image: "",
      imageAlt: "",
      url: ""
    },
    {
      category: "更多创作",
      title: "你的另一件作品",
      description: "也可以放摄影、设计、开源贡献，或任何你愿意展示的个人创作。",
      tags: ["作品类型", "兴趣方向"],
      style: "mint",
      image: "",
      imageAlt: "",
      url: ""
    }
  ],
  contactMessage: "有共同的兴趣，或想聊聊新的想法？欢迎联系我。",
  // 邮箱留空时不会显示邮箱链接，也不会编造联系方式。
  email: "",
  socialLinks: [
    { label: "GitHub", text: "@ada-sy1124", url: "https://github.com/ada-sy1124" },
    // 可以追加：{ label: "个人博客", text: "我的文字", url: "https://你的域名" }
  ],
  contactPlaceholder: "邮箱及其他社交平台 · 等你补充",
  footerNote: "给想法一个地方，给生活一点留白。"
};
