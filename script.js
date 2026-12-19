'use strict';

// Scroll reading progress bar
const progressEl = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
  progressEl.style.width = `${pct}%`;
}, { passive: true });

// Scroll reveal observer
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Interactive Studio Mockup with smooth cross-fade
const MOCK_VIEWS = {
  dashboard: `
    <div class="mock-stats">
      <div class="m-stat"><span>WordPress Sites</span><strong>2</strong><small>2 running</small></div>
      <div class="m-stat"><span>Laravel Apps</span><strong>1</strong><small>1 running</small></div>
      <div class="m-stat"><span>MariaDB & PHP</span><strong>Online :3306</strong><small>PHP v8.2.36</small></div>
    </div>
    <div class="mock-cards">
      <div class="m-card live">
        <div class="m-card-top"><strong>Agency Portfolio <span class="m-badge wp">WordPress</span></strong><span class="m-live">● Live</span></div>
        <div class="m-url">http://127.0.0.1:8081</div>
        <div class="m-btns"><span class="m-btn p">Open</span><span class="m-btn s">WP Admin</span><span class="m-btn">Share</span></div>
      </div>
      <div class="m-card live">
        <div class="m-card-top"><strong>Billing API <span class="m-badge lv">Laravel</span></strong><span class="m-live">● Live</span></div>
        <div class="m-url">http://127.0.0.1:8091</div>
        <div class="m-btns"><span class="m-btn p">Open</span><span class="m-btn s">Artisan</span><span class="m-btn">Share</span></div>
      </div>
    </div>
  `,
  wordpress: `
    <div class="mock-cards">
      <div class="m-card live">
        <div class="m-card-top"><strong>Agency Portfolio <span class="m-badge wp">WordPress</span></strong><span class="m-live">● Live</span></div>
        <div class="m-url">http://127.0.0.1:8081 · DB: wp_agency</div>
        <div class="m-btns"><span class="m-btn p">Open Site</span><span class="m-btn s">WP Admin</span><span class="m-btn">VS Code</span></div>
      </div>
      <div class="m-card live">
        <div class="m-card-top"><strong>Fresh Shop <span class="m-badge wp">WordPress</span></strong><span class="m-live">● 2.5s Install</span></div>
        <div class="m-url">http://127.0.0.1:8082 · DB: wp_fresh_shop</div>
        <div class="m-btns"><span class="m-btn p">Open Site</span><span class="m-btn s">WP Admin</span><span class="m-btn">Share</span></div>
      </div>
    </div>
  `,
  laravel: `
    <div class="mock-cards">
      <div class="m-card live" style="grid-column:span 2;">
        <div class="m-card-top"><strong>Billing API <span class="m-badge lv">Laravel</span></strong><span class="m-live">● Live</span></div>
        <div class="m-url">http://127.0.0.1:8091 · DB: lv_billing_api · .env auto-configured</div>
        <div class="m-btns">
          <span class="m-btn p">Open App</span>
          <span class="m-btn s">migrate</span>
          <span class="m-btn s">optimize:clear</span>
          <span class="m-btn s">route:list</span>
          <span class="m-btn">VS Code</span>
        </div>
      </div>
    </div>
  `,
  databases: `
    <div class="m-card" style="gap:12px;">
      <div class="m-card-top"><strong>MariaDB 11.8 SQL Explorer</strong><span class="m-live">● Running :3306</span></div>
      <div class="m-url">SELECT ID, post_title, post_status FROM wp_posts LIMIT 5;</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font-size:11.5px;">
        <div style="background:#f5f5fa;padding:8px 10px;border-radius:8px;"><strong>wp_agency</strong><br><span style="color:#86869b;">12 tables · 1.8 MB</span></div>
        <div style="background:#f5f5fa;padding:8px 10px;border-radius:8px;"><strong>wp_fresh_shop</strong><br><span style="color:#86869b;">12 tables · 2.1 MB</span></div>
        <div style="background:#fff1f6;border:1px solid #fcc6da;padding:8px 10px;border-radius:8px;"><strong>lv_billing_api</strong><br><span style="color:#de3876;">9 tables · 0.6 MB</span></div>
      </div>
      <div class="m-btns"><span class="m-btn p">Run Query</span><span class="m-btn s">Backup .sql</span></div>
    </div>
  `,
};

