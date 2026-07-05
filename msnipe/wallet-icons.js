// Simplified brand-style wallet glyphs (own vector renditions), embedded locally.
// Each entry: slug -> { bg, svg }  where svg is the inner mark drawn on the colored circle.
// These are clean geometric approximations in each brand's colour — not official logo files.
window.WALLET_ICONS = (function () {
  const G = (inner) => inner; // helper for readability

  return {
    phantom: {
      bg: 'linear-gradient(135deg,#a996ff,#5b4bd6)',
      svg: G('<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M8 22a12 12 0 0 1 24 0v9l-3-2.2L26 31l-3-2.2L20 31l-3-2.2L14 31l-3-2.2L8 31z"/><circle cx="16" cy="20" r="2.1" fill="#5b4bd6"/><circle cx="24" cy="20" r="2.1" fill="#5b4bd6"/></svg>')
    },
    metamask: {
      bg: '#ffffff',
      svg: G('<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><path fill="#e2761b" d="M20 22 8 12l3-5 9 6z"/><path fill="#e4761b" d="M20 22l12-10-3-5-9 6z"/><path fill="#d7c1b3" d="M13 26l-2 4 6 2 1-4z"/><path fill="#d7c1b3" d="M27 26l2 4-6 2-1-4z"/><path fill="#233447" d="M18 24h4l-.5 4h-3z"/><path fill="#cd6116" d="M13 26l1-4 4 2-1 4zM27 26l-1-4-4 2 1 4z"/></svg>')
    },
    eden: {
      bg: 'linear-gradient(135deg,#3a2f6b,#191436)',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><text x="20" y="26" text-anchor="middle" font-family="Arial" font-weight="800" font-size="15" fill="#c9b8ff">ME</text></svg>')
    },
    coinbase: {
      bg: '#1652f0',
      svg: G('<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><circle cx="20" cy="20" r="12" fill="#fff"/><rect x="16" y="16" width="8" height="8" rx="1.5" fill="#1652f0"/></svg>')
    },
    oneinch: {
      bg: 'linear-gradient(135deg,#1b314f,#0b1b2b)',
      svg: G('<svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true"><text x="20" y="26" text-anchor="middle" font-family="Arial" font-weight="800" font-size="15" fill="#fff">1"</text></svg>')
    },
    abwallet: {
      bg: 'linear-gradient(135deg,#2aa8ff,#0a2540)',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><text x="20" y="26" text-anchor="middle" font-family="Arial" font-weight="800" font-size="14" fill="#fff">AB</text></svg>')
    },
    binance: {
      bg: '#0b0e11',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><g fill="#f3ba2f"><rect x="18" y="10" width="4" height="4" transform="rotate(45 20 12)"/><rect x="18" y="26" width="4" height="4" transform="rotate(45 20 28)"/><rect x="10" y="18" width="4" height="4" transform="rotate(45 12 20)"/><rect x="26" y="18" width="4" height="4" transform="rotate(45 28 20)"/><rect x="18" y="18" width="4" height="4" transform="rotate(45 20 20)"/></g></svg>')
    },
    bybit: {
      bg: '#16171b',
      svg: G('<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><text x="20" y="26" text-anchor="middle" font-family="Arial" font-weight="800" font-size="15" fill="#f7a600">B</text></svg>')
    },
    backpack: {
      bg: '#0a0a0c',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><path fill="#e33e5a" d="M14 16a6 6 0 0 1 12 0v10a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z"/><rect x="17" y="19" width="6" height="4" rx="1" fill="#fff"/></svg>')
    },
    coldwallet: {
      bg: '#ffffff',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><g stroke="#1e6fff" stroke-width="2" stroke-linecap="round"><path d="M20 11v18M11 20h18M13.5 13.5l13 13M26.5 13.5l-13 13"/></g></svg>')
    },
    bitget: {
      bg: '#0a0a0c',
      svg: G('<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><path fill="#00e0c6" d="M13 12l8 8-4 4 3 3 8-8-8-8z"/></svg>')
    },
    hot: {
      bg: 'radial-gradient(circle at 50% 60%,#ff7a1a,#b23c00)',
      svg: G('<svg viewBox="0 0 40 40" width="24" height="24" aria-hidden="true"><path fill="#ffd15c" d="M20 10c4 4 6 7 6 11a6 6 0 1 1-12 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-6 2-10z"/></svg>')
    },
    buritto: {
      bg: 'conic-gradient(#ff3b30,#ffcc00,#34c759,#5856d6,#ff2d55,#ff3b30)',
      svg: G('<svg viewBox="0 0 40 40" width="18" height="18" aria-hidden="true"><circle cx="20" cy="20" r="7" fill="#0a0a0c"/></svg>')
    },
    cake: {
      bg: '#ffffff',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><path fill="#f4a03f" d="M12 22h16v6H12z"/><path fill="#f6c56b" d="M12 20a8 4 0 0 1 16 0v2H12z"/><rect x="19" y="10" width="2" height="5" fill="#e2574c"/></svg>')
    },
    cogni: {
      bg: '#16171b',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><circle cx="20" cy="20" r="8" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="20" cy="20" r="2.5" fill="#fff"/></svg>')
    },
    jupiter: {
      bg: '#122a2d',
      svg: G('<svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true"><circle cx="20" cy="20" r="9" fill="none" stroke="#7de3c3" stroke-width="2.5"/><path d="M14 14c6 2 6 10 12 12" fill="none" stroke="#7de3c3" stroke-width="2.5"/></svg>')
    },
    gaya: {
      bg: '#1a1a22',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><path fill="#8a7bff" d="M20 11l8 4.5v9L20 29l-8-4.5v-9z"/></svg>')
    },
    mathwallet: {
      bg: '#16171b',
      svg: G('<svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true"><text x="20" y="27" text-anchor="middle" font-family="Arial" font-weight="800" font-size="16" fill="#2f6bff">M</text></svg>')
    },
    ledger: {
      bg: '#0a0a0c',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2.4"><path d="M13 14h6M13 14v5"/><path d="M27 26h-6M27 26v-5"/><path d="M27 14h-4a3 3 0 0 0-3 3v3M13 26h4a3 3 0 0 0 3-3"/></g></svg>')
    },
    exodus: {
      bg: 'linear-gradient(135deg,#3b45ff,#7b2fff)',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><path fill="#fff" d="M20 10l9 5v10l-9 5-9-5v-3l6 3 3-1.7V17.7L20 16l-3 1.7V22l-6-3v-4z"/></svg>')
    },
    kraken: {
      bg: 'linear-gradient(135deg,#a97cf0,#6f32c9)',
      svg: G('<svg viewBox="0 0 40 40" width="24" height="24" aria-hidden="true"><path fill="#fff" d="M20 10a9 9 0 0 1 9 9v9h-3v-9a6 6 0 0 0-12 0v9h-3v-9a9 9 0 0 1 9-9z"/></svg>')
    },
    ibvm: {
      bg: '#0a0a0c',
      svg: G('<svg viewBox="0 0 40 40" width="24" height="24" aria-hidden="true"><path fill="#e8c24a" d="M22 10l-8 12h5l-2 8 9-13h-5z"/></svg>')
    },
    ctrlwallet: {
      bg: '#0a0a0c',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><g stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M14 14l12 12M26 14L14 26"/></g></svg>')
    },
    keyringpro: {
      bg: 'linear-gradient(135deg,#ff8a3d,#ff3d81)',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><circle cx="17" cy="20" r="5" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M22 20h6M25 20v4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>')
    },
    alicebob: {
      bg: '#0a0a0c',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><circle cx="15" cy="20" r="4" fill="#ff5a5f"/><circle cx="25" cy="20" r="4" fill="#4b8bff"/></svg>')
    },
    nufi: {
      bg: '#0aa859',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><circle cx="20" cy="20" r="8" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M20 12v16" stroke="#fff" stroke-width="2.6"/></svg>')
    },
    oisy: {
      bg: '#1e6fff',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><circle cx="20" cy="20" r="8" fill="none" stroke="#fff" stroke-width="2.6"/></svg>')
    },
    purewallet: {
      bg: '#1e6fff',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><path fill="#fff" d="M13 27l7-16 7 16h-4l-3-7-3 7z"/></svg>')
    },
    rezor: {
      bg: '#0aa859',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><path fill="#fff" d="M20 11l7 4v10l-7 4-7-4V15z"/><rect x="17" y="17" width="6" height="6" fill="#0aa859"/></svg>')
    },
    safepal: {
      bg: 'linear-gradient(135deg,#4a6bff,#8a3dff)',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><rect x="13" y="13" width="14" height="14" rx="3" fill="#fff"/><rect x="17" y="17" width="6" height="6" rx="1.5" fill="#6a4bff"/></svg>')
    },
    solflare: {
      bg: '#0a0a0c',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><g fill="#ffb020"><circle cx="20" cy="20" r="4"/><g stroke="#ffb020" stroke-width="2" stroke-linecap="round"><path d="M20 10v3M20 27v3M10 20h3M27 20h3M13 13l2 2M25 25l2 2M27 13l-2 2M13 27l2-2"/></g></g></svg>')
    },
    tangem: {
      bg: '#16171b',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><g fill="#fff"><rect x="12" y="14" width="16" height="3" rx="1.5"/><rect x="12" y="23" width="16" height="3" rx="1.5"/><rect x="12" y="18.5" width="10" height="3" rx="1.5"/></g></svg>')
    },
    tokenpocket: {
      bg: '#2980ff',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><text x="20" y="27" text-anchor="middle" font-family="Arial" font-weight="800" font-size="15" fill="#fff">TP</text></svg>')
    },
    unity: {
      bg: '#0aa859',
      svg: G('<svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true"><path d="M15 12v9a5 5 0 0 0 10 0v-9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>')
    },
    zelcore: {
      bg: '#1e6fff',
      svg: G('<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><path fill="#fff" d="M14 14h12l-8 8h8l-8 6v-6h-6l8-8h-6z"/></svg>')
    }
  };
})();
