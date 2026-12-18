const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toBengaliNumber(num) {
  return String(num)
    .split('')
    .map((d) => BENGALI_DIGITS[Number(d)] ?? d)
    .join('');
}

const params = new URLSearchParams(window.location.search);
const customName = params.get('name')?.trim();
const personName = customName || 'রাই';

const recipientEl = document.getElementById('recipient-name');
if (recipientEl) {
  recipientEl.textContent = personName;
}
document.title = `শুভ জন্মদিন, ${personName} ✨`;

const OPTION_KEYS = ['cake', 'treat', 'age', 'gift'];

const OPTIONS = {
  cake: {
    image: 'images/meme-cake.jpg',
    alt: 'কেকের দিকে তাকিয়ে থাকা অবাক বিড়ালের মিম',
    caption: '“এত ছোট্ট কেক? আসলটা কই?” 🤨',
    kicker: '🍰 ভার্চুয়াল কেক',
    title: 'ক্যালোরি ছাড়াই মিষ্টি মুখ',
    body: `শুভ জন্মদিন ${personName}! এই ভার্চুয়াল কেকটা সম্পূর্ণ ফ্রি ও জিরো-ক্যালোরি। তবে আসল কেকের ভাগটা কিন্তু আমার পাওনা রইল—সময়মতো বুঝে নেব।`,
    note: 'বি.দ্র.: মোমবাতি নেভানোর সময় অতিরিক্ত বাতাস না ছাড়াই ভালো।',
    confetti: true,
  },
  treat: {
    image: 'images/meme-treat.jpg',
    alt: 'লম্বা রেস্টুরেন্ট বিল হাতে চশমা পরা বিড়ালের মিম',
    caption: '“বিলটা দেখে একটু মাথা ঘুরছে, নাকি?” 😎',
    kicker: '🥂 ট্রিটের হিসাব',
    title: 'অফিশিয়াল ট্রিট চুক্তিপত্র',
    body: `শোনো ${personName}, জন্মদিনে ট্রিট না দিলে নাকি পরের বছর ভাগ্যে ভালো খাবার জোটে না! কফি, বিরিয়ানি নাকি ডেজার্ট—জায়গাটা তুমিই ঠিক করো, বিল তো অবশ্যই তোমার।`,
    note: 'স্ট্যাটাস: দাওয়াতের অপেক্ষায় আছি।',
    confetti: false,
  },
  age: {
    image: 'images/meme-age.jpg',
    alt: 'চশমা পরে ক্যালকুলেটর দেখে বিভ্রান্ত বিড়ালের মিম',
    caption: '“ক্যালকুলেটরও হাল ছেড়ে দিয়েছে!” 🤓',
    kicker: '🕰️ বয়সের রহস্য',
    title: 'হিসাব মেলানো গেল না!',
    body: `${personName}-এর আসল বয়স বের করতে গিয়ে ক্যালকুলেটরটা হঠাৎই নীরব হয়ে গেছে। তবে চিন্তা নেই—কাগজে-কলমে যাই হোক, মনের দিক থেকে তুমি এখনো চিরতরুণ!`,
    note: 'গোপন তথ্য: বয়স বাড়লেও দুষ্টুমি কিন্তু একটুও কমেনি।',
    confetti: false,
  },
  gift: {
    image: 'images/meme-gift.jpg',
    alt: 'গিফট বক্স থেকে বেরিয়ে আসা খুশি বিড়ালের মিম',
    caption: '“সারপ্রাইজ! এর চেয়ে কিউট গিফট আর কী হতে পারে?” 🎁',
    kicker: '🎁 ছোট্ট উপহার',
    title: 'হৃদয় থেকে পাঠানো শুভেচ্ছা',
    body: `তোমার জন্য একরাশ ভালোবাসা, অফুরন্ত হাসি, আর আমার মতো একজন অমূল্য মানুষের আন্তরিক দোয়া। সত্যি বলতে, এর চেয়ে দামি উপহার আর কী-ই বা হতে পারে!`,
    note: 'ওয়ারেন্টি: আজীবন আনলিমিটেড ভালোবাসা ও শুভেচ্ছা।',
    confetti: true,
  },
};

