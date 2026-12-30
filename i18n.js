// Theme (day/night) and language (EN/中文) switching for the homepage.
// English text lives in index.html; elements marked with data-i18n get their
// Chinese version from the dictionary below. The original English is captured
// from the DOM on load, so edits to index.html keep working in English.

const I18N_ZH = {
  'nav.about': '关于',
  'nav.research': '研究',
  'nav.projects': '项目',
  'nav.news': '动态',
  'nav.publications': '论文',
  'nav.awards': '荣誉',
  'nav.services': '服务',
  'nav.misc': '其他',
  'nav.blog': '博客',

  'quote': '理解智能——于心智，亦于机器。',
  'header.name': '刘滨闻',
  'header.subtitle': '人工智能方向博士研究生 • 西安交通大学',
  'header.email': '<i class="fas fa-envelope"></i>liubinwen [at] stu [dot] xjtu [dot] edu [dot] cn',

  'about.intro': '你好！我是西安交通大学人工智能专业一年级直博生，导师为 ' +
    '<a href="https://scholar.google.com/citations?user=mq6tPX4AAAAJ&hl=en">陈霸东</a> 教授与 ' +
    '<a href="https://scholar.google.com/citations?user=6mMSxZYAAAAJ&hl=en">郑凯中</a> 老师。',

  'research.title': '研究方向',
  'research.p1': '我的研究兴趣位于<strong>人工智能</strong>、<strong>认知科学</strong>与<strong>脑科学</strong>的交叉地带，' +
    '核心关切是：智能系统如何形成<strong>内部表征</strong>，利用这些表征推理，并理解其他智能体的<strong>信念与意图</strong>。' +
    '在脑影像分析、脑信号解码与表征学习相关知识积累的基础上，我当前重点关注大语言模型的<strong>潜在推理</strong>、' +
    '<strong>机制可解释性</strong>与<strong>可控干预</strong>，以及多智能体之间的<strong>潜在空间通信</strong>和<strong>心智建模</strong>。',
  'research.p2': '我倾向于结合认知启发与机制验证，理解模型行为背后的计算过程，并探索更高效、可信、能够协作的智能体。' +
    '未来，我希望进一步连接<strong>内部表征</strong>、<strong>心智理论</strong>与<strong>协作决策</strong>，' +
    '研究智能体如何形成对自身、他者及环境的模型，并将其用于泛化、持续学习与人机协作。',

  'projects.title': '代表性项目',
  'news.title': '最新动态',
  'news.1': '[2026/10]：赴浙江杭州参加<em><strong>奇点科学会议（梦溪）</strong></em>，会议主题为“具身智能：AI 进入物理世界的科学奇点”，' +
    '并展示海报 "Tacit Understanding in Agent Collectives"。 <a href="files/singularity-2026-poster.pdf">[海报]</a>',
  'news.2': '[2026/9]：赴上海复旦大学参加<em><strong>脑科学与类脑研究</strong>国家科技重大专项（2025–2030）</em>季度研讨会。',
  'news.3': '[2026/4]：赴湖南长沙参加<em><strong>脑科学与类脑研究</strong>国家科技重大专项（2025–2030）</em>季度研讨会。',
  'news.4': '[2026/1]：作为参与成员出席在复旦大学举行的项目启动会。该项目<em>情感认知与道德推理驱动的类脑多智能体社会交互系统研究</em>' +
    '获批<em><strong>脑科学与类脑研究</strong>国家科技重大专项（2025–2030）</em>立项。',
  'news.5': '[2025/10]：通过直博项目进入人机混合增强智能全国重点实验室 & 人工智能与机器人研究所（IAIR）。',

  'pubs.selected': '代表性论文',
  'pubs.all': '全部论文',
  'pubs.showAll': '显示全部',
  'pubs.showSelected': '仅显示代表作',

  'awards.title': '荣誉与奖项',
  'awards.1': '2026 中国智能车未来挑战赛（IVFC）国家决赛 二等奖（全国第三名，2026 年 12 月）',
  'awards.2': '🏆 冠军（元认知赛道）—— Kaggle / Google DeepMind 黑客松 "Measuring Progress Toward AGI: Cognitive Abilities"' +
    '（为学习、元认知、社会认知等认知能力设计评测基准） <a href="https://doi.org/10.34740/kaggle/w/77513">[证书]</a>',
  'awards.3': '第十一届全国大学生生物医学工程创新设计竞赛 三等奖（面向特种车辆驾驶员久坐疲劳干预的电热腰带） ' +
    '<a href="images/bme-competition-2026-certificate.png">[证书]</a>',
  'awards.4': '西安交通大学钱学森学院 2026 届荣誉毕业生优秀代表',
  'awards.5': 'Kaggle Deep Past Challenge —— 阿卡德语至英语翻译（4000 年前古亚述楔形文字的机器翻译）',
  'awards.6': '西安交通大学第十三届职业规划大赛 院级三等奖（人工智能学院，2026 年 12 月）',
  'awards.7': '西安交通大学 2024–2025 学年社会活动先进个人',
  'awards.8': '第十三届"中国软件杯"大学生软件设计大赛 三等奖',
  'awards.9': '美国大学生数学建模竞赛（MCM）H 奖',
  'awards.10': '"外研社·国才杯"全国大学生外语能力大赛（英语写作）银奖',

  'services.title': '学术服务',
  'services.reviewer': '审稿人',
  'services.reviewer.1': 'ICLR 2027（审稿 2 篇）',
  'services.reviewer.2': 'CVPR 2027（审稿 1 篇）',
  'services.volunteer': '志愿者',
  'services.volunteer.1': '第二届中国具身智能与系统大会（CEAIS 2025）"情感具身智能"分论坛志愿者，中国西安，2025 年 11 月',
  'services.studentUnion': '研究生会',
  'services.studentUnion.1': '西安交通大学人工智能学院研究生会院级常务代表（2026–2027）',

  'misc.title': '其他',
  'misc.1': '曾受 Douglas Hofstadter 与 Karl Friston 启发',

  'footer.updated': '最后更新：',
  'footer.rights': '。保留所有权利。',

  'toggle.theme.toDark': '切换到夜间模式',
  'toggle.theme.toLight': '切换到日间模式',
  'toggle.lang': '切换到英文'
};

