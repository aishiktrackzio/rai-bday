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
if (recipientEl) recipientEl.textContent = personName;

const surpriseNameEl = document.getElementById('surprise-name');
if (surpriseNameEl) surpriseNameEl.textContent = personName;

document.title = `শুভ জন্মদিন, ${personName} ❤️`;

const OPTION_KEYS = ['cake', 'treat', 'age', 'gift'];

const OPTIONS = {
  cake: {
    image: 'images/rai-cake.jpg',
    alt: 'জন্মদিনের কাপকেক হাতে রাইয়ের মজার কার্টুন',
    caption: '“কেক দেখে এত খুশি? আমার প্রিয় মানুষ বলে কথা!” 🎂',
    kicker: '🎂 জন্মদিনের কেক',
    title: 'ক্যালোরি ছাড়াই মিষ্টি মুখ',
    body: `শুভ জন্মদিন আমার ভালোবাসা ${personName}! এই ভার্চুয়াল কেকটা তো শুধু শুরু। আসল চকলেট কেকটা কিন্তু আমরা একসাথে বসেই কাটব—আর সবচেয়ে বড় টুকরোটা তোমার!`,
    note: 'বি.দ্র.: মোমবাতি ফুঁ দিয়ে উইশ করার সময় আমাকে চাইতে ভুলো না যেন! 😉',
    confetti: true,
  },
  treat: {
    image: 'images/meme-treat.jpg',
    alt: 'লম্বা রেস্টুরেন্ট বিল হাতে চশমা পরা বিড়ালের মিম',
    caption: '“বিল যতই হোক, তোমার হাসির সামনে সবই সস্তা!” 😎',
    kicker: '🍽️ ট্রিটের হিসাব',
    title: 'আজকের দিনটা শুধুই তোমার',
    body: `শোনো ${personName}, আজ তোমার জন্মদিন—তাই আজকের সব আবদার মঞ্জুর! বিরিয়ানি, কফি নাকি আইসক্রিম—তুমি শুধু বলো কী খাবে, আজ বিলটা পুরোপুরি আমার!`,
    note: 'শর্ত প্রযোজ্য: বিনিময়ে একটা মিষ্টি হাসি দিতে হবে ❤️',
    confetti: false,
  },
  age: {
    image: 'images/rai-age.jpg',
    alt: 'ক্যালকুলেটর দেখে অবাক রাইয়ের মজার কার্টুন',
    caption: '“বয়স গুনতে গিয়ে ক্যালকুলেটরই কনফিউজড!” 🤓',
    kicker: '⏳ বয়সের রহস্য',
    title: 'ক্যালকুলেটরও প্রেমে পড়ে গেছে!',
    body: `${personName}-এর বয়স গুনতে গিয়ে ক্যালকুলেটরটাও আটকে গেছে! কারণ তোমার বয়স বাড়লেও, আমার কাছে তুমি এখনো সেই একই রকম মায়াবী আর মিষ্টি আছো।`,
    note: 'গোপন তথ্য: বয়স বাড়ার সাথে সাথে তোমার রাগও একটু কিউট হয়েছে 😜',
    confetti: false,
  },
  gift: {
    image: 'images/meme-gift.jpg',
    alt: 'গিফট বক্স থেকে বেরিয়ে আসা খুশি বিড়ালের মিম',
    caption: '“সবচেয়ে বড় গিফট? আমি নিজেই তো আছি!” 😌❤️',
    kicker: '💌 আসল গিফট',
    title: 'সারাজীবনের ভালোবাসা',
    body: `আমার প্রিয় ${personName}, জন্মদিনে তোমাকে দেওয়ার মতো সবচেয়ে দামি জিনিস হলো আমার পুরো মনটা। তোমার প্রতিটি হাসি, প্রতিটি স্বপ্ন আর প্রতিটি দিন যেন আমার সাথেই কাটে—এটাই আমার চাওয়া।`,
    note: 'ওয়ারেন্টি: সারাজীবন পাশে থাকার অলিখিত চুক্তি ❤️',
    confetti: true,
  },
};

// Preload all images immediately so each page opens instantaneously
const preloadedImages = [];
[...OPTION_KEYS.map((k) => OPTIONS[k].image), 'images/us-couple.jpg'].forEach((src) => {
  const img = new Image();
  img.src = src;
  preloadedImages.push(img);
});

const pageVideo = document.getElementById('page-video');
const pageHome = document.getElementById('page-home');
const pageDetail = document.getElementById('page-detail');
const pageSurprise = document.getElementById('page-surprise');
const allPages = [pageVideo, pageHome, pageDetail, pageSurprise];