const stage = document.getElementById('mock-stage');
function setMock(view, animate = false) {
  document.querySelectorAll('.mock-nav').forEach((b) => b.classList.toggle('active', b.dataset.mock === view));
  if (!animate) {
    stage.innerHTML = MOCK_VIEWS[view] || MOCK_VIEWS.dashboard;
    return;
  }
  stage.classList.add('fade');
  setTimeout(() => {
    stage.innerHTML = MOCK_VIEWS[view] || MOCK_VIEWS.dashboard;
    stage.classList.remove('fade');
  }, 150);
}
document.querySelectorAll('.mock-nav').forEach((b) => b.addEventListener('click', () => setMock(b.dataset.mock, true)));
setMock('dashboard', false);

// Download Modal UX
const dlModal = document.getElementById('dl-modal');
document.querySelectorAll('[data-download="true"]').forEach((el) => {
  el.addEventListener('click', () => {
    setTimeout(() => dlModal.classList.add('open'), 220);
  });
});
document.getElementById('dl-modal-close').addEventListener('click', () => dlModal.classList.remove('open'));
document.getElementById('dl-modal-done').addEventListener('click', () => dlModal.classList.remove('open'));
dlModal.addEventListener('click', (e) => { if (e.target === dlModal) dlModal.classList.remove('open'); });

// Copy SHA-256
document.getElementById('copy-hash').addEventListener('click', async (e) => {
  const txt = document.getElementById('sha256-val').textContent.trim();
  try {
    await navigator.clipboard.writeText(txt);
    e.target.textContent = 'Copied!';
    setTimeout(() => { e.target.textContent = 'Copy'; }, 1800);
  } catch { /* ignore */ }
});

