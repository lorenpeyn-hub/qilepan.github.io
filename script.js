/* ============================================================
   Loren Peyn — site script
   Handles: bilingual toggle, scroll-reveal, smooth UX touches.
   ============================================================ */

(function () {
  'use strict';

  /* ---------- I18N dictionary ---------- */
  const I18N = {
    en: {
      'nav.about':        'About',
      'nav.work':         'Work',
      'nav.timeline':     'Path',
      'nav.contact':      'Contact',

      'hero.issue':       'Vol. 03 — Sydney Edition',
      'hero.line1':       'Loren Peyn',
      'hero.line2':       '潘其乐',
      'hero.lede':        'A writer, observer, and student of digital communication — currently reading culture between Coventry and Sydney.',
      'hero.byline.role': 'Digital Communication & Culture',
      'hero.byline.school':'The University of Sydney',
      'hero.scroll':      'Begin reading',

      'about.title':      'A few words',
      'about.label':      '— Profile',
      'about.kv.name':    'Name',
      'about.kv.born':    'Born',
      'about.kv.based':   'Based in',
      'about.kv.field':   'Field',
      'about.kv.field.val':'Digital Culture, Media',
      'about.p1':         "I grew up between languages — Chinese at home, English in lecture halls — and that quiet translation has shaped how I read the world. My work sits at the meeting point of media, technology, and the small rituals that hold a culture together.",
      'about.p2':         "I studied Media at Coventry University, where I learned to take stories apart and put them back, more carefully. Now at the University of Sydney, I'm reading Digital Communication and Culture — asking what it means to write, watch, and be watched in 2026.",
      'about.p3':         "Outside of coursework you'll find me drafting essays nobody asked for, archiving Cantonese cinema, and arguing — gently — about whether the algorithm has a soul.",

      'work.title':       'Selected work',
      'work.read':        'Read →',
      'work.watch':       'Watch →',
      'work.subscribe':   'Subscribe →',
      'work.1.kind':      'Essay · 2025',
      'work.1.title':     'The Algorithm Has No Mother Tongue',
      'work.1.excerpt':   'On bilingual identity, recommender systems, and the strange comfort of being misread by a machine.',
      'work.2.kind':      'Short film · 2024',
      'work.2.title':     'Coventry, in passing',
      'work.2.excerpt':   'A 7-minute portrait of an English commuter town as I was leaving it. Final-year project, Coventry University.',
      'work.3.kind':      'Long-form · 2024',
      'work.3.title':     'Reading the Feed',
      'work.3.excerpt':   'An undergraduate dissertation on attention, scrolling rituals, and how Gen-Z reads news in fragments.',
      'work.4.kind':      'Ongoing',
      'work.4.title':     'Field notes from Sydney',
      'work.4.excerpt':   'A slow newsletter on digital culture, written from a postgraduate desk somewhere near Glebe.',

      'timeline.title':   'A short chronology',
      't.2026.title':     'The University of Sydney',
      't.2026.body':      'Began the Master of Digital Communication and Culture in February. New city, old questions.',
      't.2024.title':     'Coventry University',
      't.2024.body':      'Graduated with a BA in Media. Three years of essays, edits, and one rather ambitious final-year film.',
      't.2021.title':     'Arrived in the UK',
      't.2021.body':      'Moved from China to begin undergraduate study. Started reading the world in a second language, slowly.',
      't.2003.title':     'The opening page',
      't.2003.body':      'Born on the 11th of February.',

      'contact.title':    'Correspondence',
      'contact.lede':     'For commissions, collaborations, or simply a conversation — I read every letter that arrives.',
      'contact.email':    'Email',
      'contact.li':       'LinkedIn',
      'contact.ig':       'Instagram',
      'contact.xhs':      'Xiaohongshu',

      'footer.set':       'Set in Cormorant Garamond and Noto Serif. Hand-built in Sydney.'
    },

    zh: {
      'nav.about':        '关于',
      'nav.work':         '作品',
      'nav.timeline':     '履历',
      'nav.contact':      '联系',

      'hero.issue':       '第叁辑 · 悉尼版',
      'hero.line1':       'Loren Peyn',
      'hero.line2':       '潘其乐',
      'hero.lede':        '写作者，观察者，数字传播研究的学生——在考文垂与悉尼之间，慢慢读懂这个时代的文化。',
      'hero.byline.role': '数字传播与文化',
      'hero.byline.school':'悉尼大学',
      'hero.scroll':      '开始阅读',

      'about.title':      '几句话',
      'about.label':      '— 简介',
      'about.kv.name':    '姓名',
      'about.kv.born':    '生于',
      'about.kv.based':   '现居',
      'about.kv.field':   '方向',
      'about.kv.field.val':'数字文化 · 传媒',
      'about.p1':         '我在两种语言之间长大——家里说中文，课堂上说英文。这种安静的翻译塑造了我看待世界的方式。我的兴趣，落在媒介、技术，与那些维系着文化的微小仪式之间。',
      'about.p2':         '本科就读于英国考文垂大学传媒专业，那三年里，我学着把故事拆开，再更细心地把它们拼回去。如今在悉尼大学攻读数字传播与文化硕士，我想问的依然是：在 2026 年，写作、观看、被观看，意味着什么。',
      'about.p3':         '课业之外，我写一些没人约稿的随笔，整理粤语电影资料，也偶尔与朋友（温和地）争论：算法究竟有没有灵魂。',

      'work.title':       '部分作品',
      'work.read':        '阅读 →',
      'work.watch':       '观看 →',
      'work.subscribe':   '订阅 →',
      'work.1.kind':      '随笔 · 2025',
      'work.1.title':     '算法没有母语',
      'work.1.excerpt':   '关于双语身份、推荐系统，以及被一台机器误读时那种奇妙的安心。',
      'work.2.kind':      '短片 · 2024',
      'work.2.title':     '路过考文垂',
      'work.2.excerpt':   '一部七分钟的短片，记录我离开这座英格兰小城前最后的样子——本科毕业作品。',
      'work.3.kind':      '长文 · 2024',
      'work.3.title':     '阅读信息流',
      'work.3.excerpt':   '本科毕业论文：关于注意力、滑动的仪式，以及 Z 世代如何在碎片中阅读新闻。',
      'work.4.kind':      '持续更新',
      'work.4.title':     '悉尼随笔',
      'work.4.excerpt':   '一份关于数字文化的慢节奏 newsletter，写在悉尼 Glebe 附近的某张研究生书桌上。',

      'timeline.title':   '一份简短的年表',
      't.2026.title':     '悉尼大学',
      't.2026.body':      '2026 年 2 月入学，攻读数字传播与文化硕士。新城市，旧问题。',
      't.2024.title':     '考文垂大学',
      't.2024.body':      '本科毕业于传媒专业。三年里写过许多文字，剪过许多片段，最后留下一部颇有野心的毕业短片。',
      't.2021.title':     '初到英国',
      't.2021.body':      '从中国出发，开始本科学业。学着用第二语言慢慢读懂世界。',
      't.2003.title':     '开篇',
      't.2003.body':      '2 月 11 日，出生。',

      'contact.title':    '通信',
      'contact.lede':     '约稿、合作、或者只是想聊聊——每一封来信，我都会读完。',
      'contact.email':    '邮箱',
      'contact.li':       '领英',
      'contact.ig':       'Instagram',
      'contact.xhs':      '小红书',

      'footer.set':       '正文采用 Cormorant Garamond 与思源宋体。手写于悉尼。'
    }
  };

  /* ---------- Language switching ---------- */
  const STORAGE_KEY = 'loren.lang';
  const html = document.documentElement;
  const toggle = document.getElementById('langToggle');

  function applyLang(lang) {
    html.setAttribute('data-lang', lang);
    html.setAttribute('lang', lang === 'zh' ? 'zh' : 'en');
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] != null) {
        el.textContent = dict[key];
      }
    });
    // page title
    document.title = lang === 'zh'
      ? '潘其乐 · Loren Peyn'
      : 'Loren Peyn · Qile Pan';
  }

  // Initial language: stored preference > <html data-lang> > zh
  const initial = (() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'zh' || stored === 'en') return stored;
    } catch (e) {}
    return html.getAttribute('data-lang') || 'zh';
  })();

  applyLang(initial);

  toggle.addEventListener('click', () => {
    const next = html.getAttribute('data-lang') === 'zh' ? 'en' : 'zh';
    applyLang(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
  });

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.section, .work, .timeline__item'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Smooth anchor offset for sticky header ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const headerOffset = 80;
          const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

})();
