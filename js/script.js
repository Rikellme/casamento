/* ==========================================================================
   LÓGICA INTERATIVA - SITE DE CASAMENTO (24/10/2027)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initEnvelopeAnimation();
  initPetalsCanvas();
  initCountdown();
  initNavigation();
  initScrollReveals();
  initGiftsSection();
  initAudioPlayer();
  initModalCloseHandlers();
});

/* --------------------------------------------------------------------------
   0. ANIMAÇÃO DE ABERTURA DO ENVELOPE DE CONVITE
   -------------------------------------------------------------------------- */
function initEnvelopeAnimation() {
  const overlay = document.getElementById('envelope-overlay');
  const waxSeal = document.getElementById('wax-seal');
  const envelope = document.querySelector('.envelope');
  const enterBtn = document.getElementById('btn-card-enter');

  if (!overlay || !waxSeal || !envelope) return;

  let transitionTimer = null;

  function closeOverlayAndEnterSite() {
    if (overlay.classList.contains('hide-envelope')) return;

    overlay.classList.add('hide-envelope');

    // Auto-iniciar áudio ambiente de fundo
    const audioBtn = document.getElementById('audio-toggle-btn');
    if (audioBtn && !audioBtn.classList.contains('playing')) {
      audioBtn.click();
    }
  }

  function openEnvelope() {
    if (envelope.classList.contains('opening')) return;
    
    // 1. Inicia animação 3D de abertura
    envelope.classList.add('opening');

    // 2. Aguarda a carta subir e dá 4.5 segundos para leitura do convidado
    transitionTimer = setTimeout(() => {
      closeOverlayAndEnterSite();
    }, 4500);
  }

  waxSeal.addEventListener('click', (e) => {
    e.stopPropagation();
    openEnvelope();
  });

  envelope.addEventListener('click', (e) => {
    if (!envelope.classList.contains('opening')) {
      openEnvelope();
    }
  });

  // Botão explícito para entrar antes dos 4.5s
  if (enterBtn) {
    enterBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (transitionTimer) clearTimeout(transitionTimer);
      closeOverlayAndEnterSite();
    });
  }
}

/* --------------------------------------------------------------------------
   1. ANIMAÇÃO DE PÉTALAS / PARTÍCULAS DOURADAS (CANVAS)
   -------------------------------------------------------------------------- */
