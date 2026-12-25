import 'mdui/mdui.css';
import 'mdui/components/top-app-bar.js';
import 'mdui/components/top-app-bar-title.js';
import 'mdui/components/navigation-drawer.js';
import 'mdui/components/navigation-rail.js';
import 'mdui/components/navigation-rail-item.js';
import 'mdui/components/list.js';
import 'mdui/components/list-item.js';
import 'mdui/components/card.js';
import 'mdui/components/button.js';
import 'mdui/components/button-icon.js';
import 'mdui/components/icon.js';
import 'mdui/components/chip.js';
import 'mdui/components/dialog.js';
import 'mdui/components/dropdown.js';
import 'mdui/components/menu.js';
import 'mdui/components/menu-item.js';
import 'mdui/components/select.js';
import 'mdui/components/text-field.js';
import 'mdui/components/divider.js';
import 'mdui/components/segmented-button-group.js';
import 'mdui/components/segmented-button.js';
import 'mdui/components/tooltip.js';
import { setTheme } from 'mdui/functions/setTheme.js';
import { setColorScheme } from 'mdui/functions/setColorScheme.js';
import { snackbar } from 'mdui/functions/snackbar.js';

const THEME_KEY = 'hm-md3-theme';
const SEED_KEY = 'hm-md3-seed';
const SEED_STYLE_KEY = 'hm-md3-seed-style';
const NAV_KEY = 'hm-md3-nav-state';
const DEFAULT_SEED = '#6750A4';
let lastTypedTitle = '';
let headerTypeTimer: number | null = null;

function getSavedTheme(): 'auto' | 'light' | 'dark' {
  try {
    const v = localStorage.getItem(THEME_KEY);
    if (v === 'light' || v === 'dark' || v === 'auto') return v;
  } catch { /* ignore */ }
  return 'auto';
}

function getSavedSeed(): string {
  try {
    const v = localStorage.getItem(SEED_KEY);
    if (v && /^#[0-9a-fA-F]{6}$/.test(v)) return v;
  } catch { /* ignore */ }
  return DEFAULT_SEED;
}

function getSavedNavState(): 'expanded' | 'rail' {
  try {
    const v = localStorage.getItem(NAV_KEY);
    if (v === 'expanded' || v === 'rail') return v;
  } catch { /* ignore */ }
  return 'expanded';
}

function applyNavState(state: 'expanded' | 'rail') {
  document.documentElement.dataset.navState = state;
  try {
    localStorage.setItem(NAV_KEY, state);
  } catch { /* ignore */ }
}

function applyThemeMode(mode: 'auto' | 'light' | 'dark') {
  setTheme(mode);
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch { /* ignore */ }
  const group = document.getElementById('themeModeGroup') as (HTMLElement & { value?: string }) | null;
  if (group) group.value = mode;
}

function applySeedColor(hex: string) {
  setColorScheme(hex);
  try {
    localStorage.setItem(SEED_KEY, hex);
    const st = document.documentElement.getAttribute('style') || '';
    if (st) localStorage.setItem(SEED_STYLE_KEY, st);
  } catch { /* ignore */ }
  document.querySelectorAll<HTMLButtonElement>('[data-seed-swatch]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.seedSwatch?.toLowerCase() === hex.toLowerCase() ? 'true' : 'false');
  });
  const picker = document.getElementById('customSeedInput') as HTMLInputElement | null;
  if (picker) picker.value = hex;
}

export function showSnackbar(message: string) {
  snackbar({ message, autoCloseDelay: 2400 });
}

declare global {
  interface Window {
    hmCopyText?: (text: string, message?: string) => void;
    hmSnackbar?: (message: string) => void;
  }
}

window.hmSnackbar = showSnackbar;
window.hmCopyText = async (text: string, message = 'Copied!') => {
  try {
    await navigator.clipboard.writeText(text);
    showSnackbar(message);
  } catch {
    showSnackbar(text);
  }
};

function runHeaderTypewriter() {
  if (headerTypeTimer !== null) {
    window.clearTimeout(headerTypeTimer);
    headerTypeTimer = null;
  }
  const el = document.getElementById('terminalHeader');
  if (!el) return;
  const fullText = el.dataset.typeText || '';
  if (!fullText) return;

  // Keep title steady across same-language navigations; re-type on first load or language change
  if (lastTypedTitle === fullText || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = fullText;
    lastTypedTitle = fullText;
    return;
  }

  lastTypedTitle = fullText;
  el.textContent = '';
  let idx = 0;
  const step = () => {
    if (!document.body.contains(el)) return;
    if (idx < fullText.length) {
      el.textContent = fullText.slice(0, idx + 1);
      idx++;
      headerTypeTimer = window.setTimeout(step, 85);
    } else {
      headerTypeTimer = null;
    }
  };
  step();
}