// Full English <-> Bangla (Hind Siliguri) Translation
const BN = {
  brand_tag: 'ফ্রি',
  nav_features: 'ফিচারসমূহ',
  nav_how: 'ইনস্টল গাইড',
  nav_compare: 'তুলনা',
  nav_faq: 'প্রশ্নোত্তর',
  btn_download: 'ফ্রি ডাউনলোড',
  hero_pill: 'v4.0.0 রিলিজড · Windows 10/11 · ১০০% ফ্রি',
  hero_title: 'এক ক্লিকে লোকাল <span class="accent">WordPress ও Laravel</span> সার্ভার।',
  hero_sub: 'Windows-এর জন্য সুপার-ফাস্ট ও প্রফেশনাল ডেস্কটপ স্টুডিও। মাত্র ~২.৫ সেকেন্ডে WordPress ইনস্টল, অটোমেটিক Laravel সেটআপ, এবং বিল্ট-ইন MariaDB ম্যানেজার — সম্পূর্ণ ফ্রি।',
  hero_dl: 'Windows-এর জন্য ডাউনলোড',
  hero_alt: 'ইনস্টল গাইড দেখুন',
  t1: 'সারা জীবন ১০০% ফ্রি',
  t2: 'কোনো একাউন্ট লাগবে না',
  t3: '~২.৫ সেকেন্ডে WordPress',
  t4: 'নেটিভ .exe + ট্রে অ্যাপ',
  how_eye: 'ভিজ্যুয়াল ইনস্টল গাইড',
  how_title: 'মাত্র ৩ ধাপেই সেটআপ ও চালু করুন।',
  how_sub: 'কোনো কঠিন কমান্ড বা কনফিগারেশন নয় — শুধু ডাউনলোড করুন, ওপেন করুন, আর ক্লিক করুন।',
  s1_t: 'ডাউনলোড ও আনজিপ করুন',
  s1_d: 'Download Free বাটনে ক্লিক করে <code>BariServer-v4.0-Windows.zip</code> (65.9 KB) নামান, তারপর রাইট-ক্লিক করে <strong>Extract All...</strong> করুন।',
  s2_t: 'Bari Server.exe ডাবল-ক্লিক করুন',
  s2_d: 'সাথে সাথে System Tray আইকনসহ ওপেন হবে এবং PHP, MariaDB, Node.js, Git ও VS Code অটো-ডিটেক্ট করবে।',
  s3_t: 'এক ক্লিকে ইনস্টল ও লাইভ',
  s3_d: 'WordPress বা Laravel সিলেক্ট করে নাম দিন, লাইভ <code>0% → 100%</code> প্রগ্রেস দেখুন ও সাইট ওপেন করুন।',
  p1: 'ডাউনলোড (65.9 KB)',
  p2: 'Extract ফোল্ডার',
  p3: 'অটো-ডিটেক্ট ইঞ্জিন',
  p4: 'লাইভ লোকাল সাইট!',
  feat_eye: 'গতি ও সহজ ব্যবহারের জন্য তৈরি',
  feat_title: 'আধুনিক ডেভেলপারের যা যা দরকার সব একসাথে।',
  feat_sub: 'কঠিন কনফিগারেশন নয়, পেইড লক নয় — শুধু ওপেন করুন আর কাজ শুরু করুন।',
  f1_t: 'টার্বো ১-ক্লিক WordPress (~২.৫ সেকেন্ড)',
  f1_d: 'প্রি-ক্যাশড WordPress কোর 16-থ্রেড robocopy দিয়ে কপি হয়। অটো MariaDB ডেটাবেস, সিকিউরিটি সল্টসহ <code>wp-config.php</code> তৈরি করে সাথে সাথে চালু হয়।',
  f2_t: '১-ক্লিক Laravel + Artisan',
  f2_d: 'অটো Composer, Laravel প্রজেক্ট সেটআপ, <code>.env</code> কনফিগার, মাইগ্রেশন ও অ্যাপের ভেতরেই ১-ক্লিক Artisan কমান্ড রানার।',
  f3_t: 'বিল্ট-ইন MariaDB স্টুডিও',
  f3_d: 'MariaDB স্টার্ট/স্টপ, ডেটাবেস ও টেবিল ব্রাউজার, SQL কুয়েরি রানার এবং ১-ক্লিকে <code>.sql</code> ব্যাকআপ এক্সপোর্ট।',
  f4_t: 'লাইভ 0% → 100% প্রগ্রেস',
  f4_d: 'ইনস্টল আটকে আছে কি না তা নিয়ে আর চিন্তা নেই। ডাউনলোড MB, স্টেপ চেকমার্ক, সময় ও লাইভ লগ সরাসরি দেখুন।',
  f5_t: 'ফ্রি পাবলিক HTTPS শেয়ার লিংক',
  f5_d: 'Cloudflare Quick Tunnel দিয়ে এক ক্লিকেই যেকোনো লোকাল সাইট ক্লায়েন্টকে লাইভ লিংকে দেখান।',
  f6_t: 'নেটিভ Windows ডেস্কটপ অভিজ্ঞতা',
  f6_d: 'System Tray আইকনসহ ব্যাকগ্রাউন্ডে স্মুথভাবে চলে। মাত্র 65.9 KB ডাউনলোড — Electron-এর মতো ভারী RAM নেয় না। হোয়াইট + রোজ ও ডার্ক মোড আছে।',
  cmp_eye: 'কেন Bari Server?',
  cmp_title: 'আরও পরিচ্ছন্ন, হালকা ও আধুনিক সমাধান।',
  c_feat: 'ফিচার',
  c_paid: 'পেইড টুলস',
  c_price: 'মূল্য',
  c_free: '১০০% ফ্রি',
  c_free2: 'ফ্রি',
  c_wp: '১-ক্লিক WordPress ইনস্টলার',
  c_wp_v: '✓ (~২.৫ সেকেন্ড)',
  c_manual: 'ম্যানুয়াল সেটআপ',
  c_lv: '১-ক্লিক Laravel + Artisan রানার',
  c_built: '✓ বিল্ট-ইন',
  c_manual2: 'ম্যানুয়াল CLI',
  c_part: 'আংশিক',
  c_db: 'বিল্ট-ইন SQL এক্সপ্লোরার ও ব্যাকআপ',
  c_built2: '✓ বিল্ট-ইন',
  c_ext: 'আলাদা অ্যাপ',
  c_share: 'ফ্রি পাবলিক HTTPS শেয়ার লিংক',
  c_1c: '✓ ১-ক্লিক',
  c_size: 'ডাউনলোড সাইজ',
  dl_eye: 'ডাইরেক্ট ডাউনলোড · Windows',
  dl_title: 'এখনই ফ্রি ডাউনলোড করুন',
  dl_sub: 'সরাসরি Windows ZIP ফাইল ডাউনলোড করুন — কোনো সাইন-আপ, বিজ্ঞাপন বা ট্র্যাকিং নেই।',
  m_ver: 'ভার্সন',
  m_size: 'ফাইল সাইজ',
  m_plat: 'প্ল্যাটফর্ম',
  m_lic: 'লাইসেন্স',
  m_lic_v: 'ফ্রি এডিশন',
  dl_btn: 'Bari Server v4.0 ডাউনলোড করুন',
  req_title: 'সিস্টেম রিকোয়ারমেন্ট',
  r1: 'Windows 10 বা 11 (64-bit)',
  r2: 'Node.js (v18+), PHP 8.x ও MariaDB/MySQL',
  r3: 'Microsoft Edge বা Google Chrome',
  r4: 'অপশনাল: Git, VS Code ও <code>cloudflared</code>',
  faq_eye: 'প্রশ্নোত্তর',
  faq_title: 'সাধারণ প্রশ্নোত্তর',
  q1: 'Bari Server কি সত্যিই ১০০% ফ্রি?',
  a1: 'হ্যাঁ — সম্পূর্ণ ফ্রি। কোনো একাউন্ট, সাবস্ক্রিপশন বা পেইড লক নেই। সব কিছু আপনার নিজের পিসিতেই লোকালি চলে।',
  q2: '65.9 KB ZIP ফাইলের ভেতর কী কী আছে?',
  a2: 'এতে আছে <code>Bari Server.exe</code>, <code>Start-BariServer.bat</code>, <code>Restart-BariServer.bat</code>, সম্পূর্ণ স্টুডিও ব্যাকএন্ড ও White + Rose UI, আইকন ও সোর্স কোড এবং <code>README.md</code>। আপনার কোনো ব্যক্তিগত সাইট বা ডেটাবেস এতে নেই।',
  q3: 'Windows SmartScreen যদি সতর্কতা দেখায় তাহলে কী করব?',
  a3: 'এটি একটি স্বাধীন ফ্রি টুল, তাই পেইড কোড-সাইনিং সার্টিফিকেট নেই। <strong>More info → Run anyway</strong> ক্লিক করুন অথবা <code>Start-BariServer.bat</code> দিয়ে চালান।',
  q4: 'আগের WordPress বা Laravel প্রজেক্ট কি ইমপোর্ট করা যাবে?',
  a4: 'অবশ্যই! <strong>Sites</strong> পেজে গিয়ে <strong>Import Folder</strong> ক্লিক করে আপনার প্রজেক্ট ফোল্ডার সিলেক্ট করলেই হবে।',
  q5: 'এটা কি XAMPP বা Laragon ছাড়াও চলে?',
  a5: 'হ্যাঁ। আলাদাভাবে ইনস্টল করা PHP 8.x ও MariaDB অটো-ডিটেক্ট করে, আবার XAMPP/Laragon থাকলেও স্মুথলি কাজ করে।',
  foot_txt: '· WordPress ও Laravel-এর জন্য ফ্রি লোকাল সার্ভার স্টুডিও',
  mod_title: 'ডাউনলোড শুরু হয়েছে!',
  mod_sub: '<code>BariServer-v4.0-Windows.zip</code> শেষ হলে এই ৩টি ধাপ অনুসরণ করুন:',
  mod_s1: 'ZIP ফাইলটিতে রাইট-ক্লিক করে <strong>Extract All...</strong> করুন',
  mod_s2: '<code>Bari Server</code> ফোল্ডার খুলে <strong>Bari Server.exe</strong> ডাবল-ক্লিক করুন',
  mod_s3: '<strong>WordPress</strong> বা <strong>Laravel</strong> ক্লিক করেই লাইভ সাইট তৈরি করুন!',
  mod_again: 'আবার ডাউনলোড করুন',
  mod_ok: 'বুঝেছি',
};

const EN_ORIG = {};
document.querySelectorAll('[data-i18n]').forEach((el) => {
  EN_ORIG[el.dataset.i18n] = el.innerHTML;
});

let lang = 'en';
document.getElementById('lang-toggle').addEventListener('click', (e) => {
  lang = lang === 'en' ? 'bn' : 'en';
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('data-lang', lang);
  e.target.textContent = lang === 'en' ? 'বাংলা' : 'EN';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    el.innerHTML = lang === 'bn' && BN[key] ? BN[key] : EN_ORIG[key];
  });
});
