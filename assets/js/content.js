/**
 * ============================================================================
 * Rongjin Zheng — 个人主页内容配置文件（后续更新只需修改本文件）
 * ============================================================================
 * 说明：
 * 1. 如需开启中英文名每 5 秒轮播，将 profile.names 改为 ["你的中文名", "Rongjin Zheng"]
 * 2. 如需替换真实视频与封面：把 .mp4 和 .webp 放入 assets/media/ 目录，
 *    填入对应条目的 video / poster 路径即可自动替换内置的具身占位动画。
 * 3. Publications 默认优先展示 All（全部 5 篇），点击 Selected 筛选你的 3 篇一作/共一工作。
 * ============================================================================
 */
window.SITE_CONTENT = {
  profile: {
    pageTitle: "Rongjin Zheng",
    // 如需开启中英文名轮播（李忆唐同款），改成 ["郑xx", "Rongjin Zheng"] 即可
    names: ["Rongjin Zheng"],
    role: "B.E. Student in Electronic Engineering",
    affiliation: "Central South University",
    affiliationUrl: "https://en.csu.edu.cn/",
    email: "zhengrongjin255@gmail.com",
    // 换成你的真实头像路径，例如 "assets/img/avatar.jpg"
    avatar: "assets/img/avatar.jpg",
    // 填入你的 Google Scholar / GitHub / CV / X 链接；留空的条目会自动隐藏
    socials: [
      { label: "Email", url: "mailto:zhengrongjin255@gmail.com", icon: "fa-regular fa-envelope" },
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=QqlkfXkAAAAJ&hl=en", icon: "ai ai-google-scholar" },
      { label: "GitHub", url: "https://github.com/rongjinzheng", icon: "fab fa-github" },
      { label: "X / Twitter", url: "https://x.com/allenzheng0114", icon: "fab fa-x-twitter" },
      { label: "CV", url: "assets/files/Rongjin_Zheng_CV.pdf", icon: "ai ai-cv" },
    ],
  },

  about: {
    paragraphs: [
      `I am a final-year undergraduate student in Electronic Engineering at <strong>Central South University</strong>, advised by Prof. <a href="https://changxu.xyz/" target="_blank" rel="noopener">Chang Xu</a> and Prof. <a href="https://xiusu.github.io/" target="_blank" rel="noopener">Xiu Su</a>. Previously, I was a Research Intern at the <strong>College of AI, Tsinghua University</strong>, advised by Prof. <a href="https://maureenzou.github.io/index.html" target="_blank" rel="noopener">Xueyan Zou</a>.`,
      `I will soon be joining Prof. <a href="https://www.weiyuliu.com/" target="_blank" rel="noopener">Weiyu Liu</a>'s group at the <strong>National University of Singapore (NUS)</strong> as a Research Intern.`,
      `<span class="notice-highlight">I am currently applying for Master's positions in Robotics in the U.S. and actively seeking Research Assistant (RA) positions for Fall 2027. Feel free to reach out via <a href="mailto:zhengrongjin255@gmail.com">email</a> if you are interested in my research!</span>`,
    ],
    mission:
      "My primary research goal is to leverage large-scale multimodal data and interaction experience to build generalizable robots capable of learning and performing diverse human skills.",
  },

  interests: [
    {
      title: "Robot Learning and Control",
      detail: "Generalizable dexterous robot manipulation, Vision-Language-Action (VLA) models, and world models.",
    },
    {
      title: "Robot Hardware Design",
      detail: "Tactile sensing, scalable data-collection platforms, and hardware–algorithm co-design.",
    },
  ],

  // 默认显示前 4 条，第 5 条起自动折叠进 "Older news"
  news: [
    {
      date: "Dec 2026",
      html: `Two papers — <a href="#pub-dexmuse"><strong>DexMuse</strong></a> (co-first author) and <a href="#pub-elephant"><strong>Elephant</strong></a> — are accepted to <strong>ICLR 2027</strong>!`,
    },
    {
      date: "Sep 2026",
      html: `<a href="#pub-roboguardian"><strong>RoboGuardian</strong></a> is accepted to <strong>DAI 2026 (Oral)</strong>!`,
    },
    {
      date: "Apr 2026",
      html: `Joined the <strong>College of AI, Tsinghua University</strong> as a Research Intern, advised by Prof. <a href="https://maureenzou.github.io/index.html" target="_blank" rel="noopener">Xueyan Zou</a>.`,
    },
  ],

  // Selected Works：仅放已录用的一作 / 共一代表作（后续新论文录用后直接往数组里追加即可自动变为 2 列 / 3 列）
  selectedHighlights: [
    {
      title: "DexMuse",
      venue: "ICLR 2027 · Accept",
      url: "#pub-dexmuse",
      video: "",   // 填入 "assets/media/dexmuse.mp4" 即可自动播放动图/视频
      poster: "assets/media/dexmuse_overview.webp",
      posterFit: "contain",
    },
  ],

  publications: {
    // 默认优先展示 All；点击 Selected 仅展示一作 / 共一（selected: true）
    defaultView: "all",
    legend: "(* equal contribution · † advising / corresponding author)",
    items: [
      {
        id: "pub-dexmuse",
        year: 2027,
        selected: true,
        title: "Grounding Vision, Touch, and Sound for Contact-Rich Dexterous Manipulation",
        url: "",
        authors: [
          { name: "Guangqi Jiang*", role: "", url: "https://luccachiang.github.io/" },
          { name: "Rongjin Zheng*", role: "first" },
          { name: "Ningyue Wang", role: "" },
          { name: "Yuxuan Xu", role: "" },
          { name: "Jiaqi Li", role: "" },
          { name: "Xiaokang Sun", role: "", url: "https://studeas.github.io/" },
          { name: "Xueyan Zou", role: "", url: "https://maureenzou.github.io/index.html" },
        ],
        venue: "International Conference on Learning Representations (ICLR), 2027.",
        venueShort: "ICLR 2027",
        award: "Accepted",
        tldr: "Fingertip-grounded fusion of vision, touch, and sound for contact-rich dexterous manipulation.",
        poster: "assets/media/dexmuse_overview.webp",
        posterFit: "contain",
        video: "",
        githubFirstAuthor: true,
        links: {
          project: "",
          paper: "",
          code: "",
          video: "",
        },
        bibtex: `@inproceedings{jiang2027dexmuse,
  title     = {Grounding Vision, Touch, and Sound for Contact-Rich Dexterous Manipulation},
  author    = {Jiang, Guangqi and Zheng, Rongjin and Wang, Ningyue and Xu, Yuxuan and Li, Jiaqi and Sun, Xiaokang and Zou, Xueyan},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}`,
      },
      {
        id: "pub-elephant",
        year: 2027,
        selected: false,
        title: "Elephant: Recognize and Reconstruct the World Blindly",
        url: "",
        authors: [
          { name: "Jiaqi Li", role: "" },
          { name: "Ningyue Wang", role: "" },
          { name: "Mengyu Chen", role: "" },
          { name: "Sirui Li", role: "" },
          { name: "Rongjin Zheng", role: "me" },
          { name: "Jingchen Nie", role: "" },
          { name: "Jia Jia", role: "", url: "https://hcsi.cs.tsinghua.edu.cn/jiajia" },
          { name: "Xiaowen Chu", role: "", url: "https://facultyprofiles.hkust-gz.edu.cn/faculty-personal-page/CHU-Xiaowen/xwchu" },
          { name: "Xueyan Zou", role: "", url: "https://maureenzou.github.io/index.html" },
        ],
        venue: "International Conference on Learning Representations (ICLR), 2027.",
        venueShort: "ICLR 2027",
        award: "Accepted",
        tldr: "Joint 3D shape reconstruction and object recognition from sparse blind touch.",
        poster: "assets/media/elephant_overview.png",
        posterFit: "contain",
        video: "",
        githubFirstAuthor: false,
        links: {
          project: "",
          paper: "",
          code: "",
        },
        bibtex: `@inproceedings{li2027elephant,
  title     = {Elephant: Recognize and Reconstruct the World Blindly},
  author    = {Li, Jiaqi and Wang, Ningyue and Chen, Mengyu and Li, Sirui and Zheng, Rongjin and Nie, Jingchen and Jia, Jia and Chu, Xiaowen and Zou, Xueyan},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}`,
      },
      {
        id: "pub-roboguardian",
        year: 2026,
        selected: false,
        title: "RoboGuardian: Fault-Aware Execution and Memory Maintenance for Embodied Agent Harness Frameworks",
        url: "https://tsuki-gor.github.io/RoboGuardian/",
        authors: [
          { name: "Zijie Gao", role: "" },
          { name: "Chenxu Li", role: "", url: "https://chenxuli-cxli.github.io/" },
          { name: "Zixuan Chen", role: "", url: "https://chenzixuan99.github.io/homepage/" },
          { name: "Jiapeng Xu", role: "" },
          { name: "Wenquan Zhang", role: "" },
          { name: "Yizhou Zhu", role: "" },
          { name: "Rongjin Zheng", role: "me" },
          { name: "Xinke Wang", role: "" },
          { name: "Jieqi Shi†", role: "", url: "https://jayceeshi.github.io/" },
          { name: "Jing Huo†", role: "", url: "https://cs.nju.edu.cn/huojing/" },
          { name: "Yang Gao†", role: "", url: "https://is.nju.edu.cn/gy_en/main.htm" },
        ],
        venue: "International Conference on Distributed Artificial Intelligence (DAI), 2026.",
        venueShort: "DAI 2026",
        award: "Oral",
        tldr: "Physical-effect verification and receipt-gated memory for reliable embodied agent execution.",
        poster: "assets/media/roboguardian_pipeline.png",
        posterFit: "contain",
        video: "",
        githubFirstAuthor: false,
        links: {
          project: "https://tsuki-gor.github.io/RoboGuardian/",
          paper: "",
          code: "",
        },
        bibtex: `@inproceedings{gao2026roboguardian,
  title     = {RoboGuardian: Fault-Aware Execution and Memory Maintenance for Embodied Agent Harness Frameworks},
  author    = {Gao, Zijie and Li, Chenxu and Chen, Zixuan and Xu, Jiapeng and Zhang, Wenquan and Zhu, Yizhou and Zheng, Rongjin and Wang, Xinke and Shi, Jieqi and Huo, Jing and Gao, Yang},
  booktitle = {International Conference on Distributed Artificial Intelligence (DAI)},
  year      = {2026}
}`,
      },
    ],
  },

  projects: [
    {
      title: "xArm-XHand Teleoperation and Data Collection Platform",
      year: "2026",
      bullets: [
        "Built an <strong>xArm-XHand</strong> teleoperation platform with RGB-D cameras and Meta Quest / GELLO control, integrating coordinate calibration, robot-hand command mapping, and workspace safety limits.",
        "Developed a <strong>synchronized data-collection pipeline</strong> for RGB-D images, robot and hand states, end-effector poses, and operator commands, with trajectory validation and offline replay for imitation learning.",
      ],
    },
    {
      title: "Tactile Sensor Fabrication: FlexiTac and eFlesh",
      year: "2026",
      bullets: [
        "Fabricated <strong>FlexiTac</strong> tactile sensors using FPC–Velostat–FPC laminates, integrated sensor arrays and readout electronics, and implemented multiplexed scanning, baseline calibration, and real-time pressure-map visualization.",
        "Built <strong>eFlesh</strong> magnetic tactile sensors by 3D-printing compliant TPU microstructures with embedded magnets and assembling magnetometer boards, then validated contact-induced deformation signals through repeated contact tests.",
      ],
    },
  ],

  awards: [
    { year: "2024–2026", title: "University First-Class Scholarship", detail: "Central South University" },
    { year: "2025", title: "Xiaomi Special Scholarship", detail: "Top 10 university-wide" },
    { year: "2024", title: "National Scholarship", detail: "Ministry of Education" },
  ],
};
