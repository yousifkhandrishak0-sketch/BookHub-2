/* ==========================================================================
   BookHub — Vanilla JavaScript Storefront Engine
   Zero external dependencies. Works statically on GitHub Pages.
   ========================================================================== */

(function () {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 3500;
  const STANDARD_DELIVERY_FEE = 250;
  const CART_STORAGE_KEY = 'bookhub_cart_v1';
  const ORDERS_STORAGE_KEY = 'bookhub_orders_v1';
  const INQUIRIES_STORAGE_KEY = 'bookhub_inquiries_v1';
  const NOTICE_SESSION_KEY = 'bookhub_notice_dismissed';

  const CATEGORIES = [
    {
      name: 'Fiction',
      desc: 'Contemporary literary novels, short stories, and global prize winners.'
    },
    {
      name: 'Non-Fiction',
      desc: 'Architecture, history, essays, and investigative cultural writing.'
    },
    {
      name: 'Academic/CS',
      desc: 'Algorithms, distributed systems, software engineering, and theory.'
    },
    {
      name: 'Self-Growth',
      desc: 'Deep work, deliberate practice, clarity, and lifelong learning habits.'
    },
    {
      name: 'Urdu/Literature',
      desc: 'South Asian classics, Urdu prose anthologies, and bilingual editions.'
    }
  ];

  const BOOKS = [
    {
      id: 'bh-01',
      title: 'The Silent Rain',
      author: 'Elara Vance',
      category: 'Fiction',
      price: 2450,
      featured: true,
      binding: 'Hardcover',
      pages: 328,
      isbn: '978-1-94822-104-7',
      imprint: 'Atalis Press',
      coverImage: 'src/assets/images/cover_silent_monsoon_1796574778138.jpg',
      jacketTheme: 'jacket-slate',
      jacketTone: 'dark',
      synopsis:
        'Set across monsoon-swept coastal towns, this luminous debut traces two estranged siblings piecing together their late cartographer father’s notebooks.'
    },
    {
      id: 'bh-02',
      title: 'Principles of Computer Science',
      author: 'Dr. Elias Vance & Prof. Sarah Chen',
      category: 'Academic/CS',
      price: 4650,
      featured: true,
      binding: 'Hardcover',
      pages: 640,
      isbn: '978-1-10891-442-0',
      imprint: 'Cambridge University Press',
      coverImage: 'src/assets/images/cover_systems_architecture_1796574778384.jpg',
      jacketTheme: 'jacket-stone',
      jacketTone: 'light',
      synopsis:
        'A rigorous foundation covering graph algorithms, formal automata, concurrency primitives, and modern systems architecture with worked proofs.'
    },
    {
      id: 'bh-03',
      title: 'The Fragrance of Shadows',
      author: 'Curated by Anjali Sharma',
      category: 'Urdu/Literature',
      price: 2950,
      featured: true,
      binding: 'Clothbound Hardcover',
      pages: 412,
      isbn: '978-9-69412-308-4',
      imprint: 'Indus Heritage Editions',
      coverImage: 'src/assets/images/cover_lahore_chronicles_1796574780241.jpg',
      jacketTheme: 'jacket-emerald',
      jacketTone: 'dark',
      synopsis:
        'An annotated treasury of South Asian short stories and Urdu literary translations celebrating nocturnal mushairas, courtyard memory, and craftsmanship.'
    },
    {
      id: 'bh-04',
      title: 'Shadows & Structure',
      author: 'Eliza Vance & David Chen',
      category: 'Non-Fiction',
      price: 3800,
      featured: true,
      binding: 'Hardcover',
      pages: 296,
      isbn: '978-0-50034-918-2',
      imprint: 'Monograph Press',
      coverImage: 'src/assets/images/cover_deep_focus_1796574780103.jpg',
      jacketTheme: 'jacket-charcoal',
      jacketTone: 'dark',
      synopsis:
        'An architectural study of daylight, concrete geometry, and public civic spaces across twentieth-century and contemporary urban design.'
    },
    {
      id: 'bh-05',
      title: 'Designing Distributed Systems',
      author: 'Tariq Mahmood',
      category: 'Academic/CS',
      price: 4200,
      featured: false,
      binding: 'Paperback',
      pages: 518,
      isbn: '978-1-49208-711-3',
      imprint: 'Northstar Technical',
      coverImage: null,
      jacketTheme: 'jacket-navy',
      jacketTone: 'dark',
      synopsis:
        'Practical patterns for consensus protocols, event logs, replication topologies, and fault-tolerant backend services written for working engineers.'
    },
    {
      id: 'bh-06',
      title: 'Raja Gidh (Collector Edition)',
      author: 'Bano Qudsia',
      category: 'Urdu/Literature',
      price: 1850,
      featured: false,
      binding: 'Hardcover',
      pages: 456,
      isbn: '978-9-69350-812-9',
      imprint: 'Sang-e-Meel',
      coverImage: null,
      jacketTheme: 'jacket-oxblood',
      jacketTone: 'dark',
      synopsis:
        'Bano Qudsia’s landmark Urdu philosophical novel examining conscience, ambition, and spiritual restlessness inside post-independence Lahore.'
    },
    {
      id: 'bh-07',
      title: 'Quiet Cadence: Habits for Deep Work',
      author: 'Nadia Qureshi',
      category: 'Self-Growth',
      price: 1950,
      featured: false,
      binding: 'Paperback',
      pages: 264,
      isbn: '978-0-38554-190-5',
      imprint: 'Beacon Press',
      coverImage: null,
      jacketTheme: 'jacket-ochre',
      jacketTone: 'dark',
      synopsis:
        'Research-backed routines for shielding sustained concentration, structuring creative mornings, and eliminating reactive workplace fatigue.'
    },
    {
      id: 'bh-08',
      title: 'Letters from the Ravi',
      author: 'Saadullah Khan',
      category: 'Fiction',
      price: 2100,
      featured: false,
      binding: 'Paperback',
      pages: 304,
      isbn: '978-9-69781-024-6',
      imprint: 'Walled City Books',
      coverImage: null,
      jacketTheme: 'jacket-emerald',
      jacketTone: 'dark',
      synopsis:
        'Across three decades of correspondence between a Lahore bookbinder and a Karachi marine surveyor, a portrait of friendship and changing cities emerges.'
    },
    {
      id: 'bh-09',
      title: 'The Pragmatic Compiler',
      author: 'Dr. Kamran Siddiqui',
      category: 'Academic/CS',
      price: 3950,
      featured: false,
      binding: 'Paperback',
      pages: 488,
      isbn: '978-0-26204-552-1',
      imprint: 'MIT Technical',
      coverImage: null,
      jacketTheme: 'jacket-charcoal',
      jacketTone: 'dark',
      synopsis:
        'Step-by-step construction of lexers, type checkers, SSA intermediate representations, and register allocators with clean reference implementations.'
    },
    {
      id: 'bh-10',
      title: 'The Craft of Deliberate Thinking',
      author: 'Marcus Sterling',
      category: 'Self-Growth',
      price: 2250,
      featured: false,
      binding: 'Hardcover',
      pages: 288,
      isbn: '978-0-59323-981-0',
      imprint: 'Veritas Books',
      coverImage: null,
      jacketTheme: 'jacket-stone',
      jacketTone: 'light',
      synopsis:
        'Mental models for probabilistic judgment, calm decision-making under uncertainty, and long-horizon personal clarity.'
    },
    {
      id: 'bh-11',
      title: 'Caravans of the Silk Road',
      author: 'Prof. Farhana Begum',
      category: 'Non-Fiction',
      price: 3400,
      featured: false,
      binding: 'Hardcover',
      pages: 392,
      isbn: '978-0-19940-617-8',
      imprint: 'Oxford Regional Press',
      coverImage: null,
      jacketTheme: 'jacket-navy',
      jacketTone: 'dark',
      synopsis:
        'A richly researched history of mountain passes, manuscript trade routes, and scholarly exchange linking Taxila, Kashgar, and Samarkand.'
    },
    {
      id: 'bh-12',
      title: 'Aangan (Heritage Hardcover)',
      author: 'Khadija Mastoor',
      category: 'Urdu/Literature',
      price: 1650,
      featured: false,
      binding: 'Hardcover',
      pages: 344,
      isbn: '978-9-69351-204-1',
      imprint: 'Al-Hamra Classics',
      coverImage: null,
      jacketTheme: 'jacket-oxblood',
      jacketTone: 'dark',
      synopsis:
        'A timeless Urdu classic depicting family resilience, quiet sacrifices, and political awakening within an extended household courtyard.'
    }
  ];

  // Application State
  const state = {
    category: 'All',
    search: '',
    sort: 'featured',
    cart: loadStorage(CART_STORAGE_KEY, []),
    checkoutMode: 'cart' // 'cart' | 'cod' | 'receipt'
  };

  // DOM References
  const noticeBar = document.getElementById('notice-bar');
  const dismissNoticeBtn = document.getElementById('dismiss-notice');

  const headerSearchForm = document.getElementById('header-search-form');
  const headerSearchInput = document.getElementById('header-search-input');
  const mobileSearchForm = document.getElementById('mobile-search-form');
  const mobileSearchInput = document.getElementById('mobile-search-input');
  const catalogSearchInput = document.getElementById('catalog-search-input');

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavPanel = document.getElementById('mobile-nav-panel');

  const categoryCardsGrid = document.getElementById('category-cards-grid');
  const filterBar = document.getElementById('category-filter-bar');
  const sortSelect = document.getElementById('sort-select');
  const booksGrid = document.getElementById('books-grid');
  const resultsCountEl = document.getElementById('catalog-results-count');
  const emptyStateEl = document.getElementById('catalog-empty-state');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  const cartOpenBtn = document.getElementById('cart-open-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartCountEl = document.getElementById('cart-count');
  const cartShippingNote = document.getElementById('cart-shipping-note');
  const shippingMeterFill = document.getElementById('shipping-meter-fill');

  const cartItemsView = document.getElementById('cart-items-view');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartEmptyView = document.getElementById('cart-empty-view');
  const cartBrowseBtn = document.getElementById('cart-browse-btn');
  const cartFooter = document.getElementById('cart-footer');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartDeliveryEl = document.getElementById('cart-delivery');
  const cartTotalEl = document.getElementById('cart-total');
  const proceedCodBtn = document.getElementById('proceed-cod-btn');

  const codCheckoutForm = document.getElementById('cod-checkout-form');
  const codBackBtn = document.getElementById('cod-back-btn');
  const codErrorMsg = document.getElementById('cod-error-msg');
  const codReceiptView = document.getElementById('cod-receipt-view');
  const receiptOrderId = document.getElementById('receipt-order-id');
  const receiptSummaryBox = document.getElementById('receipt-summary-box');
  const receiptDoneBtn = document.getElementById('receipt-done-btn');

  const quickviewBackdrop = document.getElementById('quickview-backdrop');
  const quickviewModal = document.getElementById('quickview-modal');
  const quickviewCloseBtn = document.getElementById('quickview-close-btn');
  const quickviewContent = document.getElementById('quickview-content');

  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  // ========================================================================
  // Utilities
  // ========================================================================

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function formatPKR(amount) {
    return 'PKR ' + Number(amount).toLocaleString('en-PK');
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 2600);
  }

  function renderJacketHTML(book, extraClass) {
    return `
      <div class="book-jacket ${escapeHTML(book.jacketTheme)} ${extraClass || ''}" data-tone="${escapeHTML(book.jacketTone)}">
        <span class="jacket-kicker">${escapeHTML(book.category)}</span>
        <div class="jacket-center">
          <h4 class="jacket-title">${escapeHTML(book.title)}</h4>
          <div class="jacket-rule"></div>
          <p class="jacket-author">${escapeHTML(book.author)}</p>
        </div>
        <span class="jacket-imprint">${escapeHTML(book.imprint)}</span>
      </div>
    `;
  }

  function renderCoverMarkup(book) {
    if (book.coverImage) {
      return `
        <img
          src="${escapeHTML(book.coverImage)}"
          alt="${escapeHTML(book.title)} by ${escapeHTML(book.author)}"
          class="book-cover-img"
          loading="lazy"
          referrerpolicy="no-referrer"
          onerror="this.style.display='none'"
        />
        ${renderJacketHTML(book, 'book-jacket-fallback')}
      `;
    }
    return renderJacketHTML(book, '');
  }

  // ========================================================================
  // Notice Bar & Mobile Menu
  // ========================================================================

  function initNoticeBar() {
    try {
      if (sessionStorage.getItem(NOTICE_SESSION_KEY) === '1' && noticeBar) {
        noticeBar.hidden = true;
      }
    } catch {
      // Ignore sessionStorage restrictions
    }

    if (dismissNoticeBtn && noticeBar) {
      dismissNoticeBtn.addEventListener('click', function () {
        noticeBar.hidden = true;
        try {
          sessionStorage.setItem(NOTICE_SESSION_KEY, '1');
        } catch {
          // Ignore
        }
      });
    }
  }

  function setMobileMenuOpen(isOpen) {
    if (!mobileMenuBtn || !mobileNavPanel) return;
    mobileNavPanel.hidden = !isOpen;
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  }

  function initNavigation() {
    if (mobileMenuBtn && mobileNavPanel) {
      mobileMenuBtn.addEventListener('click', function () {
        const isCurrentlyOpen = !mobileNavPanel.hidden;
        setMobileMenuOpen(!isCurrentlyOpen);
      });

      mobileNavPanel.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setMobileMenuOpen(false);
        });
      });
    }

    // Highlight active section nav link on scroll
    const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
    const sectionIds = ['home', 'categories', 'shop', 'about', 'contact'];
    const sections = sectionIds
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const activeId = entry.target.id;
              navLinks.forEach(function (link) {
                link.classList.toggle('active', link.getAttribute('data-nav') === activeId);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      sections.forEach(function (sec) {
        observer.observe(sec);
      });
    }

    // Footer category shortcuts
    document.querySelectorAll('[data-footer-category]').forEach(function (link) {
      link.addEventListener('click', function () {
        const cat = link.getAttribute('data-footer-category');
        if (cat) {
          setCategoryFilter(cat);
        }
      });
    });
  }

  // ========================================================================
  // Categories Section
  // ========================================================================

  function renderCategoryCards() {
    if (!categoryCardsGrid) return;

    categoryCardsGrid.innerHTML = CATEGORIES.map(function (cat, idx) {
      const count = BOOKS.filter(function (b) {
        return b.category === cat.name;
      }).length;
      const isSelected = state.category === cat.name;

      return `
        <button
          type="button"
          class="category-card ${isSelected ? 'is-selected' : ''}"
          data-select-category="${escapeHTML(cat.name)}"
          role="listitem"
        >
          <div>
            <span class="category-card-index">0${idx + 1}</span>
            <h3 class="category-card-name">${escapeHTML(cat.name)}</h3>
            <p class="category-card-desc">${escapeHTML(cat.desc)}</p>
          </div>
          <span class="category-card-meta tabular-nums">${count} Titles &rarr;</span>
        </button>
      `;
    }).join('');
  }

  // ========================================================================
  // Catalog Filtering, Sorting & Rendering
  // ========================================================================

  function syncSearchInputs(value) {
    state.search = value;
    if (headerSearchInput && headerSearchInput.value !== value) {
      headerSearchInput.value = value;
    }
    if (mobileSearchInput && mobileSearchInput.value !== value) {
      mobileSearchInput.value = value;
    }
    if (catalogSearchInput && catalogSearchInput.value !== value) {
      catalogSearchInput.value = value;
    }
  }

  function setCategoryFilter(category) {
    state.category = category;

    if (filterBar) {
      filterBar.querySelectorAll('.filter-tab').forEach(function (btn) {
        const isMatch = btn.getAttribute('data-category') === category;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', String(isMatch));
      });
    }

    renderCategoryCards();
    renderCatalog();
  }

  function getFilteredAndSortedBooks() {
    const query = state.search.trim().toLowerCase();

    const filtered = BOOKS.filter(function (book) {
      let categoryMatch = true;
      if (state.category === 'Featured') {
        categoryMatch = book.featured;
      } else if (state.category !== 'All') {
        categoryMatch = book.category === state.category;
      }

      if (!categoryMatch) return false;
      if (!query) return true;

      return (
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query)
      );
    });

    const sorted = filtered.slice();
    if (state.sort === 'price-asc') {
      sorted.sort(function (a, b) {
        return a.price - b.price;
      });
    } else if (state.sort === 'price-desc') {
      sorted.sort(function (a, b) {
        return b.price - a.price;
      });
    } else if (state.sort === 'title-asc') {
      sorted.sort(function (a, b) {
        return a.title.localeCompare(b.title);
      });
    } else {
      sorted.sort(function (a, b) {
        if (a.featured === b.featured) return 0;
        return a.featured ? -1 : 1;
      });
    }

    return sorted;
  }

  function renderCatalog() {
    if (!booksGrid) return;

    const books = getFilteredAndSortedBooks();

    if (resultsCountEl) {
      resultsCountEl.textContent =
        'Showing ' + books.length + ' of ' + BOOKS.length + (books.length === 1 ? ' book' : ' books');
    }

    if (books.length === 0) {
      booksGrid.innerHTML = '';
      if (emptyStateEl) emptyStateEl.hidden = false;
      return;
    }

    if (emptyStateEl) emptyStateEl.hidden = true;

    booksGrid.innerHTML = books
      .map(function (book) {
        const metaParts = [book.category, book.binding];
        if (book.featured) metaParts.push('Featured');

        return `
          <article class="book-card">
            <button
              type="button"
              class="book-cover-btn"
              data-quickview="${escapeHTML(book.id)}"
              aria-label="Inspect ${escapeHTML(book.title)} details"
            >
              ${renderCoverMarkup(book)}
            </button>
            <div class="book-body">
              <p class="book-meta">${escapeHTML(metaParts.join(' \u00b7 '))}</p>
              <button
                type="button"
                class="book-title-btn"
                data-quickview="${escapeHTML(book.id)}"
              >
                <h3 class="book-title">${escapeHTML(book.title)}</h3>
              </button>
              <p class="book-author">${escapeHTML(book.author)}</p>
              <div class="book-footer">
                <span class="book-price tabular-nums">${formatPKR(book.price)}</span>
                <button
                  type="button"
                  class="add-cart-btn"
                  data-add-cart="${escapeHTML(book.id)}"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function initCatalogControls() {
    if (categoryCardsGrid) {
      categoryCardsGrid.addEventListener('click', function (event) {
        const card = event.target.closest('[data-select-category]');
        if (!card) return;
        const category = card.getAttribute('data-select-category');
        setCategoryFilter(category);
        const shopEl = document.getElementById('shop');
        if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (filterBar) {
      filterBar.addEventListener('click', function (event) {
        const tab = event.target.closest('[data-category]');
        if (!tab) return;
        setCategoryFilter(tab.getAttribute('data-category'));
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }

    if (catalogSearchInput) {
      catalogSearchInput.addEventListener('input', function () {
        syncSearchInputs(catalogSearchInput.value);
        renderCatalog();
      });
    }

    if (headerSearchInput) {
      headerSearchInput.addEventListener('input', function () {
        syncSearchInputs(headerSearchInput.value);
        renderCatalog();
      });
    }

    if (headerSearchForm) {
      headerSearchForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const shopEl = document.getElementById('shop');
        if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (mobileSearchForm && mobileSearchInput) {
      mobileSearchForm.addEventListener('submit', function (event) {
        event.preventDefault();
        syncSearchInputs(mobileSearchInput.value);
        renderCatalog();
        setMobileMenuOpen(false);
        const shopEl = document.getElementById('shop');
        if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', function () {
        syncSearchInputs('');
        state.sort = 'featured';
        if (sortSelect) sortSelect.value = 'featured';
        setCategoryFilter('All');
      });
    }

    if (booksGrid) {
      booksGrid.addEventListener('click', function (event) {
        const addBtn = event.target.closest('[data-add-cart]');
        if (addBtn) {
          const bookId = addBtn.getAttribute('data-add-cart');
          addToCart(bookId, addBtn);
          return;
        }

        const quickBtn = event.target.closest('[data-quickview]');
        if (quickBtn) {
          openQuickView(quickBtn.getAttribute('data-quickview'));
        }
      });
    }
  }

  // ========================================================================
  // Quick View Modal
  // ========================================================================

  function openQuickView(bookId) {
    const book = BOOKS.find(function (b) {
      return b.id === bookId;
    });
    if (!book || !quickviewModal || !quickviewBackdrop || !quickviewContent) return;

    quickviewContent.innerHTML = `
      <div class="quickview-cover">
        ${
          book.coverImage
            ? `<img src="${escapeHTML(book.coverImage)}" alt="${escapeHTML(book.title)}" referrerpolicy="no-referrer" onerror="this.style.display='none'" />${renderJacketHTML(book, 'book-jacket-fallback')}`
            : renderJacketHTML(book, '')
        }
      </div>
      <div>
        <p class="quickview-meta">${escapeHTML(book.category)} &middot; ${escapeHTML(book.binding)}</p>
        <h2 id="quickview-title" class="quickview-title">${escapeHTML(book.title)}</h2>
        <p class="quickview-author">by ${escapeHTML(book.author)}</p>
        <p class="quickview-price tabular-nums">${formatPKR(book.price)}</p>
        <p class="quickview-synopsis">${escapeHTML(book.synopsis)}</p>
        <p class="quickview-specs tabular-nums">
          ${escapeHTML(book.imprint)} &middot; ${book.pages} pages &middot; ISBN ${escapeHTML(book.isbn)}
        </p>
        <button type="button" class="btn btn-primary" data-modal-add="${escapeHTML(book.id)}">
          Add to Cart &mdash; ${formatPKR(book.price)}
        </button>
      </div>
    `;

    quickviewBackdrop.hidden = false;
    quickviewModal.hidden = false;
    quickviewCloseBtn.focus();
  }

  function closeQuickView() {
    if (quickviewBackdrop) quickviewBackdrop.hidden = true;
    if (quickviewModal) quickviewModal.hidden = true;
  }

  function initQuickView() {
    if (quickviewCloseBtn) quickviewCloseBtn.addEventListener('click', closeQuickView);
    if (quickviewBackdrop) quickviewBackdrop.addEventListener('click', closeQuickView);

    if (quickviewContent) {
      quickviewContent.addEventListener('click', function (event) {
        const addBtn = event.target.closest('[data-modal-add]');
        if (!addBtn) return;
        const bookId = addBtn.getAttribute('data-modal-add');
        addToCart(bookId);
        closeQuickView();
        openCartDrawer();
      });
    }
  }

  // ========================================================================
  // Shopping Cart & Cash on Delivery Checkout
  // ========================================================================

  function getCartTotals() {
    let itemCount = 0;
    let subtotal = 0;

    state.cart.forEach(function (entry) {
      const book = BOOKS.find(function (b) {
        return b.id === entry.id;
      });
      if (book) {
        itemCount += entry.qty;
        subtotal += book.price * entry.qty;
      }
    });

    const delivery =
      subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
    const total = subtotal + delivery;

    return { itemCount: itemCount, subtotal: subtotal, delivery: delivery, total: total };
  }

  function persistCart() {
    saveStorage(CART_STORAGE_KEY, state.cart);
  }

  function addToCart(bookId, triggerBtn) {
    const book = BOOKS.find(function (b) {
      return b.id === bookId;
    });
    if (!book) return;

    const existing = state.cart.find(function (item) {
      return item.id === bookId;
    });

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: bookId, qty: 1 });
    }

    persistCart();
    renderCart();
    showToast('Added "' + book.title + '" to cart');

    if (triggerBtn) {
      triggerBtn.textContent = 'Added \u2713';
      triggerBtn.classList.add('is-added');
      window.setTimeout(function () {
        triggerBtn.textContent = 'Add to Cart';
        triggerBtn.classList.remove('is-added');
      }, 1000);
    }
  }

  function updateCartQuantity(bookId, delta) {
    const idx = state.cart.findIndex(function (item) {
      return item.id === bookId;
    });
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }

    persistCart();
    renderCart();
  }

  function removeFromCart(bookId) {
    state.cart = state.cart.filter(function (item) {
      return item.id !== bookId;
    });
    persistCart();
    renderCart();
  }

  function setCartViewMode(mode) {
    state.checkoutMode = mode;
    if (cartItemsView) cartItemsView.hidden = mode !== 'cart';
    if (codCheckoutForm) codCheckoutForm.hidden = mode !== 'cod';
    if (codReceiptView) codReceiptView.hidden = mode !== 'receipt';

    const totals = getCartTotals();
    if (cartFooter) {
      cartFooter.hidden = mode !== 'cart' || totals.itemCount === 0;
    }
  }

  function renderCart() {
    const totals = getCartTotals();

    if (cartCountEl) {
      cartCountEl.textContent = String(totals.itemCount);
    }

    // Shipping meter & note
    const progress = Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    if (shippingMeterFill) {
      shippingMeterFill.style.width = progress + '%';
    }

    if (cartShippingNote) {
      if (totals.subtotal === 0) {
        cartShippingNote.textContent = 'Free nationwide delivery on orders above PKR 3,500';
      } else if (totals.subtotal >= FREE_SHIPPING_THRESHOLD) {
        cartShippingNote.textContent = 'Free nationwide courier delivery unlocked';
      } else {
        const remaining = FREE_SHIPPING_THRESHOLD - totals.subtotal;
        cartShippingNote.textContent =
          'Add ' + formatPKR(remaining) + ' more for free nationwide delivery';
      }
    }

    if (cartSubtotalEl) cartSubtotalEl.textContent = formatPKR(totals.subtotal);
    if (cartDeliveryEl) {
      cartDeliveryEl.textContent =
        totals.subtotal === 0 ? 'PKR 0' : totals.delivery === 0 ? 'Free' : formatPKR(totals.delivery);
    }
    if (cartTotalEl) cartTotalEl.textContent = formatPKR(totals.total);

    if (cartItemsList && cartEmptyView) {
      if (state.cart.length === 0) {
        cartItemsList.innerHTML = '';
        cartEmptyView.hidden = false;
      } else {
        cartEmptyView.hidden = true;
        cartItemsList.innerHTML = state.cart
          .map(function (entry) {
            const book = BOOKS.find(function (b) {
              return b.id === entry.id;
            });
            if (!book) return '';

            const lineTotal = book.price * entry.qty;
            return `
              <div class="cart-item">
                <div class="cart-item-thumb ${book.coverImage ? '' : escapeHTML(book.jacketTheme)}">
                  ${
                    book.coverImage
                      ? `<img src="${escapeHTML(book.coverImage)}" alt="${escapeHTML(book.title)}" referrerpolicy="no-referrer" />`
                      : `<span>${escapeHTML(book.title)}</span>`
                  }
                </div>
                <div class="cart-item-info">
                  <div class="cart-item-top">
                    <h3 class="cart-item-title">${escapeHTML(book.title)}</h3>
                    <button
                      type="button"
                      class="cart-remove-btn"
                      data-remove-item="${escapeHTML(book.id)}"
                      aria-label="Remove ${escapeHTML(book.title)}"
                    >
                      Remove
                    </button>
                  </div>
                  <p class="cart-item-author">${escapeHTML(book.author)}</p>
                  <div class="cart-item-bottom">
                    <div class="qty-stepper" aria-label="Quantity for ${escapeHTML(book.title)}">
                      <button
                        type="button"
                        class="qty-btn"
                        data-qty-dec="${escapeHTML(book.id)}"
                        aria-label="Decrease quantity"
                      >
                        &minus;
                      </button>
                      <span class="qty-value tabular-nums">${entry.qty}</span>
                      <button
                        type="button"
                        class="qty-btn"
                        data-qty-inc="${escapeHTML(book.id)}"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span class="cart-item-line-price tabular-nums">${formatPKR(lineTotal)}</span>
                  </div>
                </div>
              </div>
            `;
          })
          .join('');
      }
    }

    if (state.checkoutMode === 'cart' && cartFooter) {
      cartFooter.hidden = totals.itemCount === 0;
    }
  }

  function openCartDrawer() {
    if (!cartDrawer || !cartBackdrop || !cartOpenBtn) return;
    if (state.checkoutMode === 'receipt' && state.cart.length > 0) {
      setCartViewMode('cart');
    } else if (state.checkoutMode === 'cod' && state.cart.length === 0) {
      setCartViewMode('cart');
    }
    cartBackdrop.hidden = false;
    cartDrawer.hidden = false;
    cartOpenBtn.setAttribute('aria-expanded', 'true');
    cartCloseBtn.focus();
  }

  function closeCartDrawer() {
    if (!cartDrawer || !cartBackdrop || !cartOpenBtn) return;
    cartBackdrop.hidden = true;
    cartDrawer.hidden = true;
    cartOpenBtn.setAttribute('aria-expanded', 'false');
    if (state.checkoutMode === 'receipt') {
      setCartViewMode('cart');
    }
  }

  function initCartDrawer() {
    if (cartOpenBtn) cartOpenBtn.addEventListener('click', openCartDrawer);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);

    if (cartBrowseBtn) {
      cartBrowseBtn.addEventListener('click', function () {
        closeCartDrawer();
        const shopEl = document.getElementById('shop');
        if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (cartItemsList) {
      cartItemsList.addEventListener('click', function (event) {
        const inc = event.target.closest('[data-qty-inc]');
        if (inc) {
          updateCartQuantity(inc.getAttribute('data-qty-inc'), 1);
          return;
        }
        const dec = event.target.closest('[data-qty-dec]');
        if (dec) {
          updateCartQuantity(dec.getAttribute('data-qty-dec'), -1);
          return;
        }
        const rem = event.target.closest('[data-remove-item]');
        if (rem) {
          removeFromCart(rem.getAttribute('data-remove-item'));
        }
      });
    }

    if (proceedCodBtn) {
      proceedCodBtn.addEventListener('click', function () {
        if (codErrorMsg) codErrorMsg.hidden = true;
        setCartViewMode('cod');
      });
    }

    if (codBackBtn) {
      codBackBtn.addEventListener('click', function () {
        setCartViewMode('cart');
      });
    }

    if (codCheckoutForm) {
      codCheckoutForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const fullName = document.getElementById('cod-name').value.trim();
        const phone = document.getElementById('cod-phone').value.trim();
        const city = document.getElementById('cod-city').value.trim();
        const address = document.getElementById('cod-address').value.trim();

        if (!fullName || !phone || !city || !address) {
          if (codErrorMsg) {
            codErrorMsg.textContent = 'Please complete all Cash on Delivery delivery fields.';
            codErrorMsg.hidden = false;
          }
          return;
        }

        const totals = getCartTotals();
        const orderNumber = 'BH-' + Math.floor(1000 + Math.random() * 9000);
        const orderItems = state.cart
          .map(function (entry) {
            const book = BOOKS.find(function (b) {
              return b.id === entry.id;
            });
            return book
              ? { id: book.id, title: book.title, qty: entry.qty, unitPrice: book.price }
              : null;
          })
          .filter(Boolean);

        const orderRecord = {
          orderId: orderNumber,
          createdAt: new Date().toISOString(),
          customer: { fullName: fullName, phone: phone, city: city, address: address },
          items: orderItems,
          subtotal: totals.subtotal,
          delivery: totals.delivery,
          total: totals.total,
          paymentMethod: 'Cash on Delivery'
        };

        const existingOrders = loadStorage(ORDERS_STORAGE_KEY, []);
        existingOrders.unshift(orderRecord);
        saveStorage(ORDERS_STORAGE_KEY, existingOrders);

        if (receiptOrderId) receiptOrderId.textContent = 'Order #' + orderNumber;
        if (receiptSummaryBox) {
          receiptSummaryBox.innerHTML = `
            <div class="receipt-row"><span>Recipient</span><strong>${escapeHTML(fullName)}</strong></div>
            <div class="receipt-row"><span>City</span><span>${escapeHTML(city)}</span></div>
            <div class="receipt-row"><span>Mobile</span><span class="tabular-nums">${escapeHTML(phone)}</span></div>
            <div class="receipt-divider"></div>
            ${orderItems
              .map(function (it) {
                return `<div class="receipt-row"><span>${escapeHTML(it.title)} &times; ${it.qty}</span><span class="tabular-nums">${formatPKR(it.unitPrice * it.qty)}</span></div>`;
              })
              .join('')}
            <div class="receipt-divider"></div>
            <div class="receipt-row"><span>Delivery</span><span class="tabular-nums">${totals.delivery === 0 ? 'Free' : formatPKR(totals.delivery)}</span></div>
            <div class="receipt-row"><strong>Payable on Delivery</strong><strong class="tabular-nums">${formatPKR(totals.total)}</strong></div>
          `;
        }

        state.cart = [];
        persistCart();
        codCheckoutForm.reset();
        renderCart();
        setCartViewMode('receipt');
        showToast('Order #' + orderNumber + ' confirmed for Cash on Delivery');
      });
    }

    if (receiptDoneBtn) {
      receiptDoneBtn.addEventListener('click', closeCartDrawer);
    }
  }

  // ========================================================================
  // Contact Form
  // ========================================================================

  function initContactForm() {
    if (!contactForm || !contactFeedback) return;

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !email.includes('@') || !message) {
        contactFeedback.textContent = 'Please provide your name, a valid email address, and your message.';
        contactFeedback.classList.add('is-error');
        contactFeedback.hidden = false;
        return;
      }

      const inquiries = loadStorage(INQUIRIES_STORAGE_KEY, []);
      inquiries.unshift({
        name: name,
        email: email,
        subject: subject,
        message: message,
        createdAt: new Date().toISOString()
      });
      saveStorage(INQUIRIES_STORAGE_KEY, inquiries);

      contactFeedback.classList.remove('is-error');
      contactFeedback.textContent =
        'Thank you, ' + name + '. Your inquiry has been recorded by our Lahore support desk.';
      contactFeedback.hidden = false;
      contactForm.reset();
    });
  }

  // ========================================================================
  // Global Escape Key Handler & Boot
  // ========================================================================

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (quickviewModal && !quickviewModal.hidden) {
        closeQuickView();
      } else if (cartDrawer && !cartDrawer.hidden) {
        closeCartDrawer();
      } else if (mobileNavPanel && !mobileNavPanel.hidden) {
        setMobileMenuOpen(false);
      }
    }
  });

  function init() {
    initNoticeBar();
    initNavigation();
    renderCategoryCards();
    renderCatalog();
    initCatalogControls();
    initQuickView();
    initCartDrawer();
    initContactForm();
    renderCart();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
