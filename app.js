const STORAGE_KEY = 'app_v1_data';

const defaultState = {
  schemaVersion: 1,
  updatedAt: new Date().toISOString(),
  items: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { ...defaultState };
  } catch (error) {
    console.error('Failed to parse localStorage:', error);
    return { ...defaultState };
  }
}

function saveState(state) {
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.error('SW registration failed:', err);
      });
    });
  }
}

function init() {
  const state = loadState();
  saveState(state);
  registerServiceWorker();
}

init();
