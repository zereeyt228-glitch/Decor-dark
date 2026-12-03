/* ==========================================================================
   АР Декор — Interactive Behaviors (Header, Search, Filters, Lightbox, Calc)
   ========================================================================== */

(function () {
  const SEARCH_ITEMS = [
    {
      title: 'Велюр — декоративная краска с эффектом бархата',
      meta: 'Интерьер • 1, 5, 20 кг',
      href: 'materials/velyur.html',
      img: 'assets/img/mat-velyur.png',
      keywords: 'велюр velluto бархат пристаривание интерьер'
    },
    {
      title: 'Марсель — марокканская декоративная штукатурка',
      meta: 'Интерьер • 1.5, 3, 7, 25 кг',
      href: 'materials/marsel.html',
      img: 'assets/img/mat-marsel.png',
      keywords: 'марсель марокко марокканская мраморная мука акриловая'
    },
    {
      title: 'Шифон — перламутровая декоративная краска (мокрый шёлк)',
      meta: 'Интерьер • 1, 5, 10 кг',
      href: 'materials/shifon.html',
      img: 'assets/img/mat-shifon.png',
      keywords: 'шифон перламутр муар шёлк шелк серебро золото'
    },
    {
      title: 'Vortex — перламутровая краска с песком',
      meta: 'Интерьер • 0.5, 1.5, 7 кг',
      href: 'materials/vortex.html',
      img: 'assets/img/mat-vortex.png',
      keywords: 'vortex песок дюны вихри кварц перламутр чароит'
    },
    {
      title: 'Кракелюр фасад — штукатурка с эффектом трещин',
      meta: 'Интерьер и фасад • 3, 7, 25 кг',
      href: 'materials/krakelyur.html',
      img: 'assets/img/mat-krakelyur.png',
      keywords: 'кракелюр трещины старина фасад экстерьер'
    },
    {
      title: 'Марокко Платре — пастообразная фактурная штукатурка',
      meta: 'Интерьер • 1.5, 7, 25 кг',
      href: 'materials/platre.html',
      img: 'assets/img/mat-platre.png',
      keywords: 'платре марокко драпе ардезия камень ткань дерево'
    },
    {
      title: 'Минерал — структурная штукатурка под камень',
      meta: 'Интерьер и фасад • 3, 7, 25 кг',
      href: 'materials/mineral.html',
      img: 'assets/img/mat-mineral.png',
      keywords: 'минерал камень фракция рельеф фасад'
    },
    {
      title: 'Фиброкамень — текстурная штукатурка с фиброволокном',
      meta: 'Интерьер и фасад • 3, 7, 25 кг',
      href: 'materials/fibrokamen.html',
      img: 'assets/img/mat-fibrokamen.png',
      keywords: 'фиброкамень фиброволокно прованс фасад'
    },
    {
      title: 'Nebbia — перламутровая краска с эффектом бархата',
      meta: 'Интерьер • 1, 6, 10 кг',
      href: 'materials/nebbia.html',
      img: 'assets/img/mat-nebbia.jpg',
      keywords: 'nebbia бархат туман перламутр ангелит'
    },
    {
      title: 'Травертино — декоративная штукатурка под камень травертин',
      meta: 'Интерьер и фасад • 3, 7, 25 кг',
      href: 'materials/travertino.html',
      img: 'assets/img/mat-travertino.png',
      keywords: 'травертино травертин камень фасад сграффито'
    },
    {
      title: 'О покрытиях: свойства и подготовка стен',
      meta: 'Что такое декоративная штукатурка',
      href: 'about.html',
      img: 'assets/img/mat-travertino.png',
      keywords: 'о покрытиях свойства подготовка стен грунтовка обои штукатурка'
    },
    {
      title: 'Контакты студии «АР Декор» и ВКонтакте',
      meta: 'Приморский бульвар 72 • телефоны и карта',
      href: 'contacts.html',
      img: 'assets/img/interior-clock-art.png',
      keywords: 'контакты адрес телефон карта приморский вк вконтакте'
    },
    {
      title: 'Галерея работ, выкрасы и альбом «Мои работы»',
      meta: 'Примеры декоративок и группа ВК',
      href: 'gallery.html',
      img: 'assets/img/work-samples-wall.jpg',
      keywords: 'галерея фото работы художники образцы логотип вк'
    },
    {
      title: 'Навигация по сайту и карта разделов',
      meta: 'Все страницы и материалы студии',
      href: 'sitemap.html',
      img: 'assets/img/interior-clock-art.png',
      keywords: 'навигация карта сайта все страницы'
    },
    {
      title: 'Политика конфиденциальности',
      meta: 'Правовая информация ar-decortlt.ru',
      href: 'privacy-policy.html',
      img: 'assets/img/studio-facade.jpg',
      keywords: 'политика конфиденциальности куки данные'
    }
  ];

  // Determine relative path prefix for pages inside /materials/
  const basePrefix = document.documentElement.dataset.base || '';

  // 1. Sticky slim header
  const headerWrap = document.querySelector('.site-header-wrapper');
  if (headerWrap) {
    const onScroll = () => {
      headerWrap.classList.toggle('is-slim', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mega Menu & Mobile Drawer
  const megaBtn = document.querySelector('[data-mega-trigger]');
  const megaMenu = document.querySelector('[data-mega-menu]');
  const backdrop = document.querySelector('[data-backdrop]');
  const mobileBtn = document.querySelector('[data-mobile-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');

  function closeMenus() {
    if (megaMenu) megaMenu.classList.remove('is-open');
    if (megaBtn) megaBtn.setAttribute('aria-expanded', 'false');
    if (backdrop) backdrop.classList.remove('is-open');
    if (mobileDrawer) mobileDrawer.classList.remove('is-open');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
  }

  if (megaBtn && megaMenu) {
    megaBtn.addEventListener('click', () => {
      const opening = !megaMenu.classList.contains('is-open');
      closeMenus();
      if (opening) {
        megaMenu.classList.add('is-open');
        megaBtn.setAttribute('aria-expanded', 'true');
        if (backdrop) backdrop.classList.add('is-open');
      }
    });
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const opening = !mobileDrawer.classList.contains('is-open');
      closeMenus();
      if (opening) {
        mobileDrawer.classList.add('is-open');
        mobileBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeMenus);
  }

  // 3. Search Overlay
  const searchOpenBtns = document.querySelectorAll('[data-search-open]');
  const searchOverlay = document.querySelector('[data-search-overlay]');
  const searchCloseBtn = document.querySelector('[data-search-close]');
  const searchInput = document.querySelector('[data-search-input]');
  const searchResults = document.querySelector('[data-search-results]');

  function safeHref(relPath) {
    if (!relPath || /^(?:javascript|data|vbscript):/i.test(relPath)) return '#';
    return basePrefix + relPath;
  }

  function renderSearch(query) {
    if (!searchResults) return;
    const q = (query || '').trim().toLowerCase();
    const matched = q
      ? SEARCH_ITEMS.filter((item) =>
          (item.title + ' ' + item.meta + ' ' + item.keywords).toLowerCase().includes(q)
        )
      : SEARCH_ITEMS.slice(0, 8);

    searchResults.replaceChildren();

    if (!matched.length) {
      const emptyMsg = document.createElement('p');
      emptyMsg.className = 'body-large';
      emptyMsg.textContent =
        'По запросу «' +
        q +
        '» ничего не найдено. Попробуйте: Травертино, Велюр, Шифон, Марсель или Кракелюр.';
      searchResults.appendChild(emptyMsg);
      return;
    }

    const frag = document.createDocumentFragment();
    matched.forEach((item) => {
      const card = document.createElement('a');
      card.className = 'search-result-card';
      card.href = safeHref(item.href);

      const img = document.createElement('img');
      img.src = safeHref(item.img);
      img.alt = item.title;
      img.loading = 'lazy';

      const textWrap = document.createElement('div');
      const titleEl = document.createElement('div');
      titleEl.style.fontWeight = '600';
      titleEl.style.marginBottom = '0.2rem';
      titleEl.textContent = item.title;

      const metaEl = document.createElement('div');
      metaEl.style.fontSize = '0.82rem';
      metaEl.style.color = '#404f53';
      metaEl.textContent = item.meta;

      textWrap.append(titleEl, metaEl);
      card.append(img, textWrap);
      frag.appendChild(card);
    });
    searchResults.appendChild(frag);
  }

  if (searchOverlay) {
    searchOpenBtns.forEach((btn) =>
      btn.addEventListener('click', () => {
        closeMenus();
        searchOverlay.classList.add('is-open');
        renderSearch('');
        if (searchInput) setTimeout(() => searchInput.focus(), 50);
      })
    );
    if (searchCloseBtn) {
      searchCloseBtn.addEventListener('click', () => searchOverlay.classList.remove('is-open'));
    }
    if (searchInput) {
      searchInput.addEventListener('input', (e) => renderSearch(e.target.value));
    }
  }

  // 4. Filter Pills (Catalog & Gallery)
  document.querySelectorAll('[data-filter-group]').forEach((group) => {
    const buttons = group.querySelectorAll('[data-filter]');
    const targetSel = group.dataset.filterGroup;
    const cards = document.querySelectorAll(`${targetSel} [data-category]`);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.filter;
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        cards.forEach((card) => {
          const cats = (card.dataset.category || '').split(' ');
          card.style.display = val === 'all' || cats.includes(val) ? '' : 'none';
        });
      });
    });
  });

  // 5. Lightbox for Gallery & Showcase Photos
  const lightbox = document.querySelector('[data-lightbox]');
  const lbImg = lightbox ? lightbox.querySelector('[data-lightbox-img]') : null;
  const lbCap = lightbox ? lightbox.querySelector('[data-lightbox-caption]') : null;
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  let activeLbIndex = 0;

  function openLightbox(idx) {
    if (!lightbox || !triggers.length) return;
    activeLbIndex = (idx + triggers.length) % triggers.length;
    const el = triggers[activeLbIndex];
    lbImg.src = el.dataset.lightboxSrc;
    lbImg.alt = el.dataset.lightboxCaption || '';
    lbCap.textContent = el.dataset.lightboxCaption || '';
    lightbox.classList.add('is-open');
  }

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('is-open');
  }

  if (lightbox && triggers.length) {
    triggers.forEach((el, idx) => {
      el.addEventListener('click', () => openLightbox(idx));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });
    const prevBtn = lightbox.querySelector('[data-lightbox-prev]');
    const nextBtn = lightbox.querySelector('[data-lightbox-next]');
    const closeBtn = lightbox.querySelector('[data-lightbox-close]');
    if (prevBtn) prevBtn.addEventListener('click', () => openLightbox(activeLbIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => openLightbox(activeLbIndex + 1));
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Global ESC & Lightbox Arrows
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenus();
      if (searchOverlay) searchOverlay.classList.remove('is-open');
      closeLightbox();
    } else if (lightbox && lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') openLightbox(activeLbIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(activeLbIndex + 1);
    }
  });

  // 6. Informational Material Consumption Helper (on Material Detail Pages)
  const calcAreaInput = document.querySelector('[data-calc-area]');
  const calcOutput = document.querySelector('[data-calc-output]');
  if (calcAreaInput && calcOutput) {
    let items = [];
    try {
      items = JSON.parse(calcOutput.dataset.calcRates || '[]');
    } catch (_) {
      items = [];
    }
    const updateCalc = () => {
      const area = Math.max(0, parseFloat(calcAreaInput.value) || 0);
      calcOutput.replaceChildren();
      if (!area || !items.length) {
        const hint = document.createElement('span');
        hint.textContent =
          'Введите площадь поверхности (м²), чтобы увидеть ориентировочный расход по нормам материала.';
        calcOutput.appendChild(hint);
        return;
      }
      const frag = document.createDocumentFragment();
      items.forEach((row) => {
        const minNum = Number(row.min) || 0;
        const maxNum = Number(row.max) || 0;
        const minKg = (area * minNum).toFixed(1);
        const maxKg = (area * maxNum).toFixed(1);

        const line = document.createElement('div');
        const nameEl = document.createElement('strong');
        nameEl.textContent = String(row.name || '') + ':';
        const valText = document.createTextNode(' от ' + minKg + ' до ' + maxKg + ' кг ');
        const normEl = document.createElement('span');
        normEl.style.color = '#404f53';
        normEl.textContent = '(норма ' + minNum + '–' + maxNum + ' кг/м²)';

        line.append(nameEl, valText, normEl);
        frag.appendChild(line);
      });
      calcOutput.appendChild(frag);
    };
    calcAreaInput.addEventListener('input', updateCalc);
    updateCalc();
  }

  // 7. Behr-style White-Screen Intro Animation (Center Card Stack -> Spread to Sides)
  const introStage = document.getElementById('intro-stage');
  if (introStage) {
    const rootEl = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = Array.from(introStage.querySelectorAll('[data-intro-card]'));

    const finishIntro = () => {
      rootEl.classList.remove('intro-pending', 'intro-revealing', 'intro-tiles-ready');
      introStage.classList.add('is-done');
    };

    if (reducedMotion || !cards.length) {
      finishIntro();
    } else {
      // Step 1: Stack cards one on top of another in the center of the white screen
      cards.forEach((card, i) => {
        setTimeout(() => {
          card.classList.add('is-stacked');
        }, 60 + i * 130);
      });

      // Step 2: Fan / spread cards out to the left & right sides (matching Hero tiles on desktop)
      setTimeout(() => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const cx = vw / 2;
        const cy = vh / 2;

        cards.forEach((card, i) => {
          card.classList.add('is-spreading');
          const target = document.querySelector(`[data-intro-target="${i}"]`);
          const cardRect = card.getBoundingClientRect();

          if (target) {
            const tRect = target.getBoundingClientRect();
            if (tRect.width > 0 && tRect.height > 0 && vw >= 1024 && tRect.bottom > 0 && tRect.top < vh) {
              const tx = tRect.left + tRect.width / 2 - cx;
              const ty = tRect.top + tRect.height / 2 - cy;
              const sx = tRect.width / Math.max(1, card.offsetWidth);
              const sy = tRect.height / Math.max(1, card.offsetHeight);
              const scale = Math.min(sx, sy);
              card.style.transform = `translate3d(calc(-50% + ${tx}px), calc(-50% + ${ty}px), 0) scale(${scale}) rotate(0deg)`;
              return;
            }
          }

          // Fallback / mobile / 5th center card: spread cleanly outward to left/right edges
          if (i === 4) {
            card.style.transform = 'translate3d(-50%, -62%, 0) scale(1.12) rotate(0deg)';
            card.style.opacity = '0';
          } else {
            const dir = i % 2 === 0 ? -1 : 1;
            const spreadX = dir * Math.max(vw * 0.44, 220);
            const spreadY = i < 2 ? -vh * 0.14 : vh * 0.16;
            card.style.transform = `translate3d(calc(-50% + ${spreadX}px), calc(-50% + ${spreadY}px), 0) scale(0.72) rotate(${dir * 10}deg)`;
            card.style.opacity = '0';
          }
        });

        // Step 3: Fade out white backdrop and reveal the main website smoothly
        setTimeout(() => {
          introStage.classList.add('is-fading');
          rootEl.classList.add('intro-revealing');
        }, 220);

        // Step 4: Settle landed side tiles and remove overlay
        setTimeout(() => {
          rootEl.classList.add('intro-tiles-ready');
          cards.forEach((c) => c.classList.add('is-settled'));
        }, 880);

        setTimeout(finishIntro, 1250);
      }, 1150);

      // Hard safety timeout so the screen can never stay hidden
      setTimeout(finishIntro, 3200);
    }
  }

  // 8. Behr-style Sticky Overlapping Showcase Cards on Scroll
  const stackSlides = Array.from(document.querySelectorAll('.feature-slide'));
  if (stackSlides.length > 1) {
    const updateStackScroll = () => {
      if (window.innerWidth < 1024) {
        stackSlides.forEach((s) => s.style.removeProperty('--stack-reveal'));
        return;
      }
      for (let i = 0; i < stackSlides.length - 1; i++) {
        const curr = stackSlides[i];
        const next = stackSlides[i + 1];
        const currRect = curr.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const overlapSpan = Math.max(200, currRect.height * 0.85);
        const dist = nextRect.top - currRect.top;
        const progress = Math.min(1, Math.max(0, dist / overlapSpan));
        curr.style.setProperty('--stack-reveal', progress.toFixed(3));
      }
    };
    window.addEventListener('scroll', updateStackScroll, { passive: true });
    window.addEventListener('resize', updateStackScroll, { passive: true });
    updateStackScroll();
  }
})();
