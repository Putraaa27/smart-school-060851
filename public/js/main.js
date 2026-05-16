// ===== PARTICLES =====
function createParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;
  const colors = ['#C0392B', '#F1C40F', '#FFFFFF', '#1A2744'];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 6 + 3;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }
}

// ===== DARK MODE =====
const darkBtn = document.getElementById('darkToggle');
const body = document.body;

function applyTheme(mode) {
  if (mode === 'light') {
    body.classList.add('light-mode');
    if (darkBtn) darkBtn.textContent = '☀️';
  } else {
    body.classList.remove('light-mode');
    if (darkBtn) darkBtn.textContent = '🌙';
  }
}

const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

if (darkBtn) {
  darkBtn.addEventListener('click', () => {
    const current = body.classList.contains('light-mode') ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', next);
    applyTheme(next);
  });
}

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// Hamburger
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, suffix = '') {
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== COUNTER OBSERVER =====
const counterEls = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      animateCounter(el, target, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counterEls.forEach(el => counterObserver.observe(el));

// ===== PROGRESS BARS =====
const progressBars = document.querySelectorAll('.progress-fill');
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      el.style.width = el.dataset.width + '%';
      progressObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });
progressBars.forEach(el => progressObserver.observe(el));

// ===== GALLERY MODAL =====
const galleryModal = document.getElementById('galleryModal');
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const emoji = item.querySelector('.gallery-item-inner').textContent.trim();
    const caption = item.querySelector('.gallery-caption')?.textContent || '';
    document.getElementById('modalEmoji').textContent = emoji;
    document.getElementById('modalTitle').textContent = caption;
    galleryModal.classList.add('open');
  });
});

document.getElementById('modalClose')?.addEventListener('click', () => {
  galleryModal.classList.remove('open');
});
galleryModal?.addEventListener('click', (e) => {
  if (e.target === galleryModal) galleryModal.classList.remove('open');
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ===== CHATBOT =====
const chatFab = document.getElementById('chatFab');
const chatWindow = document.getElementById('chatWindow');
const chatClose = document.getElementById('chatClose');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');

const SCHOOL_CONTEXT = `
Kamu adalah asisten AI resmi UPT SD Negeri 060851 Medan. 
Informasi sekolah:
- Nama: UPT SD Negeri 060851
- NPSN: 10220784
- Akreditasi: B
- Berdiri: 1910
- Kurikulum: Kurikulum Merdeka
- Status: Sekolah Dasar Negeri
- Alamat: Jl. Madong Lubis 1, Sei Kera Hilir II, Medan Perjuangan, Medan, Sumatera Utara
- Operasional: Senin - Sabtu, 07:00 - 13:00 WIB
- Luas: 2.926 m²
- Guru: 8 orang
- Staf: 2 orang
- Ruang Kelas: 9 ruang
- Perpustakaan: 1
- Kamar Mandi: 8
- Internet: Tersedia
- Listrik: Tersedia
- Laboratorium: Tidak tersedia

Jawab pertanyaan dengan ramah, informatif, dan dalam Bahasa Indonesia. 
Bantu siswa, orang tua, dan pengunjung mengenal sekolah ini secara digital.
Jika ditanya hal di luar sekolah, arahkan kembali ke informasi sekolah.
`;

function openChat() {
  chatWindow.classList.add('open');
  chatFab.style.display = 'none';
}

function closeChat() {
  chatWindow.classList.remove('open');
  chatFab.style.display = 'flex';
}

chatFab?.addEventListener('click', openChat);
chatClose?.addEventListener('click', closeChat);

function addMessage(text, sender = 'bot') {
  const msg = document.createElement('div');
  msg.classList.add('msg', sender);
  msg.innerHTML = `
    <div class="msg-avatar">${sender === 'bot' ? '🤖' : '👤'}</div>
    <div class="msg-bubble">${text.replace(/\n/g, '<br>')}</div>
  `;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addTyping() {
  const typing = document.createElement('div');
  typing.classList.add('msg', 'bot');
  typing.id = 'typingIndicator';
  typing.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-bubble">
      <div class="typing-indicator">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  document.getElementById('typingIndicator')?.remove();
}

async function sendMessage(text) {
  if (!text.trim()) return;
  addMessage(text, 'user');
  chatInput.value = '';
  chatSend.disabled = true;
  addTyping();

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, context: SCHOOL_CONTEXT })
    });
    const data = await res.json();
    removeTyping();
    addMessage(data.reply || 'Maaf, terjadi kesalahan. Silakan coba lagi.', 'bot');
  } catch (e) {
    removeTyping();
    addMessage('Maaf, koneksi gagal. Pastikan server berjalan dan API key sudah dikonfigurasi.', 'bot');
  }

  chatSend.disabled = false;
  chatInput.focus();
}

chatSend?.addEventListener('click', () => sendMessage(chatInput.value));
chatInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage(chatInput.value);
  }
});

// Suggestions
document.querySelectorAll('.suggestion-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    sendMessage(chip.textContent);
  });
});

// ===== CHARTS =====
function initCharts() {
  // Pie chart
  const pieCtx = document.getElementById('facilityPie')?.getContext('2d');
  if (pieCtx) {
    new Chart(pieCtx, {
      type: 'doughnut',
      data: {
        labels: ['Ruang Kelas', 'Perpustakaan', 'Kamar Mandi', 'Area Lain'],
        datasets: [{
          data: [9, 1, 8, 5],
          backgroundColor: ['#C0392B', '#F1C40F', '#1A2744', '#2A3F55'],
          borderColor: 'transparent',
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: document.body.classList.contains('light-mode') ? '#1A2744' : '#fff',
              padding: 16,
              font: { family: 'Sora', size: 11 }
            }
          }
        }
      }
    });
  }

  // Bar chart
  const barCtx = document.getElementById('infraBar')?.getContext('2d');
  if (barCtx) {
    new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: ['Guru', 'Staf', 'Kelas', 'Perpustakaan', 'KM', 'Luas (×100m²)'],
        datasets: [{
          label: 'Infrastruktur Sekolah',
          data: [8, 2, 9, 1, 8, 29],
          backgroundColor: [
            'rgba(192,57,43,0.8)', 'rgba(241,196,15,0.8)',
            'rgba(26,39,68,0.9)', 'rgba(46,204,113,0.8)',
            'rgba(52,152,219,0.8)', 'rgba(155,89,182,0.8)'
          ],
          borderRadius: 8,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(255,255,255,0.05)' },
            ticks: {
              color: document.body.classList.contains('light-mode') ? '#1A2744' : 'rgba(255,255,255,0.6)',
              font: { family: 'Sora', size: 10 }
            }
          },
          x: {
            grid: { display: false },
            ticks: {
              color: document.body.classList.contains('light-mode') ? '#1A2744' : 'rgba(255,255,255,0.6)',
              font: { family: 'Sora', size: 10 }
            }
          }
        }
      }
    });
  }
}

// Wait for Chart.js to load
if (typeof Chart !== 'undefined') {
  initCharts();
} else {
  window.addEventListener('load', initCharts);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  createParticles();

  // Initial bot message
  setTimeout(() => {
    if (chatMessages && chatMessages.children.length === 0) {
      addMessage('Halo! 👋 Saya asisten AI UPT SD Negeri 060851. Saya siap membantu Anda mengenal sekolah kami. Silakan tanyakan apa saja!', 'bot');
    }
  }, 500);
});