function initShell() {
  const mode = getSavedTheme();
  const seed = getSavedSeed();
  applyNavState(getSavedNavState());
  applyThemeMode(mode);

  if (seed.toLowerCase() !== DEFAULT_SEED.toLowerCase()) {
    applySeedColor(seed);
  } else {
    document.querySelectorAll<HTMLButtonElement>('[data-seed-swatch]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.seedSwatch?.toLowerCase() === seed.toLowerCase() ? 'true' : 'false');
    });
  }

  runHeaderTypewriter();

  // Desktop: toggle compact expanded drawer (240px) <-> MD3 Navigation Rail (80px)
  // Mobile (<840px): toggle modal Navigation Drawer
  const mobileDrawer = document.getElementById('mobileDrawer') as (HTMLElement & { open: boolean }) | null;
  const desktopMq = window.matchMedia('(min-width: 840px)');

  const toggleNavigation = () => {
    if (desktopMq.matches) {
      const cur = document.documentElement.dataset.navState === 'rail' ? 'rail' : 'expanded';
      applyNavState(cur === 'expanded' ? 'rail' : 'expanded');
    } else if (mobileDrawer) {
      mobileDrawer.open = !mobileDrawer.open;
    }
  };

  const menuBtn = document.getElementById('menuToggleBtn');
  if (menuBtn) {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartAt = 0;
    let lastTouchToggleAt = 0;

    menuBtn.addEventListener(
      'touchstart',
      (ev) => {
        const t = ev.touches[0];
        if (!t) return;
        touchStartX = t.clientX;
        touchStartY = t.clientY;
        touchStartAt = performance.now();
      },
      { passive: true }
    );

    menuBtn.addEventListener(
      'touchend',
      (ev) => {
        const t = ev.changedTouches[0];
        if (!t || !touchStartAt) return;
        const dx = Math.abs(t.clientX - touchStartX);
        const dy = Math.abs(t.clientY - touchStartY);
        const dt = performance.now() - touchStartAt;
        touchStartAt = 0;
        if (dx < 12 && dy < 12 && dt < 350) {
          if (ev.cancelable) ev.preventDefault();
          lastTouchToggleAt = performance.now();
          toggleNavigation();
        }
      },
      { passive: false }
    );

    menuBtn.addEventListener('click', () => {
      if (performance.now() - lastTouchToggleAt < 450) return;
      toggleNavigation();
    });

    // Guard against any synthetic ghost-click landing on the drawer overlay right after opening
    mobileDrawer?.addEventListener('close', (ev) => {
      if (performance.now() - lastTouchToggleAt < 350) {
        ev.preventDefault();
      }
    });
  }

  // Quick light/dark toggle buttons
  const quickToggle = () => {
    const cur = getSavedTheme();
    const isDark =
      cur === 'dark' || (cur === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    applyThemeMode(isDark ? 'light' : 'dark');
  };
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', quickToggle);
  });

  // Language selection MD3 dialog
  const langDialog = document.getElementById('langDialog') as (HTMLElement & { open: boolean }) | null;
  document.querySelectorAll('[data-open-lang-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (mobileDrawer && mobileDrawer.open) mobileDrawer.open = false;
      if (langDialog) langDialog.open = true;
    });
  });
  document.getElementById('closeLangDialogBtn')?.addEventListener('click', () => {
    if (langDialog) langDialog.open = false;
  });

  // Theme / Material You dialog
  const dialog = document.getElementById('themeDialog') as (HTMLElement & { open: boolean }) | null;
  document.querySelectorAll('[data-open-theme-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (mobileDrawer && mobileDrawer.open) mobileDrawer.open = false;
      if (dialog) dialog.open = true;
    });
  });
  document.getElementById('closeThemeDialogBtn')?.addEventListener('click', () => {
    if (dialog) dialog.open = false;
  });

  const modeGroup = document.getElementById('themeModeGroup') as (HTMLElement & { value?: string }) | null;
  modeGroup?.addEventListener('change', () => {
    const v = modeGroup.value;
    if (v === 'auto' || v === 'light' || v === 'dark') {
      applyThemeMode(v);
    }
  });

  document.querySelectorAll<HTMLButtonElement>('[data-seed-swatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.seedSwatch) applySeedColor(btn.dataset.seedSwatch);
    });
  });

  const customInput = document.getElementById('customSeedInput') as HTMLInputElement | null;
  customInput?.addEventListener('input', () => {
    if (customInput.value) applySeedColor(customInput.value);
  });

  // Copy buttons
  document.querySelectorAll<HTMLElement>('[data-copy-text]').forEach((el) => {
    el.addEventListener('click', () => {
      const text = el.dataset.copyText || '';
      const msg = el.dataset.copyMsg || 'Copied!';
      window.hmCopyText?.(text, msg);
    });
  });

  // Coming soon snackbar buttons
  document.querySelectorAll<HTMLElement>('[data-coming-soon]').forEach((el) => {
    el.addEventListener('click', () => {
      showSnackbar(el.dataset.comingSoon || 'Coming soon!');
    });
  });
}

document.addEventListener('astro:page-load', initShell);