function initPetalsCanvas() {
  const canvas = document.getElementById('petals-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const petalsCount = 35;
  const petals = [];

  class Petal {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * -height;
      this.size = Math.random() * 8 + 4;
      this.speedY = Math.random() * 1.2 + 0.5;
      this.speedX = Math.random() * 0.8 - 0.4;
      this.opacity = Math.random() * 0.6 + 0.2;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 1.5;
      // Tons de marrom acobreado e dourado
      const colors = ['#C5A059', '#E5CA93', '#B88B68', '#D4AF37', '#8C5E3C'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.y += this.speedY;
      this.x += Math.sin(this.y * 0.01) + this.speedX;
      this.rotation += this.rotationSpeed;

      if (this.y > height + 20) {
        this.reset();
        this.y = -10;
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;

      // Desenho de uma pétala delicada
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(this.size, -this.size / 2, this.size, this.size, 0, this.size * 1.5);
      ctx.bezierCurveTo(-this.size, this.size, -this.size, -this.size / 2, 0, 0);
      ctx.fill();

      ctx.restore();
    }
  }

  for (let i = 0; i < petalsCount; i++) {
    petals.push(new Petal());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    petals.forEach((petal) => {
      petal.update();
      petal.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   2. CONTADOR REGRESSIVO - 24/10/2027 ÀS 11:00
   -------------------------------------------------------------------------- */
function initCountdown() {
  const weddingDate = new Date(2027, 9, 24, 11, 0, 0).getTime(); // Mês 9 = Outubro (0-indexed) - 11h00

  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMinutes = document.getElementById('cd-minutes');
  const elSeconds = document.getElementById('cd-seconds');

  if (!elDays) return;

  function updateTimer() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
      elDays.textContent = '00';
      elHours.textContent = '00';
      elMinutes.textContent = '00';
      elSeconds.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    elDays.textContent = String(days).padStart(2, '0');
    elHours.textContent = String(hours).padStart(2, '0');
    elMinutes.textContent = String(minutes).padStart(2, '0');
    elSeconds.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* --------------------------------------------------------------------------
   3. NAVEGAÇÃO & STICKY HEADER
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header no scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Highlighting active section link
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('open')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });
  }

  // Função de rolagem ultra suave com animação por quadros (800ms easeInOutQuad)
  function smoothScrollToTarget(targetPosition, duration = 800) {
    const startPosition = window.pageYOffset || document.documentElement.scrollTop;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animationLoop(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);

      // Easing suave (easeInOutQuad: início e fim desacelerados)
      const ease = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      window.scrollTo(0, startPosition + distance * ease);

      if (timeElapsed < duration) {
        requestAnimationFrame(animationLoop);
      }
    }

    requestAnimationFrame(animationLoop);
  }

  // Rolar suavemente para as seções ao clicar nos links (Smooth Scroll por Animação JS)
  const allAnchorLinks = document.querySelectorAll('a[href^="#"]');

  allAnchorLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();

        // Fechar menu mobile se estiver aberto
        if (navMenu && navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          const icon = mobileToggle ? mobileToggle.querySelector('i') : null;
          if (icon) icon.className = 'fa-solid fa-bars';
        }

        // Calcular posição exata considerando a altura do header fixo
        const headerHeight = header ? header.offsetHeight : 80;
        const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - (headerHeight - 10);

        // Executa a animação de deslizar suave em 800ms
        smoothScrollToTarget(targetPosition, 800);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. EFEITO DE REVELAÇÃO NO SCROLL (INTERSECTION OBSERVER)
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. LISTA DE PRESENTES & MODAL PIX
   -------------------------------------------------------------------------- */

const giftsData = [
  {
    id: 1,
    title: 'Cota Livre - Carinho a Escolher',
    category: 'experiencias',
    price: null,
    icon: 'fa-heart',
    desc: 'Contribua com o valor que sentir no coração para o nosso novo lar.'
  },
  // {
  //   id: 2,
  //   title: 'Adega & Vinhos para Comemorações',
  //   category: 'lar',
  //   price: 200.0,
  //   icon: 'fa-wine-glass',
  //   desc: 'Para brindarmos a cada novo ano e conquista dessa história.'
  // },
  {
    id: 8,
    title: 'Jogo de Cama & Enxoval',
    category: 'lar',
    price: 200.0,
    icon: 'fa-bed',
    desc: 'Para deixar o nosso cantinho ainda mais confortável e aconchegante.',
    pixMsg: 'Feliz por viver esse dia! Aceitem esse mimo pro novo lar',
    pixTxId: 'JOGOCAMAENXOVAL'
  },
  {
    id: 2,
    title: 'Café da Manhã Especial na Cama',
    category: 'experiencias',
    price: 250.0,
    icon: 'fa-mug-hot',
    desc: 'Carinho para começar o primeiro dia de casados da melhor forma!',
    pixMsg: 'Feliz em dividir esse momento! Um carinho pro primeiro dia',
    pixTxId: 'CAFEDAMANHA'
  },
  {
    id: 3,
    title: 'Jogo de Panelas',
    category: 'lar',
    price: 320.0,
    icon: 'fa-kitchen-set',
    desc: 'Para preparar refeições deliciosas na nova cozinha da família.',
    pixMsg: 'Alegria celebrar esse amor! Um presente pra nova cozinha',
    pixTxId: 'JOGODEPANELAS'
  },
  {
    id: 4,
    title: 'Jantar Romântico na Lua de Mel',
    category: 'luademel',
    price: 400.0,
    icon: 'fa-utensils',
    desc: 'Um jantar inesquecível à beira-mar com brisa suave e um bom vinho.',
    pixMsg: 'Feliz por celebrar esse dia! Aceitem esse jantar com amor',
    pixTxId: 'JANTARROMANTICO'
  },
  {
    id: 5,
    title: 'Passeio de Lancha ao Pôr do Sol',
    category: 'luademel',
    price: 450.0,
    icon: 'fa-ship',
    desc: 'Uma experiência mágica navegando pelas águas paradisíacas.',
    pixMsg: 'Feliz em viver esse momento! Aceitem esse passeio com amor',
    pixTxId: 'PASSEIODELANCHA'
  },
  {
    id: 6,
    title: 'Dia de Spa para o Casal',
    category: 'experiencias',
    price: 500.0,
    icon: 'fa-spa',
    desc: 'Um momento de puro relaxamento pós-casamento.',
    pixMsg: 'Que alegria celebrar esse amor! Aceitem esse dia de paz',
    pixTxId: 'DIADESPA'
  },
  {
    id: 9,
    title: 'Decoração & Conforto para a Sala',
    category: 'lar',
    price: 650.0,
    icon: 'fa-couch',
    desc: 'Para receber amigos e família com muito carinho no nosso novo lar.',
    pixMsg: 'Feliz em fazer parte disso! Um mimo de amor pra sala nova',
    pixTxId: 'DECORACAOSALA'
  },
  {
    id: 7,
    title: 'Cota Ouro - Viagem dos Sonhos',
    category: 'luademel',
    price: 1000.0,
    icon: 'fa-plane-departure',
    desc: 'Ajude os noivos a voar mais longe na viagem de lua de mel.',
    pixMsg: 'Alegria dividir esse dia! Aceitem esse carinho pra viagem',
    pixTxId: 'COTAOUROVIAGEM'
  },
];

let selectedGift = null;

function initGiftsSection() {
  const grid = document.getElementById('gifts-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (!grid) return;

  function renderGifts(category = 'all') {
    grid.innerHTML = '';
    const filtered = category === 'all' 
      ? giftsData 
      : giftsData.filter(g => g.category === category);

    filtered.forEach(gift => {
      const card = document.createElement('div');
      card.className = 'gift-card reveal-on-scroll active';
      if (gift.id === 1) {
        card.classList.add('gift-cota-livre');
      }
      const priceText = gift.price ? `R$ ${gift.price.toFixed(2).replace('.', ',')}` : 'Valor Livre';
      card.innerHTML = `
        <div class="gift-icon-box">
          <i class="fa-solid ${gift.icon}"></i>
        </div>
        <h3>${gift.title}</h3>
        <p>${gift.desc}</p>
        <div class="gift-price">${priceText}</div>
        <button class="btn btn-primary btn-block" onclick="openGiftModal(${gift.id})">
          <i class="fa-solid fa-gift"></i> Presentear
        </button>
      `;
      grid.appendChild(card);
    });
  }

  renderGifts();

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      renderGifts(cat);
    });
  });
}

