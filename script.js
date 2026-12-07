(function () {
  var d = document, h = d.documentElement;
  var T = {
    en: {
      nav_home: 'Home', nav_skills: 'Skills', nav_work: 'Work', nav_about: 'About', nav_contact: 'Contact',
      hi: 'Hi, I’m Mohamed Mahran',
      h1: 'I build digital experiences that make businesses grow.',
      intro: 'A web developer who designs and builds fast, responsive and beautiful websites, turning ideas into a real digital presence.',
      cta1: 'Explore My Work', cta2: 'Contact Me',
      sk_t: 'My Technical Skills', sk_s: 'The tools and technologies I use every day to build professional websites.',
      sk_resp: 'Responsive Design', sk_ux: 'UI/UX',
      wk_t: 'Selected Work', wk_s: 'A collection of projects I’ve built. ',
      p1n: 'Sportswear Store', p2n: 'A Resturant menu', p3n: 'A professional company profile',
      p1d: 'A specialized sportswear store offering a wide range of trendy T-shirts, tracksuits, shorts, and sports shoes, combining high quality, comfort, and modern designs to suit every style.',
      p2d: 'A restaurant menu featuring a wide variety of delicious food and beverages, displaying dishes and prices in an organized and user-friendly way, helping customers explore available options and choose their favorite meals.',
      p3d: 'A professional company profile website showcasing the company s overview, services, and key projects, featuring a modern and well-organized design that reflects its brand identity, strengthens its online presence, and builds trust with potential clients.',
      demo: 'Live Demo',
      ab_t: 'About Me', ab_role: 'Web Developer',
      ab_p1: 'I’m Mohamed Mahran, a web developer passionate about technology and building digital products. I love turning a simple idea into a website that is fast and leaves a strong impression.',
      ab_p2: 'I believe a great website combines smart design with clean code. I start by understanding the goal, then build a creative solution that puts the user first.',
      hl1: 'Clean code', hl2: 'Responsive design', hl3: 'Creative thinking',
      ct_t: 'Let’s build something great together.',
      ct_p: 'Have an idea or a project in mind? Send me a message and I’ll get back to you soon.',
      ct_wa: 'WhatsApp', ct_wa_s: 'Fastest way to reach me', ct_mail: 'Email'
    },
    ar: {
      nav_home: 'الرئيسية', nav_skills: 'المهارات', nav_work: 'الأعمال', nav_about: 'من أنا', nav_contact: 'تواصل',
      hi: 'أهلاً، أنا محمد مهران',
      h1: 'أبني تجارب رقمية تجعل أعمالك تنمو.',
      intro: 'مطوّر ويب أصمّم وأبني مواقع سريعة ومتجاوبة وجذابة، وأحوّل أفكارك إلى حضور رقمي حقيقي.',
      cta1: 'استكشف أعمالي', cta2: 'تواصل معي',
      sk_t: 'مهاراتي التقنية', sk_s: 'الأدوات والتقنيات التي أستخدمها كل يوم لبناء مواقع احترافية.',
      sk_resp: 'التصميم المتجاوب', sk_ux: 'تصميم الواجهات والتجربة',
      wk_t: 'أعمالي', wk_s: 'مجموعة من المشاريع التي نفّذتها.',
      p1n: 'محل ملابس رياضية', p2n: 'منيو مطعم', p3n: 'صفحة بروفايل',
      p1d: 'متجر متخصص في بيع الملابس الرياضية العصرية، يوفر تشكيلة متنوعة من التيشيرتات والتراكات والشورتات والأحذية الرياضية، بجودة عالية وتصميمات تناسب جميع الأذواق.',
      p2d: 'منيو مطعم يقدم مجموعة متنوعة من أشهى المأكولات والمشروبات، مع عرض الأصناف والأسعار بطريقة منظمة وسهلة، لمساعدة العملاء على استكشاف الخيارات المتاحة واختيار وجباتهم المفضلة.',
      p3d: 'صفحة بروفايل احترافية للشركة تعرض نبذة تعريفية عن نشاطها وخدماتها وأبرز أعمالها، مع تصميم عصري ومنظم يعكس هوية الشركة ويعزز حضورها الرقمي ويساعد على بناء الثقة مع العملاء.',
      demo: 'معاينة مباشرة',
      ab_t: 'من أنا', ab_role: 'مطوّر ويب',
      ab_p1: 'أنا محمد مهران، مطوّر ويب شغوف بالتكنولوجيا وبناء المنتجات الرقمية. أحب تحويل الفكرة البسيطة إلى موقع سريع يترك انطباعاً قوياً.',
      ab_p2: 'أؤمن أن الموقع المميز يجمع بين التصميم الذكي والكود النظيف. أبدأ بفهم هدفك ثم أبني حلاً إبداعياً يضع المستخدم أولاً.',
      hl1: 'كود نظيف', hl2: 'تصميم متجاوب', hl3: 'تفكير إبداعي',
      ct_t: 'لنبنِ شيئاً رائعاً معاً.',
      ct_p: 'عندك فكرة أو مشروع؟ راسلني وسأردّ عليك في أقرب وقت.',
      ct_wa: 'واتساب', ct_wa_s: 'أسرع طريقة للتواصل معي', ct_mail: 'البريد الإلكتروني'
    }
  };

  function setLang(l) {
    h.lang = l; h.dir = l === 'ar' ? 'rtl' : 'ltr';
    d.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = T[l][el.getAttribute('data-i18n')];
      if (v) el.textContent = v;
    });
    d.getElementById('lang').textContent = l === 'ar' ? 'EN' : 'عربي';
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  var saved = 'en';
  try { saved = localStorage.getItem('lang') || 'en'; } catch (e) {}
  setLang(saved === 'ar' ? 'ar' : 'en');
  d.getElementById('lang').addEventListener('click', function () { setLang(h.lang === 'ar' ? 'en' : 'ar'); });

  // Light / dark mode
  var tb = d.getElementById('theme');
  function setTheme(t) {
    h.setAttribute('data-theme', t);
    tb.setAttribute('aria-pressed', t === 'light');
    try { localStorage.setItem('theme', t); } catch (e) {}
  }
  tb.setAttribute('aria-pressed', h.getAttribute('data-theme') === 'light');
  tb.addEventListener('click', function () { setTheme(h.getAttribute('data-theme') === 'light' ? 'dark' : 'light'); });

  // Header, hamburger
  var nav = d.querySelector('.nav'), burger = d.getElementById('burger');
  function toggle(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    d.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { toggle(!nav.classList.contains('open')); });
  d.querySelectorAll('#menu a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  addEventListener('scroll', function () { nav.classList.toggle('sc', scrollY > 20); }, { passive: true });
  addEventListener('resize', function () { if (innerWidth > 860) toggle(false); });

  if (!('IntersectionObserver' in window)) { d.querySelectorAll('.rv').forEach(function (e) { e.classList.add('in'); }); return; }

  // Active link on scroll
  var links = {};
  d.querySelectorAll('#menu a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === e.target.id); });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  d.querySelectorAll('main section').forEach(function (s) { spy.observe(s); });

  // Reveal (skill bars fill when their card appears)
  var rv = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } });
  }, { threshold: .15 });
  d.querySelectorAll('.rv').forEach(function (el, i) { el.style.setProperty('--d', (i % 4) * .08 + 's'); rv.observe(el); });

  // Cursor glow on cards
  d.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();
