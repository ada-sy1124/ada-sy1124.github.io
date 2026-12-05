// 填写个人资料，或把「个人资料模板.md」填好后交给我更新。
// 列表可以增加、删减；不需要的栏目设为 []，就会自动隐藏。
window.PERSONAL_SITE = {
  name: "你的名字",
  pageTitle: "我的个人主页",
  description: "个人简介、研究兴趣、教育经历与项目。",
  role: "你的身份 · 学校或机构",
  intro: "在这里写两三句话，介绍你的学习或工作背景，以及目前关注的问题。",
  about: [], // 需要补充段落时填写，例如 ["第二段介绍。"]。

  // 图片放入 assets/ 后填写相对路径。留空或加载失败时显示简单占位框。
  // 不需要照片区域时，把 showPortrait 改为 false。
  showPortrait: true,
  portrait: "",
  portraitAlt: "我的照片",

  interests: ["研究方向一", "研究方向二", "研究方向三"],
  experience: [
    {
      period: "20XX — 至今",
      organization: "学校或机构名称",
      role: "学位 / 专业 / 职位",
      description: ""
    },
    {
      period: "20XX — 20XX",
      organization: "学校或机构名称",
      role: "学位 / 专业 / 职位",
      description: ""
    }
  ],
  projects: [
    {
      title: "论文或项目名称",
      metadata: "", // 可选：作者、发表时间或期刊 / 会议。
      description: "用一两句话说明研究的问题、你的工作或主要成果。",
      links: [] // 例如 [{ label: "论文", url: "https://example.com/paper" }]
    },
    {
      title: "另一项研究或项目",
      metadata: "",
      description: "填写简短介绍，也可以附上论文、代码或项目链接。",
      links: []
    }
  ],

  // 填写邮箱后，顶部的「邮箱待填写」会自动替换为真实邮箱链接。
  email: "",
  contactPlaceholder: "邮箱待填写", // 改为 "" 可隐藏此提示。
  socialLinks: [
    { label: "GitHub", url: "https://github.com/ada-sy1124" }
  ]
};