const I18N_EN_EXTRA = {
  'pubs.selected': 'Selected Publications',
  'pubs.all': 'All Publications',
  'pubs.showAll': 'Show All',
  'pubs.showSelected': 'Show Selected',
  'toggle.theme.toDark': 'Switch to night mode',
  'toggle.theme.toLight': 'Switch to day mode',
  'toggle.lang': 'Switch to Chinese'
};

const i18nEnglish = {};

function readPref(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function writePref(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
}

function getLang() {
  return document.documentElement.getAttribute('data-lang') === 'zh' ? 'zh' : 'en';
}

// Translate a key for code that renders text dynamically (see scripts.js)
function t(key) {
  if (getLang() === 'zh' && key in I18N_ZH) return I18N_ZH[key];
  return i18nEnglish[key] || I18N_EN_EXTRA[key] || key;
}

function applyLanguage(lang) {
  const root = document.documentElement;
  root.setAttribute('data-lang', lang);
  root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!(key in i18nEnglish)) i18nEnglish[key] = el.innerHTML;
    el.innerHTML = lang === 'zh' && key in I18N_ZH ? I18N_ZH[key] : i18nEnglish[key];
  });

  const langButton = document.getElementById('lang-toggle');
  if (langButton) {
    langButton.textContent = lang === 'zh' ? 'EN' : '中';
    langButton.setAttribute('aria-label', t('toggle.lang'));
    langButton.title = t('toggle.lang');
  }

  updateThemeButton();
  document.dispatchEvent(new CustomEvent('site:languagechange', { detail: { lang } }));
}

function updateThemeButton() {
  const themeButton = document.getElementById('theme-toggle');
  if (!themeButton) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  themeButton.innerHTML = `<i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}" aria-hidden="true"></i>`;
  const label = t(isDark ? 'toggle.theme.toLight' : 'toggle.theme.toDark');
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(readPref('site-lang') === 'zh' ? 'zh' : 'en');

  const themeButton = document.getElementById('theme-toggle');
  if (themeButton) {
    themeButton.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      writePref('site-theme', next);
      updateThemeButton();
    });
  }

  const langButton = document.getElementById('lang-toggle');
  if (langButton) {
    langButton.addEventListener('click', () => {
      const next = getLang() === 'zh' ? 'en' : 'zh';
      writePref('site-lang', next);
      applyLanguage(next);
    });
  }
});
