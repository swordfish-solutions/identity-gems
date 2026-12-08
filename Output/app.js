/**
 * IDENTITY GEMS - MOBILE APP LOGIC
 * Dedicated to Evangelical & Charismatic Identity Prayer Ministry
 * Works 100% Offline with zero external dependencies.
 */

(function () {
  'use strict';

  // ==========================================================================
  // 1. APPLICATION STATE
  // ==========================================================================
  const state = {
    gems: [],                   // All 73 gemstone objects
    favorites: new Set(),       // Set of gemstone IDs marked as favorites
    currentView: 'home',        // 'home' | 'favourites' | 'howTo' | 'detail'
    previousView: 'home',       // For context-aware Back navigation
    selectedGemId: null,        // Currently viewed gemstone ID in detail
    searchQuery: '',            // Active search filter
    fontSizeIndex: 0,           // 0: Normal, 1: Large, 2: Extra Large
    fontSizeScales: [
      { size: '1.15rem', label: 'Aa' },
      { size: '1.32rem', label: 'Aa+' },
      { size: '1.5rem', label: 'Aa++' }
    ]
  };

  // LocalStorage Keys
  const STORAGE_KEY_FAVS = 'identity_gems_favorites_v1';
  const STORAGE_KEY_FONT = 'identity_gems_font_size_v1';

  // DOM Elements Cache
  const el = {
    // Views
    viewHome: document.getElementById('viewHome'),
    viewFavourites: document.getElementById('viewFavourites'),
    viewHowToUse: document.getElementById('viewHowToUse'),
    viewDetail: document.getElementById('viewDetail'),
    
    // Header & Global Nav
    brandButton: document.getElementById('brandButton'),
    btnHowToUse: document.getElementById('btnHowToUse'),
    btnFavourites: document.getElementById('btnFavourites'),
    favCountBadge: document.getElementById('favCountBadge'),

    // Home / Search
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    resultsCountText: document.getElementById('resultsCountText'),
    gemstonesGrid: document.getElementById('gemstonesGrid'),
    noResultsState: document.getElementById('noResultsState'),
    btnResetSearch: document.getElementById('btnResetSearch'),

    // Favourites Screen
    favouritesGrid: document.getElementById('favouritesGrid'),
    noFavouritesState: document.getElementById('noFavouritesState'),
    btnBackFromFav: document.getElementById('btnBackFromFav'),
    favSubpageCount: document.getElementById('favSubpageCount'),
    btnBrowseAllFromFav: document.getElementById('btnBrowseAllFromFav'),

    // How to Use Screen
    btnBackFromHowTo: document.getElementById('btnBackFromHowTo'),
    btnStartUsingApp: document.getElementById('btnStartUsingApp'),

    // Detail Screen
    btnBackFromDetail: document.getElementById('btnBackFromDetail'),
    detailBackLabel: document.getElementById('detailBackLabel'),
    btnFavDetail: document.getElementById('btnFavDetail'),
    btnShareDetail: document.getElementById('btnShareDetail'),
    btnToggleFontSize: document.getElementById('btnToggleFontSize'),
    detailGemImage: document.getElementById('detailGemImage'),
    detailStoneBadge: document.getElementById('detailStoneBadge'),
    detailDeclaration: document.getElementById('detailDeclaration'),
    detailVerseCount: document.getElementById('detailVerseCount'),
    versesContainer: document.getElementById('versesContainer'),
    btnPrevGem: document.getElementById('btnPrevGem'),
    btnNextGem: document.getElementById('btnNextGem'),
    prevGemName: document.getElementById('prevGemName'),
    nextGemName: document.getElementById('nextGemName'),

    // Toast
    toast: document.getElementById('toast')
  };

  // ==========================================================================
  // 2. INITIALIZATION
  // ==========================================================================
  function init() {
    loadSavedPreferences();
    loadGemsData();
    setupEventListeners();
    setupRouting();
    registerServiceWorker();
  }

  // Load favorites & font preferences from localStorage
  function loadSavedPreferences() {
    try {
      const savedFavs = localStorage.getItem(STORAGE_KEY_FAVS);
      if (savedFavs) {
        const parsed = JSON.parse(savedFavs);
        if (Array.isArray(parsed)) {
          state.favorites = new Set(parsed);
        }
      }
    } catch (e) {
      console.warn('Could not read favorites from localStorage:', e);
    }

    try {
      const savedFont = localStorage.getItem(STORAGE_KEY_FONT);
      if (savedFont !== null) {
        state.fontSizeIndex = parseInt(savedFont, 10) || 0;
        applyFontSize();
      }
    } catch (e) {
      console.warn('Could not read font size preference:', e);
    }

    updateFavoritesBadge();
  }

  // Load dataset (from preloaded window.GEMS_DATA or fallback fetch)
  function loadGemsData() {
    if (typeof GEMS_DATA !== 'undefined' && Array.isArray(GEMS_DATA) && GEMS_DATA.length > 0) {
      state.gems = GEMS_DATA;
      renderHomeGrid();
      return;
    }

    // Fallback: fetch JSON if script tag did not execute (e.g., local server testing)
    fetch('gems_data.json')
      .then(res => res.json())
      .then(data => {
        state.gems = data;
        renderHomeGrid();
      })
      .catch(err => {
        console.error('Failed to load gemstones dataset:', err);
        showToast('Error loading gemstone data. Please reload.');
      });
  }

  // Save favorites to localStorage
  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_KEY_FAVS, JSON.stringify(Array.from(state.favorites)));
    } catch (e) {
      console.warn('Could not save favorites to localStorage:', e);
    }
    updateFavoritesBadge();
  }

  // Update badge count in header
  function updateFavoritesBadge() {
    const count = state.favorites.size;
    el.favCountBadge.textContent = count;
    el.favSubpageCount.textContent = count === 1 ? '1 gem marked' : `${count} gems marked`;
  }

  // ==========================================================================
  // 3. NAVIGATION & VIEW SWITCHING
  // ==========================================================================
  function navigateTo(viewName, gemId = null, pushHistory = true) {
    if (state.currentView !== viewName) {
      state.previousView = state.currentView;
    }
    state.currentView = viewName;

    // Hide all views
    el.viewHome.classList.add('hidden');
    el.viewFavourites.classList.add('hidden');
    el.viewHowToUse.classList.add('hidden');
    el.viewDetail.classList.add('hidden');

    // Scroll back to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Show selected view
    switch (viewName) {
      case 'home':
        el.viewHome.classList.remove('hidden');
        renderHomeGrid();
        if (pushHistory) history.pushState({ view: 'home' }, '', '#home');
        break;

      case 'favourites':
        el.viewFavourites.classList.remove('hidden');
        renderFavouritesGrid();
        if (pushHistory) history.pushState({ view: 'favourites' }, '', '#favourites');
        break;

      case 'howTo':
        el.viewHowToUse.classList.remove('hidden');
        if (pushHistory) history.pushState({ view: 'howTo' }, '', '#how-to-use');
        break;

      case 'detail':
        if (gemId) {
          state.selectedGemId = gemId;
        }
        el.viewDetail.classList.remove('hidden');
        renderDetailView(state.selectedGemId);
        if (pushHistory) history.pushState({ view: 'detail', id: state.selectedGemId }, '', `#gem-${state.selectedGemId}`);
        break;
    }
  }

  // Setup Browser History / Back Button Support
  function setupRouting() {
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.view) {
        navigateTo(e.state.view, e.state.id || null, false);
      } else {
        // Parse hash on direct page load
        parseUrlHash();
      }
    });

    parseUrlHash();
  }

  function parseUrlHash() {
    const hash = window.location.hash;
    if (hash.startsWith('#gem-')) {
      const id = parseInt(hash.replace('#gem-', ''), 10);
      if (id && id >= 1 && id <= 73) {
        navigateTo('detail', id, false);
        return;
      }
    } else if (hash === '#favourites') {
      navigateTo('favourites', null, false);
      return;
    } else if (hash === '#how-to-use') {
      navigateTo('howTo', null, false);
      return;
    }
    navigateTo('home', null, false);
  }

  // ==========================================================================
  // 4. RENDERING: HOME SCREEN (3-ACROSS GRID)
  // ==========================================================================
  function renderHomeGrid() {
    if (!state.gems.length) return;

    const query = state.searchQuery.trim().toLowerCase();
    let filtered = state.gems;

    if (query) {
      filtered = state.gems.filter(gem => {
        const stmt = (gem.statement || '').toLowerCase();
        const decl = (gem.declaration || '').toLowerCase();
        const stone = (gem.stone || '').toLowerCase();
        
        // Match statement words or gemstone name
        if (stmt.includes(query) || decl.includes(query) || stone.includes(query)) {
          return true;
        }

        // Deep search into verses if query length >= 3
        if (query.length >= 3 && gem.verses) {
          return gem.verses.some(v => 
            (v.reference && v.reference.toLowerCase().includes(query)) ||
            (v.text && v.text.toLowerCase().includes(query))
          );
        }

        return false;
      });
    }

    // Update count text
    if (query) {
      el.resultsCountText.textContent = `${filtered.length} found for "${state.searchQuery}"`;
      el.searchClearBtn.classList.add('active');
    } else {
      el.resultsCountText.textContent = `${filtered.length} Identity Statements`;
      el.searchClearBtn.classList.remove('active');
    }

    // Empty state handling
    if (filtered.length === 0) {
      el.gemstonesGrid.innerHTML = '';
      el.noResultsState.classList.remove('hidden');
      return;
    }
    el.noResultsState.classList.add('hidden');

    // Build grid DOM
    el.gemstonesGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();

    filtered.forEach(gem => {
      const card = createGemstoneCard(gem);
      fragment.appendChild(card);
    });

    el.gemstonesGrid.appendChild(fragment);
  }

  // ==========================================================================
  // 5. RENDERING: FAVOURITES SCREEN
  // ==========================================================================
  function renderFavouritesGrid() {
    const favGems = state.gems.filter(gem => state.favorites.has(gem.id));

    if (favGems.length === 0) {
      el.favouritesGrid.innerHTML = '';
      el.noFavouritesState.classList.remove('hidden');
      return;
    }

    el.noFavouritesState.classList.add('hidden');
    el.favouritesGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();

    favGems.forEach(gem => {
      const card = createGemstoneCard(gem, true);
      fragment.appendChild(card);
    });

    el.favouritesGrid.appendChild(fragment);
  }

  // ==========================================================================
  // 6. CARD COMPONENT FACTORY WITH LONG-PRESS & HEART TOGGLE
  // ==========================================================================
  function createGemstoneCard(gem, isFromFavView = false) {
    const card = document.createElement('div');
    card.className = 'gem-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${gem.statement}, paired with ${gem.stone}. Click to view scriptures.`);
    card.dataset.id = gem.id;

    const isFav = state.favorites.has(gem.id);

    card.innerHTML = `
      <button type="button" class="card-fav-btn ${isFav ? 'is-fav' : ''}" 
        aria-label="${isFav ? 'Remove from favourites' : 'Add to favourites'}" 
        title="${isFav ? 'Remove from favourites' : 'Mark as favourite'}">
        <svg viewBox="0 0 24 24">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>

      <div class="gem-frame">
        <img class="gem-img" src="${gem.imagePath || ('assets/gems/gem-' + gem.id + '.png')}" 
             alt="${gem.stone}" loading="lazy">
      </div>

      <div class="gem-info">
        <span class="gem-stone-name">${escapeHtml(gem.stone)}</span>
        <span class="gem-statement">${escapeHtml(gem.statement)}</span>
        <span class="gem-verse-badge">${gem.verseCount || (gem.verses ? gem.verses.length : 0)} verses</span>
      </div>
    `;

    // Heart Button Click
    const favBtn = card.querySelector('.card-fav-btn');
    favBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(gem.id);
    });

    // Tap / Click Handler to open Detail
    card.addEventListener('click', () => {
      navigateTo('detail', gem.id);
    });

    // Keyboard support (Enter or Space)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigateTo('detail', gem.id);
      }
    });

    // Long-Press Handling for Touch & Mouse
    setupLongPress(card, gem.id);

    return card;
  }

  // Setup Long-Press gesture (450ms hold triggers favourite toggle)
  function setupLongPress(cardElement, gemId) {
    let pressTimer = null;
    let isLongPress = false;
    let startX = 0;
    let startY = 0;

    const startPress = (x, y) => {
      isLongPress = false;
      startX = x;
      startY = y;
      cardElement.classList.add('long-pressing');

      pressTimer = setTimeout(() => {
        isLongPress = true;
        cardElement.classList.remove('long-pressing');
        // Trigger haptic vibration if supported on phone
        if (navigator.vibrate) {
          navigator.vibrate([35]);
        }
        toggleFavorite(gemId);
      }, 450);
    };

    const cancelPress = () => {
      clearTimeout(pressTimer);
      cardElement.classList.remove('long-pressing');
    };

    // Touch events for mobile phones
    cardElement.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      startPress(touch.clientX, touch.clientY);
    }, { passive: true });

    cardElement.addEventListener('touchmove', (e) => {
      if (!pressTimer) return;
      const touch = e.touches[0];
      const deltaX = Math.abs(touch.clientX - startX);
      const deltaY = Math.abs(touch.clientY - startY);
      if (deltaX > 10 || deltaY > 10) {
        cancelPress();
      }
    }, { passive: true });

    cardElement.addEventListener('touchend', (e) => {
      if (isLongPress) {
        e.preventDefault(); // Prevent accidental detail opening
      }
      cancelPress();
    });

    cardElement.addEventListener('touchcancel', cancelPress);

    // Mouse events for desktop/laptop preview
    cardElement.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return; // Left click only
      startPress(e.clientX, e.clientY);
    });

    cardElement.addEventListener('mousemove', (e) => {
      if (!pressTimer) return;
      const deltaX = Math.abs(e.clientX - startX);
      const deltaY = Math.abs(e.clientY - startY);
      if (deltaX > 10 || deltaY > 10) {
        cancelPress();
      }
    });

    cardElement.addEventListener('mouseup', () => {
      cancelPress();
    });

    cardElement.addEventListener('mouseleave', cancelPress);
  }

  // Toggle Favorite
  function toggleFavorite(gemId) {
    const isFav = state.favorites.has(gemId);
    const gem = state.gems.find(g => g.id === gemId);
    const gemName = gem ? gem.stone : 'Gemstone';

    if (isFav) {
      state.favorites.delete(gemId);
      showToast(`Removed ${gemName} from favourites`);
    } else {
      state.favorites.add(gemId);
      showToast(`Added ${gemName} to favourites ❤️`);
    }

    saveFavorites();

    // Re-render cards currently visible to update heart icons
    if (state.currentView === 'home') {
      updateCardHeart(gemId, !isFav);
    } else if (state.currentView === 'favourites') {
      renderFavouritesGrid();
    }

    // If currently in detail view, update detail favorite heart
    if (state.currentView === 'detail' && state.selectedGemId === gemId) {
      updateDetailFavButton(!isFav);
    }
  }

  function updateCardHeart(gemId, isFav) {
    const card = document.querySelector(`.gem-card[data-id="${gemId}"]`);
    if (card) {
      const btn = card.querySelector('.card-fav-btn');
      if (btn) {
        btn.classList.toggle('is-fav', isFav);
        btn.setAttribute('aria-label', isFav ? 'Remove from favourites' : 'Add to favourites');
      }
    }
  }

  function updateDetailFavButton(isFav) {
    el.btnFavDetail.classList.toggle('is-fav', isFav);
    el.btnFavDetail.setAttribute('title', isFav ? 'Remove from favourites' : 'Mark as favourite');
  }

  // ==========================================================================
  // 7. RENDERING: DETAIL VIEW (SCRIPTURE VERSES)
  // ==========================================================================
  function renderDetailView(gemId) {
    const gem = state.gems.find(g => g.id === gemId);
    if (!gem) return;

    // Set back button label based on where user came from
    el.detailBackLabel.textContent = state.previousView === 'favourites' ? 'Favourites' : 'All Gems';

    // Update Hero elements
    el.detailGemImage.src = gem.imagePath || `assets/gems/gem-${gem.id}.png`;
    el.detailGemImage.alt = gem.stone;
    el.detailStoneBadge.textContent = `#${gem.id} • ${gem.stone}`;
    el.detailDeclaration.textContent = gem.declaration || `I am ${gem.statement}`;
    
    const count = gem.verses ? gem.verses.length : 0;
    el.detailVerseCount.textContent = count === 1 ? '1 Scripture Passage' : `${count} Scripture Passages`;

    // Update favorite heart button
    const isFav = state.favorites.has(gem.id);
    updateDetailFavButton(isFav);

    // Populate Verses
    el.versesContainer.innerHTML = '';
    const fragment = document.createDocumentFragment();

    if (gem.verses && gem.verses.length > 0) {
      gem.verses.forEach((v, index) => {
        const verseCard = document.createElement('article');
        verseCard.className = 'verse-card';
        verseCard.innerHTML = `
          <header class="verse-header">
            <span class="verse-ref-badge">${escapeHtml(v.reference)}</span>
            <button type="button" class="btn-copy-verse" title="Copy verse to clipboard" aria-label="Copy verse">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <span>Copy</span>
            </button>
          </header>
          <div class="verse-text-content">${escapeHtml(v.text)}</div>
        `;

        // Copy button event
        const copyBtn = verseCard.querySelector('.btn-copy-verse');
        copyBtn.addEventListener('click', () => {
          const textToCopy = `${v.reference}\n\n"${v.text}"\n\n— Identity Gem: ${gem.statement} (${gem.stone})`;
          copyToClipboard(textToCopy, `Copied ${v.reference} to clipboard`);
        });

        fragment.appendChild(verseCard);
      });
    } else {
      const emptyMsg = document.createElement('div');
      emptyMsg.className = 'empty-state';
      emptyMsg.innerHTML = '<p>No scriptures listed for this statement.</p>';
      fragment.appendChild(emptyMsg);
    }

    el.versesContainer.appendChild(fragment);

    // Adjacent Gem Navigation (Prev / Next)
    setupAdjacentNavigation(gem.id);
  }

  function setupAdjacentNavigation(currentId) {
    const total = state.gems.length;
    const prevId = currentId > 1 ? currentId - 1 : total;
    const nextId = currentId < total ? currentId + 1 : 1;

    const prevGem = state.gems.find(g => g.id === prevId);
    const nextGem = state.gems.find(g => g.id === nextId);

    if (prevGem) {
      el.prevGemName.textContent = prevGem.stone;
      el.btnPrevGem.onclick = () => navigateTo('detail', prevId);
    }
    if (nextGem) {
      el.nextGemName.textContent = nextGem.stone;
      el.btnNextGem.onclick = () => navigateTo('detail', nextId);
    }
  }

  // Toggle Font Size in Detail View
  function cycleFontSize() {
    state.fontSizeIndex = (state.fontSizeIndex + 1) % state.fontSizeScales.length;
    applyFontSize();
    try {
      localStorage.setItem(STORAGE_KEY_FONT, state.fontSizeIndex.toString());
    } catch (e) {}
    showToast(`Scripture text size: ${state.fontSizeScales[state.fontSizeIndex].label}`);
  }

  function applyFontSize() {
    const currentScale = state.fontSizeScales[state.fontSizeIndex];
    document.documentElement.style.setProperty('--verse-size', currentScale.size);
    const labelSpan = el.btnToggleFontSize.querySelector('.font-size-label');
    if (labelSpan) {
      labelSpan.textContent = currentScale.label;
    }
  }

  // Share Identity Statement & Scripture
  function shareCurrentGem() {
    const gem = state.gems.find(g => g.id === state.selectedGemId);
    if (!gem) return;

    const firstVerse = gem.verses && gem.verses.length > 0 ? gem.verses[0] : null;
    let shareText = `💎 Identity Gem #${gem.id}: ${gem.declaration || gem.statement}\nGemstone: ${gem.stone}\n\n`;
    if (firstVerse) {
      shareText += `"${firstVerse.text}"\n— ${firstVerse.reference}\n\n`;
    }
    shareText += `From Identity Gems Prayer Ministry.`;

    if (navigator.share) {
      navigator.share({
        title: `${gem.statement} - ${gem.stone}`,
        text: shareText
      }).catch(() => {});
    } else {
      copyToClipboard(shareText, 'Declaration & Scripture copied to clipboard');
    }
  }

  // ==========================================================================
  // 8. EVENT LISTENERS
  // ==========================================================================
  function setupEventListeners() {
    // Brand header click -> Home
    el.brandButton.addEventListener('click', () => navigateTo('home'));

    // Header buttons
    el.btnHowToUse.addEventListener('click', () => navigateTo('howTo'));
    el.btnFavourites.addEventListener('click', () => navigateTo('favourites'));

    // Back Buttons
    el.btnBackFromFav.addEventListener('click', () => navigateTo('home'));
    el.btnBackFromHowTo.addEventListener('click', () => navigateTo('home'));
    el.btnStartUsingApp.addEventListener('click', () => navigateTo('home'));
    el.btnBrowseAllFromFav.addEventListener('click', () => navigateTo('home'));
    el.btnBackFromDetail.addEventListener('click', () => {
      navigateTo(state.previousView === 'favourites' ? 'favourites' : 'home');
    });

    // Detail Action Buttons
    el.btnFavDetail.addEventListener('click', () => {
      if (state.selectedGemId) {
        toggleFavorite(state.selectedGemId);
      }
    });

    el.btnShareDetail.addEventListener('click', shareCurrentGem);
    el.btnToggleFontSize.addEventListener('click', cycleFontSize);

    // Search Input Events
    el.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderHomeGrid();
    });

    el.searchClearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      el.searchInput.value = '';
      el.searchInput.focus();
      renderHomeGrid();
    });

    el.btnResetSearch.addEventListener('click', () => {
      state.searchQuery = '';
      el.searchInput.value = '';
      renderHomeGrid();
    });
  }

  // ==========================================================================
  // 9. UTILITIES (TOAST, CLIPBOARD, HTML ESCAPE, SERVICE WORKER)
  // ==========================================================================
  let toastTimer = null;
  function showToast(message) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('show');
    }, 2400);
  }

  function copyToClipboard(text, successToastMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successToastMsg || 'Copied to clipboard');
      }).catch(() => {
        fallbackCopy(text, successToastMsg);
      });
    } else {
      fallbackCopy(text, successToastMsg);
    }
  }

  function fallbackCopy(text, successToastMsg) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(successToastMsg || 'Copied to clipboard');
    } catch (e) {
      showToast('Could not copy to clipboard');
    }
    document.body.removeChild(textarea);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
      navigator.serviceWorker.register('sw.js')
        .then(reg => {
          console.log('[SW] ServiceWorker registered with scope:', reg.scope);
        })
        .catch(err => {
          console.warn('[SW] ServiceWorker registration failed:', err);
        });
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
