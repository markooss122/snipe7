// ===== Msnipe clone interactions =====
(function () {
  'use strict';

  /* ---------- Navbar background on scroll ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById('burger');
  const links = document.querySelector('.nav__links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        links.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.tool-card, .step, .xcard, .referral__inner, .finalcta__inner, .hero__copy, .hero__art'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('in'));
  }

  /* ================= CONNECT WALLET MODAL ================= */
  // [displayName, iconKey] — icon art & colour come from window.WALLET_ICONS (wallet-icons.js)
  const ICONS = window.WALLET_ICONS || {};
  const WALLETS = [
    ['Phantom', 'phantom'],
    ['MetaMask', 'metamask'],
    ['Eden Wallet', 'eden'],
    ['Coinbase', 'coinbase'],
    ['1inch', 'oneinch'],
    ['Abwallet', 'abwallet'],
    ['Binance', 'binance'],
    ['Bybit', 'bybit'],
    ['Backpack', 'backpack'],
    ['Cold Wallet', 'coldwallet'],
    ['Bitget Wallet', 'bitget'],
    ['Hot', 'hot'],
    ['Buritto', 'buritto'],
    ['Cake Wallet', 'cake'],
    ['Cogni', 'cogni'],
    ['Jupiter', 'jupiter'],
    ['Gaya Wallet', 'gaya'],
    ['Math Wallet', 'mathwallet'],
    ['Ledger live', 'ledger'],
    ['Exodus', 'exodus'],
    ['Kraken', 'kraken'],
    ['IBVM', 'ibvm'],
    ['Ctrlwallet', 'ctrlwallet'],
    ['KEYRINGPRO', 'keyringpro'],
    ['Alicebob', 'alicebob'],
    ['NuFi', 'nufi'],
    ['Oisy', 'oisy'],
    ['Pure wallet', 'purewallet'],
    ['Rezor', 'rezor'],
    ['Safepal', 'safepal'],
    ['Solflare', 'solflare'],
    ['Tangem Wallet', 'tangem'],
    ['Token Pocket', 'tokenpocket'],
    ['Unity Wallet', 'unity'],
    ['Zelcore', 'zelcore'],
  ];

  const overlay = document.getElementById('walletModal');
  const grid = document.getElementById('wmGrid');
  const closeBtn = document.getElementById('wmClose');
  let lastFocused = null;

  function buildGrid() {
    const frag = document.createDocumentFragment();
    WALLETS.forEach(([name, key]) => {
      const meta = ICONS[key] || { bg: '#16171b', svg: '' };
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'wm-item';
      item.setAttribute('aria-label', 'Connect ' + name);

      const ico = document.createElement('div');
      ico.className = 'wm-ico';
      ico.style.background = meta.bg;
      // svg markup is our own trusted static content
      ico.innerHTML = meta.svg;

      const label = document.createElement('div');
      label.className = 'wm-name';
      label.textContent = name;

      item.appendChild(ico);
      item.appendChild(label);
      item.addEventListener('click', () => selectWallet(name, item));
      frag.appendChild(item);
    });
    grid.appendChild(frag);
  }

  function selectWallet(name, item) {
    const label = item.querySelector('.wm-name');
    const original = label.textContent;
    label.textContent = 'Connecting…';
    item.style.borderColor = 'var(--purple)';
    setTimeout(() => {
      label.textContent = 'Connected ✓';
      setTimeout(() => {
        closeModal();
        label.textContent = original;
        item.style.borderColor = '';
      }, 1100);
    }, 900);
  }

  function openModal() {
    if (!overlay) return;
    lastFocused = document.activeElement;
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  if (overlay && grid) {
    buildGrid();
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !overlay.hidden) closeModal();
    });

    // Allow deep-link / preview: #connect opens the modal on load
    if (location.hash === '#connect') openModal();

    // Every "Connect & Snipe" button opens the modal
    document.querySelectorAll('a.btn').forEach((btn) => {
      const t = btn.textContent.trim().toLowerCase();
      if (t.includes('connect') || t.includes('snipe') || t.includes('refer')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          openModal();
        });
      }
    });
  }
})();
