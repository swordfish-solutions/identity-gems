/**
 * GEMS OF IDENTITY IN CHRIST - MOBILE APP LOGIC
 * Prayer Ministry & Scripture Declarations
 * Works 100% Offline with zero external dependencies.
 */

(function () {
  'use strict';

  // ==========================================================================
  // 1. APPLICATION STATE
  // ==========================================================================
  const state = {
    gems: [],                         // All 73 gemstone objects
    favoritePassages: new Map(),      // Map<"gemId:origIdx", timestamp>
    memorizedPassages: new Set(),     // Set<"gemId:origIdx">
    currentView: 'home',              // 'home' | 'favourites' | 'howTo' | 'detail'
    previousView: 'home',             // For context-aware Back navigation
    selectedGemId: null,              // Currently viewed gemstone ID in detail
    searchQuery: '',                  // Active search filter
    fontSizeIndex: 0,                 // 0: Normal, 1: Large, 2: Extra Large
    fontSizeScales: [
      { size: '1.06rem', label: 'Aa' },
      { size: '1.22rem', label: 'Aa+' },
      { size: '1.38rem', label: 'Aa++' }
    ]
  };

  // LocalStorage Keys
  const STORAGE_KEY_FAV_PASSAGES = 'identity_gems_fav_passages_v2';
  const STORAGE_KEY_MEMO_PASSAGES = 'identity_gems_memo_passages_v1';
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
    howToBtnText: document.getElementById('howToBtnText'),
    iconHowToQuestion: document.getElementById('iconHowToQuestion'),
    iconHowToBack: document.getElementById('iconHowToBack'),
    btnFavourites: document.getElementById('btnFavourites'),
    favCountBadge: document.getElementById('favCountBadge'),

    // Home / Search
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    resultsCountText: document.getElementById('resultsCountText'),
    gemstonesGrid: document.getElementById('gemstonesGrid'),
    noResultsState: document.getElementById('noResultsState'),
    btnResetSearch: document.getElementById('btnResetSearch'),

    // Favourites Screen (Saved Passages)
    favouritesList: document.getElementById('favouritesList'),
    noFavouritesState: document.getElementById('noFavouritesState'),
    btnBackFromFav: document.getElementById('btnBackFromFav'),
    favSubpageCount: document.getElementById('favSubpageCount'),
    btnBrowseAllFromFav: document.getElementById('btnBrowseAllFromFav'),

    // How to Use Screen
    btnStartUsingApp: document.getElementById('btnStartUsingApp'),

    // Detail Screen
    btnBackFromDetail: document.getElementById('btnBackFromDetail'),
    detailBackLabel: document.getElementById('detailBackLabel'),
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
  // 2. INITIALIZATION & STORAGE
  // ==========================================================================
  function init() {
    loadSavedPreferences();
    loadGemsData();
    setupEventListeners();
    setupRouting();
    registerServiceWorker();
  }

  function makePassageKey(gemId, origIndex) {
    return `${gemId}:${origIndex}`;
  }

  function loadSavedPreferences() {
    try {
      const savedFavs = localStorage.getItem(STORAGE_KEY_FAV_PASSAGES);
      if (savedFavs) {
        const parsed = JSON.parse(savedFavs);
        if (Array.isArray(parsed)) {
          state.favoritePassages = new Map(parsed);
        }
      }
    } catch (e) {
      console.warn('Could not read favourite passages from localStorage:', e);
    }

    try {
      const savedMemo = localStorage.getItem(STORAGE_KEY_MEMO_PASSAGES);
      if (savedMemo) {
        const parsed = JSON.parse(savedMemo);
        if (Array.isArray(parsed)) {
          state.memorizedPassages = new Set(parsed);
        }
      }
    } catch (e) {
      console.warn('Could not read memorized passages from localStorage:', e);
    }

    try {
      const savedFont = localStorage.getItem(STORAGE_KEY_FONT);
      if (savedFont !== null) {
        state.fontSizeIndex = parseInt(savedFont, 10) || 0;
        if (state.fontSizeIndex < 0 || state.fontSizeIndex >= state.fontSizeScales.length) {
          state.fontSizeIndex = 0;
        }
        applyFontSize();
      }
    } catch (e) {
      console.warn('Could not read font size preference:', e);
    }

    updateFavoritesBadge();
  }

  function saveFavoritePassages() {
    try {
      localStorage.setItem(
        STORAGE_KEY_FAV_PASSAGES,
        JSON.stringify(Array.from(state.favoritePassages.entries()))
      );
    } catch (e) {
      console.warn('Could not save favourite passages:', e);
    }
    updateFavoritesBadge();
  }

  function saveMemorizedPassages() {
    try {
      localStorage.setItem(
        STORAGE_KEY_MEMO_PASSAGES,
        JSON.stringify(Array.from(state.memorizedPassages))
      );
    } catch (e) {
      console.warn('Could not save memorized passages:', e);
    }
  }

  function updateFavoritesBadge() {
    const count = state.favoritePassages.size;
    if (el.favCountBadge) {
      el.favCountBadge.textContent = count;
    }
    if (el.favSubpageCount) {
      el.favSubpageCount.textContent = count === 1 ? '1 passage marked' : `${count} passages marked`;
    }
  }

  function loadGemsData() {
    if (typeof GEMS_DATA !== 'undefined' && Array.isArray(GEMS_DATA) && GEMS_DATA.length > 0) {
      state.gems = GEMS_DATA;
      refreshActiveView();
      return;
    }

    fetch('gems_data.json')
      .then(res => res.json())
      .then(data => {
        state.gems = data;
        refreshActiveView();
      })
      .catch(err => {
        console.error('Failed to load gemstones dataset:', err);
        showToast('Error loading gemstone data. Please reload.');
      });
  }

  function refreshActiveView() {
    if (state.currentView === 'home') {
      renderHomeGrid();
    } else if (state.currentView === 'favourites') {
      renderFavouritesView();
    } else if (state.currentView === 'detail' && state.selectedGemId) {
      renderDetailView(state.selectedGemId);
    }
  }

  // ==========================================================================
  // 3. NAVIGATION & VIEW SWITCHING
  // ==========================================================================
  function updateHowToHeaderButton(viewName) {
    const isHowTo = viewName === 'howTo';
    if (isHowTo) {
      el.howToBtnText.textContent = 'Back to All';
      el.iconHowToQuestion.classList.add('hidden');
      el.iconHowToBack.classList.remove('hidden');
      el.btnHowToUse.classList.add('is-back-mode');
      el.btnHowToUse.setAttribute('title', 'Back to All Gemstones');
      el.btnHowToUse.setAttribute('aria-label', 'Back to All Gemstones');
    } else {
      el.howToBtnText.textContent = 'How to Use';
      el.iconHowToQuestion.classList.remove('hidden');
      el.iconHowToBack.classList.add('hidden');
      el.btnHowToUse.classList.remove('is-back-mode');
      el.btnHowToUse.setAttribute('title', 'How to use this app');
      el.btnHowToUse.setAttribute('aria-label', 'How to use this app');
    }
  }

  function navigateTo(viewName, gemId = null, pushHistory = true) {
    if (state.currentView !== viewName) {
      state.previousView = state.currentView;
    }
    state.currentView = viewName;

    // Update header How to Use <-> Back to All button state
    updateHowToHeaderButton(viewName);

    // Hide all views
    el.viewHome.classList.add('hidden');
    el.viewFavourites.classList.add('hidden');
    el.viewHowToUse.classList.add('hidden');
    el.viewDetail.classList.add('hidden');

    // Scroll back to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    switch (viewName) {
      case 'home':
        el.viewHome.classList.remove('hidden');
        renderHomeGrid();
        if (pushHistory) history.pushState({ view: 'home' }, '', '#home');
        break;

      case 'favourites':
        el.viewFavourites.classList.remove('hidden');
        renderFavouritesView();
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

  function setupRouting() {
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.view) {
        navigateTo(e.state.view, e.state.id || null, false);
      } else {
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
  // 4. RENDERING: HOME SCREEN (3-ACROSS GRID, NO CARD FAVOURITES OR VERSE COUNT)
  // ==========================================================================
  function renderHomeGrid() {
    if (!state.gems.length) return;

    const query = state.searchQuery.trim().toLowerCase();
    let filtered = state.gems;

    if (query) {
      filtered = state.gems.filter(gem => {
        const stmt = (gem.statement || '').toLowerCase();
        const fullConcept = `i am ${stmt}`;
        const decl = (gem.declaration || '').toLowerCase();
        const stone = (gem.stone || '').toLowerCase();

        if (stmt.includes(query) || fullConcept.includes(query) || decl.includes(query) || stone.includes(query)) {
          return true;
        }

        if (query.length >= 3 && gem.verses) {
          return gem.verses.some(v =>
            (v.reference && v.reference.toLowerCase().includes(query)) ||
            (v.text && v.text.toLowerCase().includes(query))
          );
        }

        return false;
      });
    }

    if (query) {
      el.resultsCountText.textContent = `${filtered.length} found for "${state.searchQuery}"`;
      el.searchClearBtn.classList.add('active');
    } else {
      el.resultsCountText.textContent = `${filtered.length} Identity Statements`;
      el.searchClearBtn.classList.remove('active');
    }

    if (filtered.length === 0) {
      el.gemstonesGrid.innerHTML = '';
      el.noResultsState.classList.remove('hidden');
      return;
    }
    el.noResultsState.classList.add('hidden');

    el.gemstonesGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();

    filtered.forEach(gem => {
      const card = createGemstoneCard(gem);
      fragment.appendChild(card);
    });

    el.gemstonesGrid.appendChild(fragment);
  }

  function getCleanConceptName(statement) {
    if (!statement) return '';
    return statement.replace(/^I\s+am\s+/i, '').trim();
  }

  function createGemstoneCard(gem) {
    const card = document.createElement('div');
    card.className = 'gem-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    const cleanConcept = getCleanConceptName(gem.statement);
    card.setAttribute('aria-label', `I am ${cleanConcept}, paired with ${gem.stone}. Tap to view scriptures.`);
    card.dataset.id = gem.id;

    card.innerHTML = `
      <div class="gem-frame">
        <img class="gem-img" src="${gem.imagePath || ('assets/gems/gem-' + gem.id + '.png')}"
             alt="${escapeHtml(gem.stone)}" loading="lazy">
      </div>

      <div class="gem-info">
        <span class="gem-statement">
          <span class="gem-iam-line">I am</span>
          <span class="gem-concept-line">${escapeHtml(cleanConcept)}</span>
        </span>
        <span class="gem-stone-name">${escapeHtml(gem.stone)}</span>
      </div>
    `;

    card.addEventListener('click', () => {
      navigateTo('detail', gem.id);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigateTo('detail', gem.id);
      }
    });

    return card;
  }

  // ==========================================================================
  // 5. PASSAGE FAVOURITES & MEMORIZATION TOGGLES
  // ==========================================================================
  function togglePassageFavorite(gemId, origIndex, reference) {
    const key = makePassageKey(gemId, origIndex);
    const wasFav = state.favoritePassages.has(key);

    if (wasFav) {
      state.favoritePassages.delete(key);
      showToast(`Returned ${reference} to original Bible order`);
    } else {
      state.favoritePassages.set(key, Date.now());
      showToast(`Moved ${reference} to top of list ❤️`);
    }

    saveFavoritePassages();

    if (state.currentView === 'detail' && state.selectedGemId === gemId) {
      renderDetailVersesList(gemId);
    } else if (state.currentView === 'favourites') {
      renderFavouritesView();
    }
  }

  function togglePassageMemorized(gemId, origIndex, reference, btnElement) {
    const key = makePassageKey(gemId, origIndex);
    const wasMemo = state.memorizedPassages.has(key);

    if (wasMemo) {
      state.memorizedPassages.delete(key);
      showToast(`Unmarked ${reference} as memorized`);
    } else {
      state.memorizedPassages.add(key);
      showToast(`Marked ${reference} as memorized ✓✓`);
    }

    saveMemorizedPassages();

    if (btnElement) {
      const nowMemo = !wasMemo;
      btnElement.classList.toggle('is-memorized', nowMemo);
      btnElement.setAttribute('title', nowMemo ? 'Memorized (tap to unmark)' : 'Mark as memorized');
      btnElement.setAttribute('aria-label', nowMemo ? 'Unmark as memorized' : 'Mark as memorized');
      btnElement.setAttribute('aria-pressed', nowMemo ? 'true' : 'false');
    }
  }

  // ==========================================================================
  // 6. SCRIPTURE VERSE FORMATTING (SUPERSCRIPT VERSE NUMBERS)
  // ==========================================================================
  function formatVerseHtml(rawText) {
    if (!rawText || !rawText.trim()) {
      return '<span class="verse-empty-note">Read this passage in your Bible.</span>';
    }

    const escaped = escapeHtml(rawText);

    // Format inline Bible verse numbers as small superscripts raised higher on the line
    return escaped.replace(
      /(^|\n|[.,;:?!—–\-”"’'\)]|\&#039;|&quot;)([ \t]*)(\d{1,3})(?=(?:[ \t]+|[A-Za-z“‘]|&quot;|\&#039;))([ \t]*)/g,
      (match, prefix, spaceBefore, numStr, spaceAfter, offset, fullStr) => {
        const num = parseInt(numStr, 10);
        if (num < 1 || num > 176) return match;

        const afterIdx = offset + match.length;
        const tail = fullStr.slice(afterIdx, afterIdx + 18);

        // Do not superscript prose measurements/quantities (e.g., "12,000 stadia", "144 cubits")
        if (
          /^,\d{3}\b/.test(tail) ||
          /^(?:cubits?|stadia|thousand|hundred|years?|days?|months?|hours?|men|folds?)\b/i.test(tail)
        ) {
          return match;
        }

        const cleanSpaceBefore = (prefix === '' || prefix === '\n') ? '' : ' ';
        return `${prefix}${cleanSpaceBefore}<sup class="verse-num">${numStr}</sup>`;
      }
    );
  }

  function createVerseCard(gem, verseObj, origIndex, options = {}) {
    const key = makePassageKey(gem.id, origIndex);
    const isFav = state.favoritePassages.has(key);
    const isMemo = state.memorizedPassages.has(key);

    const verseCard = document.createElement('article');
    verseCard.className = `verse-card${isFav ? ' is-fav-passage' : ''}`;
    verseCard.dataset.passageKey = key;

    const cleanConcept = getCleanConceptName(gem.statement);
    const sourceChipHtml = options.showGemSource
      ? `<button type="button" class="fav-gem-source-btn" title="Open I am ${escapeHtml(cleanConcept)}">
           <img src="${gem.imagePath || ('assets/gems/gem-' + gem.id + '.png')}" alt="" class="fav-gem-thumb">
           <span>I am ${escapeHtml(cleanConcept)} <span class="fav-stone-sub">• ${escapeHtml(gem.stone)}</span></span>
         </button>`
      : '';

    verseCard.innerHTML = `
      ${sourceChipHtml}
      <header class="verse-header">
        <span class="verse-ref-badge">${escapeHtml(verseObj.reference)}</span>
        <div class="verse-header-actions">
          <button type="button"
            class="btn-passage-icon btn-memo-verse ${isMemo ? 'is-memorized' : ''}"
            title="${isMemo ? 'Memorized (tap to unmark)' : 'Mark as memorized'}"
            aria-label="${isMemo ? 'Unmark as memorized' : 'Mark as memorized'}"
            aria-pressed="${isMemo ? 'true' : 'false'}">
            <svg viewBox="0 0 28 22" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="2.5 11.5 7.5 17 17.5 4.5"></polyline>
              <polyline points="12.5 14 15.8 17.5 25.5 6.5"></polyline>
            </svg>
          </button>
          <button type="button"
            class="btn-passage-icon btn-fav-verse ${isFav ? 'is-fav' : ''}"
            title="${isFav ? 'Remove favourite (return to Bible order)' : 'Mark as favourite (move to top)'}"
            aria-label="${isFav ? 'Remove favourite' : 'Mark as favourite'}"
            aria-pressed="${isFav ? 'true' : 'false'}">
            <svg viewBox="0 0 24 24" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      </header>
      <div class="verse-text-content">${formatVerseHtml(verseObj.text)}</div>
      <footer class="verse-footer">
        <button type="button" class="btn-copy-verse" title="Copy verse to clipboard" aria-label="Copy verse">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
          <span>Copy</span>
        </button>
      </footer>
    `;

    if (options.showGemSource) {
      const sourceBtn = verseCard.querySelector('.fav-gem-source-btn');
      if (sourceBtn) {
        sourceBtn.addEventListener('click', () => navigateTo('detail', gem.id));
      }
    }

    const memoBtn = verseCard.querySelector('.btn-memo-verse');
    memoBtn.addEventListener('click', () => {
      togglePassageMemorized(gem.id, origIndex, verseObj.reference, memoBtn);
    });

    const favBtn = verseCard.querySelector('.btn-fav-verse');
    favBtn.addEventListener('click', () => {
      togglePassageFavorite(gem.id, origIndex, verseObj.reference);
    });

    const copyBtn = verseCard.querySelector('.btn-copy-verse');
    copyBtn.addEventListener('click', () => {
      const bodyText = verseObj.text ? `\n\n"${verseObj.text}"` : '';
      const textToCopy = `${verseObj.reference}${bodyText}\n\nI am ${cleanConcept} - Gems of Identity in Christ`;
      copyToClipboard(textToCopy, `Copied ${verseObj.reference} to clipboard`);
    });

    return verseCard;
  }

  // ==========================================================================
  // 7. RENDERING: DETAIL VIEW (STICKY COMPACT HERO + REORDERABLE PASSAGES)
  // ==========================================================================
  function renderDetailView(gemId) {
    const gem = state.gems.find(g => g.id === gemId);
    if (!gem) return;

    el.detailBackLabel.textContent = state.previousView === 'favourites' ? 'Favourites' : 'All Gems';

    el.detailGemImage.src = gem.imagePath || `assets/gems/gem-${gem.id}.png`;
    el.detailGemImage.alt = gem.stone;
    el.detailStoneBadge.textContent = `#${gem.id} • ${gem.stone}`;
    el.detailDeclaration.textContent = gem.declaration || `I am ${getCleanConceptName(gem.statement)}`;

    const count = gem.verses ? gem.verses.length : 0;
    el.detailVerseCount.textContent = count === 1 ? '1 Scripture Passage' : `${count} Scripture Passages`;

    renderDetailVersesList(gem.id);
    setupAdjacentNavigation(gem.id);
  }

  function renderDetailVersesList(gemId) {
    const gem = state.gems.find(g => g.id === gemId);
    if (!gem) return;

    el.versesContainer.innerHTML = '';
    const fragment = document.createDocumentFragment();

    if (gem.verses && gem.verses.length > 0) {
      // Tag each passage with its original Bible order index
      const indexedVerses = gem.verses.map((v, origIndex) => {
        const key = makePassageKey(gem.id, origIndex);
        const favTimestamp = state.favoritePassages.has(key)
          ? state.favoritePassages.get(key)
          : null;
        return { verse: v, origIndex, isFav: favTimestamp !== null, favTimestamp };
      });

      // Sort: Favourited passages move to the top (most recently pressed at very top);
      // Unfavourited passages stay in strict original Bible order (origIndex ascending).
      indexedVerses.sort((a, b) => {
        if (a.isFav && !b.isFav) return -1;
        if (!a.isFav && b.isFav) return 1;
        if (a.isFav && b.isFav) return b.favTimestamp - a.favTimestamp;
        return a.origIndex - b.origIndex;
      });

      indexedVerses.forEach(item => {
        // Show section heading (e.g. Armor of God sections) when in normal Bible order
        if (!item.isFav && item.verse.section) {
          const secEl = document.createElement('div');
          secEl.className = 'verse-section-heading';
          secEl.textContent = item.verse.section;
          fragment.appendChild(secEl);
        }

        const card = createVerseCard(gem, item.verse, item.origIndex);
        fragment.appendChild(card);
      });
    } else {
      const emptyMsg = document.createElement('div');
      emptyMsg.className = 'empty-state';
      emptyMsg.innerHTML = '<p>No scriptures listed for this statement.</p>';
      fragment.appendChild(emptyMsg);
    }

    el.versesContainer.appendChild(fragment);
  }

  function setupAdjacentNavigation(currentId) {
    const total = state.gems.length;
    const prevId = currentId > 1 ? currentId - 1 : total;
    const nextId = currentId < total ? currentId + 1 : 1;

    const prevGem = state.gems.find(g => g.id === prevId);
    const nextGem = state.gems.find(g => g.id === nextId);

    if (prevGem) {
      el.prevGemName.textContent = `I am ${getCleanConceptName(prevGem.statement)}`;
      el.btnPrevGem.onclick = () => navigateTo('detail', prevId);
    }
    if (nextGem) {
      el.nextGemName.textContent = `I am ${getCleanConceptName(nextGem.statement)}`;
      el.btnNextGem.onclick = () => navigateTo('detail', nextId);
    }
  }

  // ==========================================================================
  // 8. RENDERING: FAVOURITES VIEW (SAVED PASSAGES ACROSS ALL GEMS)
  // ==========================================================================
  function renderFavouritesView() {
    updateFavoritesBadge();
    if (!state.gems.length) return;

    const entries = Array.from(state.favoritePassages.entries())
      .sort((a, b) => b[1] - a[1]); // Newest favourites at top

    const validItems = [];
    entries.forEach(([key]) => {
      const parts = key.split(':');
      const gemId = parseInt(parts[0], 10);
      const origIndex = parseInt(parts[1], 10);
      const gem = state.gems.find(g => g.id === gemId);
      if (gem && gem.verses && gem.verses[origIndex]) {
        validItems.push({ gem, verse: gem.verses[origIndex], origIndex });
      }
    });

    if (validItems.length === 0) {
      el.favouritesList.innerHTML = '';
      el.noFavouritesState.classList.remove('hidden');
      return;
    }

    el.noFavouritesState.classList.add('hidden');
    el.favouritesList.innerHTML = '';
    const fragment = document.createDocumentFragment();

    validItems.forEach(item => {
      const card = createVerseCard(item.gem, item.verse, item.origIndex, { showGemSource: true });
      fragment.appendChild(card);
    });

    el.favouritesList.appendChild(fragment);
  }

  // ==========================================================================
  // 9. FONT SIZE & SHARE HELPERS
  // ==========================================================================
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

  function shareCurrentGem() {
    const gem = state.gems.find(g => g.id === state.selectedGemId);
    if (!gem) return;

    const cleanConcept = getCleanConceptName(gem.statement);
    const firstVerse = gem.verses && gem.verses.length > 0 ? gem.verses[0] : null;
    let shareText = '';
    if (firstVerse && firstVerse.text) {
      shareText += `${firstVerse.reference}\n\n"${firstVerse.text}"\n\n`;
    }
    shareText += `I am ${cleanConcept} - Gems of Identity in Christ`;

    if (navigator.share) {
      navigator.share({
        title: `I am ${cleanConcept} - Gems of Identity in Christ`,
        text: shareText
      }).catch(() => {});
    } else {
      copyToClipboard(shareText, 'Declaration & Scripture copied to clipboard');
    }
  }

  // ==========================================================================
  // 10. EVENT LISTENERS
  // ==========================================================================
  function setupEventListeners() {
    el.brandButton.addEventListener('click', () => navigateTo('home'));
    el.brandButton.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigateTo('home');
      }
    });

    // How to Use button toggles to 'Back to All' when inside How to Use
    el.btnHowToUse.addEventListener('click', () => {
      if (state.currentView === 'howTo') {
        navigateTo('home');
      } else {
        navigateTo('howTo');
      }
    });

    el.btnFavourites.addEventListener('click', () => navigateTo('favourites'));

    // Back Buttons
    el.btnBackFromFav.addEventListener('click', () => navigateTo('home'));
    el.btnStartUsingApp.addEventListener('click', () => navigateTo('home'));
    el.btnBrowseAllFromFav.addEventListener('click', () => navigateTo('home'));
    el.btnBackFromDetail.addEventListener('click', () => {
      navigateTo(state.previousView === 'favourites' ? 'favourites' : 'home');
    });

    // Detail Action Buttons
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
  // 11. UTILITIES (TOAST, CLIPBOARD, HTML ESCAPE, SERVICE WORKER)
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