const introVideo = document.getElementById('intro-video');
const videoTapOverlay = document.getElementById('video-tap-overlay');
const videoActionBtn = document.getElementById('video-action-btn');
const musicBtn = document.getElementById('music-btn');
let videoStarted = false;

const buttons = document.querySelectorAll('.option-btn');
const homeProgress = document.getElementById('home-progress');
const detailProgress = document.getElementById('detail-progress');
const surpriseUnlockBtn = document.getElementById('surprise-unlock-btn');
const celebrateBtn = document.getElementById('celebrate-btn');
const lockToast = document.getElementById('lock-toast');

const backBtn = document.getElementById('back-btn');
const nextBtn = document.getElementById('next-btn');
const detailConfettiBtn = document.getElementById('detail-confetti-btn');
const surpriseBackBtn = document.getElementById('surprise-back-btn');
const surpriseConfettiBtn = document.getElementById('surprise-confetti-btn');

const detailContent = document.getElementById('detail-content');
const detailImg = document.getElementById('detail-img');
const detailCaption = document.getElementById('detail-caption');
const detailKicker = document.getElementById('detail-kicker');
const detailTitle = document.getElementById('detail-title');
const detailBody = document.getElementById('detail-body');
const detailNote = document.getElementById('detail-note');

const visited = new Set();
let unlockedCount = 1; // 1 = only first item ('cake') is unlocked initially
let currentKey = null;
let toastTimer = null;

function showLockHint(key) {
  lockToast.textContent =
    key === 'gift'
      ? 'আগে সবগুলো খোলো, তারপর আসল গিফট! 💌'
      : 'একটু সবুর করো, আগেরটা আগে খোলো 😉';
  lockToast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    lockToast.hidden = true;
  }, 2200);
}

function showPage(targetPage) {
  allPages.forEach((page) => {
    const active = page === targetPage;
    page.classList.toggle('is-active', active);
    page.setAttribute('aria-hidden', active ? 'false' : 'true');
  });

  if (targetPage === pageVideo) {
    musicBtn.hidden = true;
    stopMusic();
  } else {
    musicBtn.hidden = false;
    setMusicMood(targetPage === pageSurprise ? 'surprise' : 'birthday');
    if (musicEnabled) {
      startMusic();
    }
  }
}

function updateProgressUI() {
  homeProgress.textContent = `${toBengaliNumber(visited.size)} / ৪`;
  const allDone = visited.size === OPTION_KEYS.length;

  OPTION_KEYS.forEach((key, idx) => {
    const btn = document.querySelector(`.option-btn[data-option="${key}"]`);
    if (!btn) return;
    const badge = btn.querySelector('.opt-badge');
    const isUnlocked = idx < unlockedCount;
    btn.classList.toggle('is-locked', !isUnlocked);
    if (badge) {
      if (visited.has(key)) {
        badge.textContent = '✓';
      } else if (isUnlocked) {
        badge.textContent = `০${toBengaliNumber(idx + 1)}`;
      } else {
        badge.textContent = '🔒';
      }
    }
  });

  if (allDone) {
    surpriseUnlockBtn.hidden = false;
    nextBtn.textContent = '🎁 স্পেশাল সারপ্রাইজ দেখো ✨';
    nextBtn.classList.add('is-surprise');
  } else {
    nextBtn.textContent = 'পরেরটা দেখো →';
    nextBtn.classList.remove('is-surprise');
  }
}

function renderDetail(key) {
  const data = OPTIONS[key];
  if (!data) return;

  const idx = OPTION_KEYS.indexOf(key);
  currentKey = key;
  visited.add(key);
  lockToast.hidden = true;

  if (idx + 2 > unlockedCount) {
    unlockedCount = Math.min(OPTION_KEYS.length, idx + 2);
  }

  const btn = document.querySelector(`.option-btn[data-option="${key}"]`);
  if (btn) {
    btn.classList.add('visited');
  }

  detailProgress.textContent = `${toBengaliNumber(idx + 1)} / ৪`;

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

function openSurprise() {
  pageSurprise.scrollTop = 0;
  showPage(pageSurprise);
  launchConfetti(110);
}

function startIntroVideo() {
  videoStarted = true;
  videoTapOverlay.hidden = true;
  videoActionBtn.textContent = 'পরের ধাপে যাও →';
  introVideo.muted = false;
  introVideo.volume = 1.0;
  introVideo.play().catch(() => {
    videoStarted = false;
    videoTapOverlay.hidden = false;
    videoActionBtn.textContent = 'হ্যাঁ, ভলিউম ফুল — ভিডিও চালাও 🎬';
  });
}

function finishIntroVideo() {
  if (!introVideo.paused) {
    introVideo.pause();
  }
  showPage(pageHome);
  launchConfetti(55);
}

videoTapOverlay.addEventListener('click', startIntroVideo);

videoActionBtn.addEventListener('click', () => {
  if (!videoStarted) {
    startIntroVideo();
  } else {
    finishIntroVideo();
  }
});

introVideo.addEventListener('ended', finishIntroVideo);

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.option;
    const idx = OPTION_KEYS.indexOf(key);
    if (idx >= unlockedCount) {
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
      showLockHint(key);
      return;
    }
    renderDetail(key);
    showPage(pageDetail);
  });
});