/* --------------------------------------------------------------------------
   UTILITÁRIOS PARA PIX OFICIAL (EMV BR CODE DO BANCO CENTRAL)
   -------------------------------------------------------------------------- */
function crc16CCITT(str) {
  let crc = 0xFFFF;
  const polynomial = 0x1021;

  for (let i = 0; i < str.length; i++) {
    const b = str.charCodeAt(i);
    for (let j = 0; j < 8; j++) {
      const bit = ((b >> (7 - j)) & 1) === 1;
      const c15 = ((crc >> 15) & 1) === 1;
      crc <<= 1;
      if (c15 ^ bit) {
        crc ^= polynomial;
      }
    }
  }
  return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
}

function generatePixPayload(chave, valor = null, nome = 'NOIVOS', cidade = 'BRASIL', txtId = '***', descricao = '') {
  const chavePix = chave.trim();
  const nomeMerchant = nome.substring(0, 25).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  const cidadeMerchant = cidade.substring(0, 15).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

  const gui = "0014br.gov.bcb.pix";
  const keyField = `01${String(chavePix.length).padStart(2, '0')}${chavePix}`;

  // Subcampo 02 (descrição/mensagem fixa) respeitando o limite total de 99 chars da tag 26
  let descField = "";
  if (descricao) {
    const maxDescLen = Math.max(0, 99 - (gui.length + keyField.length + 4));
    const descClean = descricao
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\x20-\x7E]/g, "")
      .trim()
      .substring(0, maxDescLen);
    if (descClean) {
      descField = `02${String(descClean.length).padStart(2, '0')}${descClean}`;
    }
  }

  const merchantAccountInfo = gui + keyField + descField;
  
  const id26 = `26${String(merchantAccountInfo.length).padStart(2, '0')}${merchantAccountInfo}`;
  const id52 = "52040000";
  const id53 = "5303986";
  
  let id54 = "";
  if (valor !== null && valor !== undefined && parseFloat(valor) > 0) {
    const valFormatted = parseFloat(valor).toFixed(2);
    id54 = `54${String(valFormatted.length).padStart(2, '0')}${valFormatted}`;
  }

  const id58 = "5802BR";
  const id59 = `59${String(nomeMerchant.length).padStart(2, '0')}${nomeMerchant}`;
  const id60 = `60${String(cidadeMerchant.length).padStart(2, '0')}${cidadeMerchant}`;

  const cleanTxtId = txtId === '***'
    ? '***'
    : (txtId
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9]/g, "")
        .substring(0, 25) || '***');
  const additionalData = `05${String(cleanTxtId.length).padStart(2, '0')}${cleanTxtId}`;
  const id62 = `62${String(additionalData.length).padStart(2, '0')}${additionalData}`;

  const payloadSemCRC = `000201${id26}${id52}${id53}${id54}${id58}${id59}${id60}${id62}6304`;
  const checksum = crc16CCITT(payloadSemCRC);
  
  return payloadSemCRC + checksum;
}

