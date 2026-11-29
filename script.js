/* ==========================================================
   Скрипты для праздничного лендинга «Маме и Тёте»
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. ПАДАЮЩИЕ ЛЕПЕСТКИ И СЕРДЕЧКИ (CANVAS) ---
  const canvas = document.getElementById('petals-canvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const items = [];
  const TOTAL_ITEMS = 30;
  const colors = ['#fca5b8', '#ffd1dc', '#ff8da1', '#ffc2d1', '#fbcfe8', '#f8bbd0'];

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -30;
      this.size = Math.random() * 14 + 10;
      this.speedY = Math.random() * 1.2 + 0.6;
      this.speedX = Math.sin(Math.random() * Math.PI) * 0.8;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 1.5;
      this.type = Math.random() > 0.4 ? 'petal' : 'heart';
      this.opacity = Math.random() * 0.5 + 0.35;
    }

    update() {
      this.y += this.speedY;
      this.x += Math.sin(this.y * 0.01) * 0.8 + this.speedX;
      this.rotation += this.rotationSpeed;

      if (this.y > height + 30 || this.x < -30 || this.x > width + 30) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;

      if (this.type === 'heart') {
        ctx.fillStyle = this.color;
        const s = this.size * 0.5;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(-s, -s * 0.6, -s * 1.3, s * 0.3, 0, s * 1.2);
        ctx.bezierCurveTo(s * 1.3, s * 0.3, s, -s * 0.6, 0, s * 0.3);
        ctx.fill();
      } else {
        // Petal shape
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 0.6, this.size * 0.35, Math.PI / 4, 0, 2 * Math.PI);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  for (let i = 0; i < TOTAL_ITEMS; i++) {
    items.push(new Particle());
  }

  function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < items.length; i++) {
      items[i].update();
      items[i].draw();
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();


  // --- 2. КОНФЕТТИ И САЛЮТЫ ИЗ СЕРДЕЦ ---
  function fireConfetti(opts = {}) {
    if (typeof confetti !== 'function') return;

    const count = opts.count || 50;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#ff69b4', '#ff1493', '#ff8da1', '#ffd700', '#ffffff', '#e04b73', '#ba68c8'],
      zIndex: 1100
    };

    confetti(Object.assign({}, defaults, opts, {
      particleCount: count,
      spread: opts.spread || 60,
      startVelocity: opts.velocity || 35
    }));
  }

  function heartSalute() {
    if (typeof confetti !== 'function') return;

    // Heart shapes
    const heartShape = confetti.shapeFromPath({
      path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
    });

    confetti({
      shapes: [heartShape],
      scalar: 2,
      particleCount: 40,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#ff4081', '#e91e63', '#ff79b0', '#ffb2c9', '#ba68c8'],
      zIndex: 1100
    });
  }

  // Confetti buttons
  const heroConfettiBtn = document.getElementById('hero-confetti-btn');
  if (heroConfettiBtn) {
    heroConfettiBtn.addEventListener('click', () => {
      heartSalute();
      fireConfetti({ spread: 90, count: 70 });
    });
  }

  const headerLoveBtn = document.getElementById('header-love-btn');
  if (headerLoveBtn) {
    headerLoveBtn.addEventListener('click', () => {
      heartSalute();
    });
  }

  const finalHugBtn = document.getElementById('final-hug-btn');
  if (finalHugBtn) {
    finalHugBtn.addEventListener('click', () => {
      heartSalute();
      fireConfetti({ count: 110, spread: 100 });
      setTimeout(() => heartSalute(), 320);
    });
  }


  // --- 3. ПЕРЕКЛЮЧЕНИЕ ПИСЕМ (МАМЕ / ТЁТЕ) ---
  const letterTabBtns = document.querySelectorAll('.letter-tab-btn');
  const letterPanes = document.querySelectorAll('.letter-pane');

  letterTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      letterTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetLetter = btn.getAttribute('data-letter');
      const targetId = `letter-${targetLetter}`;

      letterPanes.forEach(pane => {
        if (pane.id === targetId) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });

      fireConfetti({ count: 25, spread: 45 });
    });
  });


  // --- 4. ГЕНЕРАТОР ТЁПЛЫХ СЛОВ И КОМПЛИМЕНТОВ ---
  const compliments = [
    '«Мама и тётя, вы — наше главное чудо, тепло и вдохновение!»',
    '«Мамочка, спасибо за жизнь, нежность и бесконечную заботу!»',
    '«Любимая тётя, спасибо за то, что ты стала нашей второй мамой!»',
    '«Ваши лучезарные улыбки делают счастливым каждый наш день!»',
    '«Мы с братом безумно гордимся, что у нас есть вы обе!»',
    '«Ваши объятия — самое уютное и безопасное место на Земле!»',
    '«Вы две самые красивые, добрые, мудрые и любимые женщины в мире!»',
    '«Мы сделаем всё, чтобы вы улыбались и радовались каждый день!»',
    '«Спасибо за домашний уют, вкусный чай и душевные разговоры!»',
    '«Мама и тётя, мы любим вас больше всего на свете!»'
  ];

  const complimentDisplay = document.getElementById('compliment-text');
  const complimentBtn = document.getElementById('compliment-btn');
  let lastIndex = -1;

  if (complimentBtn && complimentDisplay) {
    complimentBtn.addEventListener('click', () => {
      let index;
      do {
        index = Math.floor(Math.random() * compliments.length);
      } while (index === lastIndex && compliments.length > 1);
      lastIndex = index;

      complimentDisplay.style.opacity = '0';
      complimentDisplay.style.transform = 'scale(0.95)';

      setTimeout(() => {
        complimentDisplay.textContent = compliments[index];
        complimentDisplay.style.opacity = '1';
        complimentDisplay.style.transform = 'scale(1)';
        fireConfetti({ count: 22, spread: 50 });
      }, 180);
    });
  }


  // --- 5. ФИЛЬТРАЦИЯ ГАЛЕРЕИ ФОТОГРАФИЙ ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategories = (item.getAttribute('data-category') || '').split(/\s+/);
        if (filterValue === 'all' || itemCategories.includes(filterValue)) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });


  // --- 6. LIGHTBOX МОДАЛЬНОЕ ОКНО ---
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(imgSrc, captionText) {
    lightboxImg.src = imgSrc;
    lightboxCaption.textContent = captionText || '';
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.photo-card').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.gallery-img');
      const caption = img.getAttribute('data-caption') || card.querySelector('.photo-desc').textContent;
      openLightbox(img.src, caption);
    });
  });

  document.querySelectorAll('.polaroid-card').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.polaroid-img');
      const caption = card.querySelector('.polaroid-caption').textContent;
      openLightbox(img.src, caption);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  const backdrop = document.querySelector('.lightbox-backdrop');
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
      closeLightbox();
    }
  });


  // --- 7. БЫСТРАЯ ЗАГРУЗКА РЕАЛЬНЫХ ФОТО ДЛЯ ПРЕДПРОСМОТРА ---
  const photoInput = document.getElementById('quick-photo-input');
  const resetBtn = document.getElementById('reset-photos-btn');
  const galleryImgs = document.querySelectorAll('.gallery-img');
  const originalSources = Array.from(galleryImgs).map(img => img.src);

  if (photoInput) {
    photoInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files);
      if (!files.length) return;

      files.forEach((file, index) => {
        if (index < galleryImgs.length) {
          const reader = new FileReader();
          reader.onload = (event) => {
            galleryImgs[index].src = event.target.result;
          };
          reader.readAsDataURL(file);
        }
      });

      if (resetBtn) resetBtn.style.display = 'inline-flex';
      fireConfetti({ count: 40, spread: 70 });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      galleryImgs.forEach((img, i) => {
        img.src = originalSources[i];
      });
      resetBtn.style.display = 'none';
      if (photoInput) photoInput.value = '';
    });
  }


  // --- 8. ИНТЕРАКТИВНЫЙ БУКЕТ ДЛЯ МАМЫ И ТЁТИ ---
  const flowerBtns = document.querySelectorAll('.flower-btn');
  const bouquetFlowers = document.getElementById('bouquet-flowers');
  const flowerCounter = document.getElementById('flower-counter');
  const bouquetMessage = document.getElementById('bouquet-message');
  const sendBouquetBtn = document.getElementById('send-bouquet-btn');
  const clearBouquetBtn = document.getElementById('clear-bouquet-btn');

  let currentFlowerCount = 1;

  flowerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const symbol = btn.getAttribute('data-symbol');
      const flowerName = btn.getAttribute('data-flower');

      // Remove initial big icon if it's there
      const initFlower = bouquetFlowers.querySelector('.init-flower');
      if (initFlower) initFlower.remove();

      // Create flower span
      const flowerSpan = document.createElement('span');
      flowerSpan.className = 'flower-item';
      flowerSpan.textContent = symbol;
      flowerSpan.title = flowerName;

      // Random slight tilt
      const randomRot = (Math.random() - 0.5) * 30;
      flowerSpan.style.transform = `rotate(${randomRot}deg)`;

      bouquetFlowers.appendChild(flowerSpan);
      currentFlowerCount++;
      flowerCounter.textContent = currentFlowerCount;

      // Messages based on count
      if (currentFlowerCount >= 15) {
        bouquetMessage.textContent = 'Огромная охапка цветов для наших двух любимых женщин! 💐💖';
      } else if (currentFlowerCount >= 8) {
        bouquetMessage.textContent = 'Какой пышный и прекрасный букет получается! ✨';
      } else if (currentFlowerCount >= 4) {
        bouquetMessage.textContent = 'Цветов становится больше, прямо как нашей любви! 🌸🌷';
      }

      // Small confetti burst
      fireConfetti({ count: 12, spread: 30 });
    });
  });

  if (sendBouquetBtn) {
    sendBouquetBtn.addEventListener('click', () => {
      // Grand celebration sequence
      heartSalute();
      fireConfetti({ count: 120, spread: 90 });
      setTimeout(() => {
        heartSalute();
        fireConfetti({ count: 80, spread: 120, origin: { y: 0.5 } });
      }, 400);

      bouquetMessage.textContent = '🎉 Букет с двойной любовью подарен маме и тёте! Мы вас очень любим! ❤️🌷';
    });
  }

  if (clearBouquetBtn) {
    clearBouquetBtn.addEventListener('click', () => {
      bouquetFlowers.innerHTML = '<span class="init-flower">💐</span>';
      currentFlowerCount = 1;
      flowerCounter.textContent = '1';
      bouquetMessage.textContent = 'Добавьте ещё любимых цветов!';
    });
  }


  // --- 9. НЕЖНАЯ АМБИЕНТНАЯ МЕЛОДИЯ (WEB AUDIO API) ---
  const musicToggle = document.getElementById('music-toggle');
  const musicIcon = document.getElementById('music-icon');
  let audioCtx = null;
  let isPlayingMusic = false;
  let musicTimer = null;

  // Pentatonic warm notes in Hz
  const notes = [
    261.63, // C4
    293.66, // D4
    329.63, // E4
    392.00, // G4
    440.00, // A4
    523.25, // C5
    587.33, // D5
    659.25  // E5
  ];

  const melody = [0, 2, 4, 5, 4, 2, 3, 1, 0, 4, 6, 7, 6, 4, 5, 2];
  let noteIndex = 0;

  function playGentleNote(freq) {
    if (!audioCtx) return;

    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.6);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 1.7);
    } catch (e) {
      console.warn('Audio playback issue:', e);
    }
  }

  function startMusicLoop() {
    isPlayingMusic = true;
    musicIcon.textContent = '⏸️';
    musicToggle.setAttribute('title', 'Приостановить мелодию');

    function step() {
      if (!isPlayingMusic) return;
      const noteFreq = notes[melody[noteIndex % melody.length]];
      playGentleNote(noteFreq);
      noteIndex++;
      musicTimer = setTimeout(step, 850);
    }
    step();
  }

  function stopMusicLoop() {
    isPlayingMusic = false;
    musicIcon.textContent = '🎵';
    musicToggle.setAttribute('title', 'Включить нежную мелодию');
    if (musicTimer) clearTimeout(musicTimer);
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          audioCtx = new AudioContext();
        }
      }

      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      if (isPlayingMusic) {
        stopMusicLoop();
      } else {
        startMusicLoop();
      }
    });
  }

});