backBtn.addEventListener('click', () => showPage(pageHome));
surpriseBackBtn.addEventListener('click', () => showPage(pageHome));
surpriseUnlockBtn.addEventListener('click', openSurprise);

nextBtn.addEventListener('click', () => {
  if (visited.size === OPTION_KEYS.length) {
    openSurprise();
    return;
  }
  const currentIdx = OPTION_KEYS.indexOf(currentKey);
  const nextIdx = Math.min(OPTION_KEYS.length - 1, currentIdx + 1);
  renderDetail(OPTION_KEYS[nextIdx]);
});

// Champagne & Rose Confetti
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

const CONFETTI_COLORS = ['#c49a5c', '#e6ccb2', '#9b3b5a', '#d4a3af', '#f3e5d8', '#6b4c7a'];

function launchConfetti(count = 60) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 40,
      w: 5 + Math.random() * 5,
      h: 7 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 3.4,
      vy: 2 + Math.random() * 3.6,
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.14,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      alpha: 0.92,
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

// Gentle Web Audio Music Box for Individual Pages
let audioCtx = null;
let musicEnabled = true;
let musicTimer = null;
let noteIndex = 0;
let musicMood = 'birthday';

// Note frequencies (Hz)
const N = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00,
  A4: 440.00, Bb4: 466.16, B4: 493.88, C5: 523.25, D5: 587.33,
  E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00,
};

// Warm music-box Happy Birthday melody [freq, durationMs]
const BIRTHDAY_MELODY = [
  [N.C4, 340], [N.C4, 240], [N.D4, 520], [N.C4, 520], [N.F4, 520], [N.E4, 900],
  [N.C4, 340], [N.C4, 240], [N.D4, 520], [N.C4, 520], [N.G4, 520], [N.F4, 900],
  [N.C4, 340], [N.C4, 240], [N.C5, 520], [N.A4, 520], [N.F4, 520], [N.E4, 520], [N.D4, 850],
  [N.Bb4, 340], [N.Bb4, 240], [N.A4, 520], [N.F4, 520], [N.G4, 520], [N.F4, 1100],
];

// Dreamy romantic arpeggio for the final surprise page
const SURPRISE_MELODY = [
  [N.F4, 380], [N.A4, 380], [N.C5, 380], [N.F5, 650],
  [N.E5, 380], [N.C5, 380], [N.A4, 650],
  [N.D4, 380], [N.F4, 380], [N.A4, 380], [N.D5, 650],
  [N.C5, 380], [N.G4, 380], [N.C5, 850],
];

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

function playSoftNote(freq, durationMs, gainPeak = 0.08) {
  if (!audioCtx || !musicEnabled) return;
  const now = audioCtx.currentTime;
  const dur = durationMs / 1000;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.15);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + dur * 1.2);
}

function scheduleNextNote() {
  if (!musicEnabled) return;
  const seq = musicMood === 'surprise' ? SURPRISE_MELODY : BIRTHDAY_MELODY;
  const [freq, dur] = seq[noteIndex % seq.length];
  playSoftNote(freq, dur);
  noteIndex = (noteIndex + 1) % seq.length;
  musicTimer = setTimeout(scheduleNextNote, dur);
}

function startMusic() {
  ensureAudioContext();
  if (musicTimer || !musicEnabled) return;
  scheduleNextNote();
}

function stopMusic() {
  clearTimeout(musicTimer);
  musicTimer = null;
}

function setMusicMood(mood) {
  if (musicMood !== mood) {
    musicMood = mood;
    noteIndex = 0;
  }
}

musicBtn.addEventListener('click', () => {
  musicEnabled = !musicEnabled;
  musicBtn.textContent = musicEnabled ? '🎵' : '🔇';
  musicBtn.classList.toggle('is-muted', !musicEnabled);
  if (musicEnabled) {
    startMusic();
  } else {
    stopMusic();
  }
});

celebrateBtn.addEventListener('click', () => launchConfetti(75));
detailConfettiBtn.addEventListener('click', () => launchConfetti(65));
surpriseConfettiBtn.addEventListener('click', () => launchConfetti(120));