function openGiftModal(giftId) {
  selectedGift = giftsData.find(g => g.id === giftId);
  if (!selectedGift) return;

  const isFlexible = !selectedGift.price || selectedGift.price === 0;
  const priceFormatted = isFlexible 
    ? 'Valor Livre' 
    : `R$ ${selectedGift.price.toFixed(2).replace('.', ',')}`;

  document.getElementById('modal-gift-title').textContent = selectedGift.title;
  document.getElementById('modal-gift-price').textContent = priceFormatted;
  document.getElementById('modal-gift-desc').textContent = selectedGift.desc;

  // Gerar o Payload BR Code Oficial Pix (Sem valor se for Cota Livre, ou com valor, mensagem e txid nos presentes fixos)
  const phoneKey = '+5511977292574';
  const pixPayload = generatePixPayload(
    phoneKey,
    isFlexible ? null : selectedGift.price,
    'NOIVOS',
    'BRASIL',
    isFlexible ? '***' : (selectedGift.pixTxId || '***'),
    isFlexible ? '' : (selectedGift.pixMsg || '')
  );

  // Atualiza a imagem do QR Code com o Payload correspondente
  const qrImg = document.querySelector('.pix-qr-img');
  if (qrImg) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(pixPayload)}&color=2C1A14&bgcolor=FAF7F2`;
  }

  // Atualiza o input oculto para o Pix Copia e Cola
  const input = document.getElementById('pix-key-input');
  if (input) {
    input.value = pixPayload;
  }

  const modal = document.getElementById('gift-modal');
  modal.style.display = 'flex';
}

function closeGiftModal() {
  const modal = document.getElementById('gift-modal');
  modal.style.display = 'none';
}

function initModalCloseHandlers() {
  const backdrops = document.querySelectorAll('.modal-backdrop, .lightbox-backdrop');

  backdrops.forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      // Fecha se o clique foi diretamente na camada escura externa (backdrop)
      if (e.target === backdrop) {
        backdrop.style.display = 'none';
      }
    });
  });

  // Suporte a fechar modais ativas com a tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      backdrops.forEach(backdrop => {
        backdrop.style.display = 'none';
      });
    }
  });
}

function copyPixKey() {
  const input = document.getElementById('pix-key-input');
  const pixKey = input ? input.value : '+5511977292574';

  if (navigator.clipboard) {
    navigator.clipboard.writeText(pixKey);
  } else if (input) {
    input.type = 'text';
    input.select();
    document.execCommand('copy');
    input.type = 'hidden';
  }

  showToast('Código Pix Copia e Cola com o valor do presente copiado! 💖');
}

function confirmGiftContribution() {
  closeGiftModal();
  showToast('Muito obrigado pelo presente e pelo carinho! ❤️');
}

/* --------------------------------------------------------------------------
   6. MODAL DE MAPA
   -------------------------------------------------------------------------- */
function openMapModal(title, address) {
  document.getElementById('map-modal-title').textContent = title;
  document.getElementById('map-modal-address').textContent = address;
  
  const gMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  document.getElementById('google-maps-link').href = gMapsUrl;

  document.getElementById('map-modal').style.display = 'flex';
}

function closeMapModal() {
  document.getElementById('map-modal').style.display = 'none';
}

/* --------------------------------------------------------------------------
   7. LIGHTBOX DA GALERIA DE FOTOS
   -------------------------------------------------------------------------- */
function getGalleryImages() {
  return Array.from(document.querySelectorAll('.gallery-grid .gallery-item')).map((item) => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-overlay span');
    return {
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : '',
      title: caption ? caption.textContent.trim() : ''
    };
  });
}

let currentLightboxIndex = 0;

function openLightbox(index) {
  const images = getGalleryImages();
  if (!images.length || index < 0 || index >= images.length) return;
  currentLightboxIndex = index;
  updateLightbox();
  document.getElementById('lightbox-modal').style.display = 'flex';
}

function closeLightbox() {
  document.getElementById('lightbox-modal').style.display = 'none';
}

function changeLightboxImg(direction) {
  const images = getGalleryImages();
  if (!images.length) return;
  currentLightboxIndex = (currentLightboxIndex + direction + images.length) % images.length;
  updateLightbox();
}

function updateLightbox() {
  const images = getGalleryImages();
  const item = images[currentLightboxIndex];
  if (!item) return;

  const lightboxImg = document.getElementById('lightbox-img');
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt || item.title;
  document.getElementById('lightbox-caption').textContent = item.title;
}

/* --------------------------------------------------------------------------
   8. FORMULÁRIO RSVP (CONFIRMAR PRESENÇA)
   -------------------------------------------------------------------------- */
function initRSVPForm() {
  const form = document.getElementById('rsvp-form');
  const guestsSelect = document.getElementById('rsvp-guests');
  const guestsGroup = document.getElementById('guests-names-group');
  const successBox = document.getElementById('rsvp-success');
  const btnEdit = document.getElementById('btn-edit-rsvp');

  if (!form) return;

  // Toggle acompanhantes
  if (guestsSelect && guestsGroup) {
    guestsSelect.addEventListener('change', (e) => {
      if (parseInt(e.target.value) > 0) {
        guestsGroup.style.display = 'block';
      } else {
        guestsGroup.style.display = 'none';
      }
    });
  }

  // Verificar se já respondeu
  const savedRSVP = localStorage.getItem('wedding_rsvp_data');
  if (savedRSVP) {
    showRSVPSuccessState(JSON.parse(savedRSVP));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('rsvp-name').value;
    const phone = document.getElementById('rsvp-phone').value;
    const email = document.getElementById('rsvp-email').value;
    const attendance = document.querySelector('input[name="attendance"]:checked').value;
    const guests = guestsSelect ? guestsSelect.value : 0;
    const guestsNames = document.getElementById('rsvp-guests-names').value;
    const message = document.getElementById('rsvp-message').value;

    const rsvpData = { name, phone, email, attendance, guests, guestsNames, message, date: new Date().toLocaleDateString() };

    localStorage.setItem('wedding_rsvp_data', JSON.stringify(rsvpData));
    showRSVPSuccessState(rsvpData);
    showToast('Presença confirmada com sucesso! ✨');
  });

  if (btnEdit) {
    btnEdit.addEventListener('click', () => {
      form.style.display = 'flex';
      successBox.style.display = 'none';
    });
  }
}

function showRSVPSuccessState(data) {
  const form = document.getElementById('rsvp-form');
  const successBox = document.getElementById('rsvp-success');
  const msgEl = document.getElementById('rsvp-success-msg');

  if (form && successBox) {
    form.style.display = 'none';
    successBox.style.display = 'block';

    if (data.attendance === 'sim') {
      msgEl.textContent = `Olá ${data.name}! Sua presença (${parseInt(data.guests) + 1} pessoa(s)) foi confirmada com alegria! Mal podemos esperar por esse grande dia.`;
    } else {
      msgEl.textContent = `Olá ${data.name}. Sentiremos sua falta, mas agradecemos muito pelo carinho e pelas boas energias!`;
    }
  }
}

/* --------------------------------------------------------------------------
   9. MURAL DE RECADOS (GUESTBOOK)
   -------------------------------------------------------------------------- */
const initialMessages = [
  {
    name: 'Mariana & Lucas',
    relation: 'Padrinhos',
    message: 'Que a caminhada de vocês seja repleta de luz, cumplicidade e muitas alegrias. Estamos muito honrados em vivenciar esse amor de perto!',
    date: '20/07/2026'
  },
  {
    name: 'Tia Carmen',
    relation: 'Família',
    message: 'Que Deus abençoe grandemente essa união! Vocês são lindos juntos e merecem toda a felicidade do mundo.',
    date: '22/07/2026'
  },
  {
    name: 'Gabriel Santos',
    relation: 'Amigo dos Noivos',
    message: 'Ansioso demais por essa festa inesquecível! Contando os dias pra brindar com vocês em 24/10/2027!',
    date: '23/07/2026'
  }
];

function initGuestbook() {
  const form = document.getElementById('guestbook-form');
  const grid = document.getElementById('recados-grid');

  if (!grid) return;

  function loadMessages() {
    const saved = localStorage.getItem('wedding_guestbook_messages');
    let messages = saved ? JSON.parse(saved) : initialMessages;

    grid.innerHTML = '';
    messages.forEach(item => {
      const card = document.createElement('div');
      card.className = 'recado-card';
      card.innerHTML = `
        <div class="recado-card-header">
          <span class="recado-author">${escapeHtml(item.name)}</span>
          ${item.relation ? `<span class="recado-relation">${escapeHtml(item.relation)}</span>` : ''}
        </div>
        <div class="recado-body">"${escapeHtml(item.message)}"</div>
        <div class="recado-footer">
          <span>${item.date}</span>
          <i class="fa-solid fa-heart recado-heart"></i>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  loadMessages();

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('gb-name').value;
      const relation = document.getElementById('gb-relation').value;
      const message = document.getElementById('gb-message').value;

      const newMsg = {
        name,
        relation,
        message,
        date: new Date().toLocaleDateString('pt-BR')
      };

      const saved = localStorage.getItem('wedding_guestbook_messages');
      let messages = saved ? JSON.parse(saved) : [...initialMessages];
      messages.unshift(newMsg);

      localStorage.setItem('wedding_guestbook_messages', JSON.stringify(messages));
      loadMessages();
      form.reset();
      showToast('Mensagem publicada com carinho! 💌');
    });
  }
}

