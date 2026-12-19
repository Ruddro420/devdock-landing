'use strict';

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
function setMock(view) {
  stage.innerHTML = MOCK_VIEWS[view] || MOCK_VIEWS.dashboard;
  document.querySelectorAll('.mock-nav').forEach((b) => b.classList.toggle('active', b.dataset.mock === view));
}
document.querySelectorAll('.mock-nav').forEach((b) => b.addEventListener('click', () => setMock(b.dataset.mock)));
setMock('dashboard');

// Download Modal UX
const dlModal = document.getElementById('dl-modal');
document.querySelectorAll('[data-download="true"]').forEach((el) => {
  el.addEventListener('click', () => {
    setTimeout(() => dlModal.classList.add('open'), 250);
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

// Simple EN / Bangla Toggle
const BN = {
  nav_features: 'ফিচারসমূহ',
  nav_how: 'কিভাবে কাজ করে',
  nav_compare: 'তুলনা',
  nav_faq: 'প্রশ্নোত্তর',
  btn_download: 'ফ্রি ডাউনলোড',
  hero_pill: 'v4.0.0 রিলিজড · Windows 10/11 · ১০০% ফ্রি',
  hero_title: 'এক ক্লিকে লোকাল <span class="accent">WordPress ও Laravel</span> সার্ভার।',
  hero_sub: 'Windows-এর জন্য সুপার-ফাস্ট ও প্রফেশনাল ডেস্কটপ স্টুডিও। মাত্র ~২.৫ সেকেন্ডে WordPress ইনস্টল, অটোমেটিক Laravel সেটআপ, এবং বিল্ট-ইন MariaDB ম্যানেজার — সম্পূর্ণ ফ্রি।',
  hero_dl: 'Windows-এর জন্য ডাউনলোড',
  hero_alt: 'রিলিজ বিস্তারিত দেখুন',
  t1: 'সারা জীবন ১০০% ফ্রি',
  t2: 'কোনো একাউন্ট লাগবে না',
  t3: '~২.৫ সেকেন্ডে WordPress',
  t4: 'নেটিভ .exe + ট্রে অ্যাপ',
  feat_eye: 'গতি ও সহজ ব্যবহারের জন্য তৈরি',
  feat_title: 'আধুনিক ডেভেলপারের যা যা দরকার সব একসাথে।',
  feat_sub: 'কঠিন কনফিগারেশন নয়, পেইড লক নয় — শুধু ওপেন করো আর কাজ শুরু করো।',
  how_eye: 'সহজ সেটআপ',
  how_title: 'মাত্র ৩ ধাপেই চালু করুন।',
  s1_t: 'ডাউনলোড ও আনজিপ',
  s1_d: 'Download Free বাটনে ক্লিক করে <code>DevDock-v4.0-Windows.zip</code> (মাত্র 65.6 KB) ডাউনলোড ও Extract করুন।',
  s2_t: 'DevDock.exe ওপেন করুন',
  s2_d: '<code>DevDock.exe</code> ডাবল-ক্লিক করলেই PHP, MariaDB, Node.js, Git ও VS Code অটো-ডিটেক্ট হবে।',
  s3_t: 'এক ক্লিকে ইনস্টল',
  s3_d: 'WordPress বা Laravel সিলেক্ট করে নাম দিন, ১০০% হলেই সরাসরি লাইভ সাইট ওপেন করুন।',
  dl_title: 'এখনই ফ্রি ডাউনলোড করুন',
  dl_sub: 'সরাসরি Windows ZIP ফাইল ডাউনলোড করুন — কোনো সাইন-আপ বা বিজ্ঞাপন নেই।',
  dl_btn: 'DevDock v4.0 ডাউনলোড করুন',
  req_title: 'সিস্টেম রিকোয়ারমেন্ট',
  faq_title: 'সাধারণ প্রশ্নোত্তর',
  mod_title: 'ডাউনলোড শুরু হয়েছে!',
  mod_sub: '<code>DevDock-v4.0-Windows.zip</code> শেষ হলে এই ৩টি ধাপ অনুসরণ করুন:',
  mod_s1: 'ZIP ফাইলটিতে রাইট-ক্লিক করে <strong>Extract All...</strong> করুন',
  mod_s2: '<code>DevDock</code> ফোল্ডার খুলে <strong>DevDock.exe</strong> ডাবল-ক্লিক করুন',
  mod_s3: '<strong>WordPress</strong> বা <strong>Laravel</strong> ক্লিক করেই লাইভ সাইট তৈরি করুন!',
};

const EN_ORIG = {};
document.querySelectorAll('[data-i18n]').forEach((el) => {
  EN_ORIG[el.dataset.i18n] = el.innerHTML;
});

let lang = 'en';
document.getElementById('lang-toggle').addEventListener('click', (e) => {
  lang = lang === 'en' ? 'bn' : 'en';
  e.target.textContent = lang === 'en' ? 'বাংলা' : 'EN';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    el.innerHTML = lang === 'bn' && BN[key] ? BN[key] : EN_ORIG[key];
  });
});