const pageHome = document.getElementById('page-home');
const pageDetail = document.getElementById('page-detail');
const buttons = document.querySelectorAll('.option-btn');
const homeProgress = document.getElementById('home-progress');
const detailProgress = document.getElementById('detail-progress');
const bonusBanner = document.getElementById('bonus-banner');
const celebrateBtn = document.getElementById('celebrate-btn');

const backBtn = document.getElementById('back-btn');
const nextBtn = document.getElementById('next-btn');
const detailConfettiBtn = document.getElementById('detail-confetti-btn');
const detailContent = document.getElementById('detail-content');
const detailImg = document.getElementById('detail-img');
const detailCaption = document.getElementById('detail-caption');
const detailKicker = document.getElementById('detail-kicker');
const detailTitle = document.getElementById('detail-title');
const detailBody = document.getElementById('detail-body');
const detailNote = document.getElementById('detail-note');

const visited = new Set();
let currentKey = null;

function updateProgressUI() {
  homeProgress.textContent = `${toBengaliNumber(visited.size)} / ৪ দেখা হয়েছে`;
  if (visited.size === OPTION_KEYS.length) {
    bonusBanner.hidden = false;
  }
}

function renderDetail(key) {
  const data = OPTIONS[key];
  if (!data) return;

  currentKey = key;
  visited.add(key);

  const btn = document.querySelector(`.option-btn[data-option="${key}"]`);
  if (btn) {
    btn.classList.add('visited');
    const arrow = btn.querySelector('.opt-arrow');
    if (arrow) arrow.textContent = '✓';
  }

  const index = OPTION_KEYS.indexOf(key) + 1;
  detailProgress.textContent = `${toBengaliNumber(index)} / ৪`;

  detailImg.src = data.image;
  detailImg.alt = data.alt;
  detailCaption.textContent = data.caption;
  detailKicker.textContent = data.kicker;
  detailTitle.textContent = data.title;
  detailBody.textContent = data.body;
  detailNote.textContent = data.note;

  detailContent.classList.remove('swap-in');
  void detailContent.offsetWidth;
  detailContent.classList.add('swap-in');

  pageDetail.scrollTop = 0;
  updateProgressUI();

  if (data.confetti) {
    launchConfetti(55);
  }
}

function openDetail(key) {
  renderDetail(key);
  pageHome.classList.remove('is-active');
  pageHome.setAttribute('aria-hidden', 'true');
  pageDetail.classList.add('is-active');
  pageDetail.setAttribute('aria-hidden', 'false');
}

function goHome() {
  pageDetail.classList.remove('is-active');
  pageDetail.setAttribute('aria-hidden', 'true');
  pageHome.classList.add('is-active');
  pageHome.setAttribute('aria-hidden', 'false');

  if (visited.size === OPTION_KEYS.length) {
    launchConfetti(80);
  }
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    openDetail(btn.dataset.option);
  });
});

backBtn.addEventListener('click', goHome);

nextBtn.addEventListener('click', () => {
  const currentIdx = OPTION_KEYS.indexOf(currentKey);
  const nextIdx = (currentIdx + 1) % OPTION_KEYS.length;
  renderDetail(OPTION_KEYS[nextIdx]);
});

// Subtle Champagne & Rose Confetti
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const CONFETTI_COLORS = ['#c49a5c', '#e6ccb2', '#8f475e', '#d4a3af', '#f3e5d8', '#6b4c7a'];

function launchConfetti(count = 60) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 40,
      w: 5 + Math.random() * 5,
      h: 7 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2 + Math.random() * 3.4,
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.14,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      alpha: 0.9,
    });
  }

  if (!animationId) {
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter((p) => p.y < canvas.height + 30 && p.alpha > 0.05);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.035;
    p.rotation += p.vr;
    if (p.y > canvas.height * 0.78) {
      p.alpha -= 0.022;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }

  if (particles.length > 0) {
    animationId = requestAnimationFrame(animateConfetti);
  } else {
    animationId = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

celebrateBtn.addEventListener('click', () => launchConfetti(75));
detailConfettiBtn.addEventListener('click', () => launchConfetti(65));

window.addEventListener('load', () => {
  launchConfetti(45);
});