function escapeHtml(text) {
  if (!text) return '';
  return text.replace(/[&<>"']/g, function(m) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
  });
}

/* --------------------------------------------------------------------------
   10. REPRODUTOR DE MÚSICA NUPCIAL (MÚSICA DE FUNDO)
   -------------------------------------------------------------------------- */
function initAudioPlayer() {
  const btn = document.getElementById('audio-toggle-btn');
  const tooltip = document.getElementById('audio-tooltip');

  if (!btn) return;

  let isPlaying = false;
  let audioEl = null;

  // Música adicionada na raiz da pasta ('music.mp3') como prioridade máxima
  const audioTracks = [
    'music.mp3',
    'musica.mp3',
    'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=wedding-piano-112933.mp3',
    'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a734e7.mp3?filename=romantic-wedding-piano-10170.mp3'
  ];

  function loadAndPlayTrack(index) {
    if (index >= audioTracks.length) {
      index = 0;
    }

    if (audioEl) {
      audioEl.pause();
    }

    audioEl = new Audio(audioTracks[index]);
    audioEl.loop = true;
    audioEl.volume = 0.35; // Volume ambiente suave e relaxante

    const playPromise = audioEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          showToast('Tocando Música de Fundo 🎵✨');
        })
        .catch((err) => {
          console.warn('Tentando próxima fonte de áudio...', err);
          if (index + 1 < audioTracks.length) {
            loadAndPlayTrack(index + 1);
          }
        });
    }
  }

  function startMusic() {
    isPlaying = true;
    btn.classList.add('playing');
    btn.innerHTML = '<i class="fa-solid fa-volume-high"></i><span class="audio-pulse"></span>';
    tooltip.textContent = 'Música (Tocando) 🎵';

    loadAndPlayTrack(0);
  }

  function stopMusic() {
    isPlaying = false;
    btn.classList.remove('playing');
    btn.innerHTML = '<i class="fa-solid fa-music"></i><span class="audio-pulse"></span>';
    tooltip.textContent = 'Música de Fundo 🎵';

    if (audioEl) {
      audioEl.pause();
    }
    showToast('Música pausada.');
  }

  btn.addEventListener('click', () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });
}

/* --------------------------------------------------------------------------
   UTILITÁRIO: TOAST NOTIFICATIONS
   -------------------------------------------------------------------------- */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-sparkles"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}
