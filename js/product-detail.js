(() => {
  const catalog = window.paperPressProductCatalog || {};
  const root = document.querySelector('[data-product-key]');
  if (!root) return;

  const [categoryKey, productSlug] = root.dataset.productKey.split('/');
  const category = catalog[categoryKey];
  const product = category?.products.find((item) => item[0] === productSlug);
  if (!category || !product) {
    root.innerHTML = '<main class="pd-not-found"><h1>Product not found</h1><a href="../../categories.html">Browse all categories</a></main>';
    return;
  }

  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const [slug, itemName, summary] = product;
  const params = new URLSearchParams(window.location.search);
  const variant = params.get('variant');
  const galleryRef = params.get('gallery')?.match(/^(\d+)-(\d+)$/);
  const galleryItem = galleryRef && window.paperPressProductGalleryData?.[slug]?.[Number(galleryRef[1])]?.items?.[Number(galleryRef[2])];
  const name = galleryItem?.name || (variant ? `${variant.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')} ${itemName}` : itemName);
  const rootPath = root.dataset.rootPath || '../../';
  const productImage = galleryItem ? { local: galleryItem.local, primary: galleryItem.image || '', remote: galleryItem.image || (galleryItem.source ? `https://spog-api.spogprint.com${galleryItem.source}` : '') } : window.paperPressProductVariantImages?.[`${categoryKey}/${slug}/${variant}`] || window.paperPressProductImages?.[`${categoryKey}/${slug}`] || { remote: `${rootPath}img/${encodeURIComponent(category.image)}`, local: category.image };
  const sourceGroups = window.paperPressProductGalleryData?.[slug] || [];
  const selectedGroup = galleryRef ? sourceGroups[Number(galleryRef[1])] : null;
  const selectedGroupItems = selectedGroup?.items || [];
  const sameGroupViews = selectedGroup ? (selectedGroup.mode === 'gallery' && selectedGroupItems.length > 1 ? selectedGroupItems : [galleryItem].filter(Boolean)) : [];
  const categoryViews = galleryRef ? [] : sourceGroups.flatMap((group) => group.items || []);
  const imageHashes = window.paperPressProductImageHashes || {};
  const galleryImages = [productImage, ...(sameGroupViews.length ? sameGroupViews : categoryViews)]
    .filter((image, index, all) => image?.local && all.findIndex((candidate) => candidate?.local === image.local || (imageHashes[candidate?.local] && imageHashes[candidate.local] === imageHashes[image.local])) === index)
    .slice(0, 5);
  const categoryGroups = Object.entries(catalog);
  const productHref = (key, item) => `${rootPath}products/${key}/${item[0]}.html`;
  const navGroups = categoryGroups.map(([key, group]) => `<div class="product-nav-group"><a href="${rootPath}products/${key}/index.html">${esc(group.menu)} <i class="product-nav-caret" aria-hidden="true"></i></a><div class="product-nav-menu"><div class="product-menu-heading"><strong>${esc(group.label)}</strong><small>${esc(group.short)}</small></div>${group.products.map((item) => `<a href="${productHref(key, item)}">${esc(item[1])}</a>`).join('')}</div></div>`).join('');

  document.title = `${name} printing in Ajman, UAE | EDENDAY`;
  const seoDescription = `${summary} Custom print by EDENDAY Branding & Advertising in Ajman, delivered across the UAE.`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', seoDescription);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', seoDescription);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', document.title);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', seoDescription);

  const header = `<div class="announcement"><span>Ajman made, UAE delivered</span><span>Premium print, thoughtfully produced -&gt;</span></div><header class="site-header"><a class="brand" href="${rootPath}index.html" aria-label="EDENDAY BRANDING &amp; ADVERTISING home"><img class="brand-logo" src="${rootPath}img/Logo.png" alt="EDENDAY BRANDING &amp; ADVERTISING"></a><a class="mobile-header-quote" href="${rootPath}contact.html">Get a Quote</a><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false"></button><nav class="main-nav" aria-label="Main navigation"><a href="${rootPath}index.html">Home</a><a href="${rootPath}about.html">About us</a><div class="nav-dropdown"><a href="${rootPath}categories.html">Services <span class="nav-caret">&#8964;</span></a><div class="nav-submenu"><a href="${rootPath}products/books/index.html">Print &amp; publications</a><a href="${rootPath}products/packaging/index.html">Packaging &amp; labels</a><a href="${rootPath}products/invitations/index.html">Invitations &amp; gifts</a></div></div><a href="${rootPath}work.html">Projects</a><a href="${rootPath}contact.html">Contact us</a><div class="nav-dropdown all-categories-dropdown"><a class="all-categories-button" href="${rootPath}categories.html" aria-haspopup="true"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="12" y="2" width="6" height="6" rx="1"/><rect x="2" y="12" width="6" height="6" rx="1"/><rect x="12" y="12" width="6" height="6" rx="1"/></svg><span>All Categories</span><i class="all-categories-caret" aria-hidden="true"></i></a><div class="nav-submenu all-categories-menu">${categoryGroups.map(([key, group]) => `<a href="${rootPath}products/${key}/index.html">${esc(group.label)}</a>`).join('')}</div></div></nav><div class="locale-indicator" aria-label="United Arab Emirates"><span class="uae-flag" aria-hidden="true"></span><span>UAE</span></div><a class="button button-dark header-cta" href="${rootPath}contact.html">Get a quote</a></header><nav class="product-nav" aria-label="Product categories"><a class="product-nav-home" href="${rootPath}categories.html">Products</a>${navGroups}<a class="product-nav-event" href="${rootPath}event-coordination.html">Event Coordination</a></nav>`;

  const related = category.products.filter((item) => item[0] !== slug).slice(0, 4);
  const relatedMarkup = related.map((item, index) => `<a class="pd-related-card" href="${productHref(categoryKey, item)}"><span>${String(index + 1).padStart(2, '0')} / ${esc(category.short)}</span><strong>${esc(item[1])}</strong><i aria-hidden="true">-&gt;</i></a>`).join('');
  const thumbMarkup = galleryImages.map((view, index) => { const remote = view.image || view.remote || (view.source ? `https://spog-api.spogprint.com${view.source}` : ''); const local = `${rootPath}img/${view.local}`; return `<button class="pd-gallery-thumb${index === 0 ? ' is-active' : ''}" type="button" data-view="${index}" data-local="${remote || local}" data-fallback="${local}" data-label="${esc(view.name || galleryItem?.name || itemName)}" aria-label="View ${index + 1} of ${galleryImages.length} ${esc(view.name || galleryItem?.name || itemName)} images"><img src="${remote || local}"${remote ? ` data-fallback="${local}" onerror="this.onerror=null;this.src=this.dataset.fallback"` : ''} alt=""></button>`; }).join('');
  const promoItems = [
    { title: 'Made to fit your brief', copy: 'Choose the format, materials and finish with our team.' },
    { title: 'Proofed before production', copy: 'Review your artwork and approve the details before print.' },
    { title: 'Delivery across the UAE', copy: 'Thoughtful production, with delivery arranged for your location.' }
  ];
  const promoMarkup = promoItems.map((promo, index) => {
    const visual = galleryImages[index % galleryImages.length] || productImage;
    return `<a class="pd-promo-card${index === 0 ? ' is-active' : ''}" href="${rootPath}contact.html" aria-hidden="${index === 0 ? 'false' : 'true'}"><img src="${rootPath}img/${visual.local}" alt=""><span class="pd-promo-label">STUDIO NOTE / 0${index + 1}</span><span class="pd-promo-copy"><b>${esc(promo.title)}</b><small>${esc(promo.copy)}</small></span><span class="pd-promo-mark" aria-hidden="true">&#8599;</span></a>`;
  }).join('');
  const ratingData = window.paperPressProductRatings?.[`${categoryKey}/${slug}`];
  const sourceReviews = Array.isArray(ratingData?.reviews) ? ratingData.reviews : [];
  const reviewScores = sourceReviews.map((review) => Number(review?.rating ?? review?.stars)).filter((score) => Number.isFinite(score) && score >= 1 && score <= 5);
  const providedAverage = ratingData?.average == null ? NaN : Number(ratingData.average);
  const providedCount = ratingData?.count == null ? NaN : Number(ratingData.count);
  const ratingAverage = Number.isFinite(providedAverage) && providedAverage >= 0 && providedAverage <= 5
    ? providedAverage
    : reviewScores.length ? reviewScores.reduce((sum, score) => sum + score, 0) / reviewScores.length : NaN;
  const ratingCount = Number.isFinite(providedCount) && providedCount > 0 ? providedCount : reviewScores.length;
  const rawBreakdown = ratingData?.distribution || ratingData?.breakdown;
  const ratingBreakdown = Array.from({ length: 5 }, (_, index) => 5 - index).map((stars) => {
    const value = Number(Array.isArray(rawBreakdown) ? rawBreakdown.find((entry) => Number(entry?.stars ?? entry?.rating) === stars)?.count : rawBreakdown?.[stars] ?? rawBreakdown?.[`${stars}`]);
    const fromReviews = reviewScores.filter((score) => Math.round(score) === stars).length;
    return { stars, count: Number.isFinite(value) && value >= 0 ? value : fromReviews };
  });
  const hasProvidedBreakdown = Array.isArray(rawBreakdown)
    ? rawBreakdown.some((entry) => Number.isFinite(Number(entry?.count)) && Number(entry.count) >= 0)
    : rawBreakdown && Object.keys(rawBreakdown).some((key) => ['1', '2', '3', '4', '5'].includes(key) && Number.isFinite(Number(rawBreakdown[key])) && Number(rawBreakdown[key]) >= 0);
  const hasRatingBreakdown = ratingBreakdown.some((entry) => entry.count > 0) && (hasProvidedBreakdown || reviewScores.length === ratingCount);
  const hasRatingData = Number.isFinite(ratingAverage) && ratingAverage >= 0 && ratingAverage <= 5 && ratingCount > 0;
  const ratingStars = (rating) => Array.from({ length: 5 }, (_, index) => `<span class="${rating >= index + .5 ? 'is-filled' : ''}" aria-hidden="true">&#9733;</span>`).join('');
  const ratingMarkup = hasRatingData
    ? `<div class="pd-rating-card"><div class="pd-rating-overview"><div class="pd-rating-score"><strong>${ratingAverage.toFixed(1)}</strong><span class="pd-rating-score-stars" role="img" aria-label="${ratingAverage.toFixed(1)} out of 5 stars">${ratingStars(ratingAverage)}</span><span class="pd-rating-count">${ratingCount.toLocaleString()} customer ${ratingCount === 1 ? 'review' : 'reviews'}</span></div>${hasRatingBreakdown ? `<div class="pd-rating-breakdown" aria-label="Rating distribution">${ratingBreakdown.map(({ stars, count }) => `<div class="pd-rating-row"><span>${stars} <i aria-hidden="true">&#9733;</i></span><div class="pd-rating-track" role="img" aria-label="${stars} stars: ${count} reviews"><span style="width:${Math.min(100, ratingCount ? count / ratingCount * 100 : 0)}%"></span></div><small>${count}</small></div>`).join('')}</div>` : '<p class="pd-rating-distribution-empty">Star-by-star counts are not available.</p>'}</div><div class="pd-rating-footnote">Ratings from product feedback on file</div></div>`
    : '<div class="pd-rating-card pd-rating-card-empty"><span class="pd-rating-empty-mark" aria-hidden="true">&#9733;</span><div><strong>Ratings are on the way</strong><p>No verified reviews are available for this product yet.</p></div><span class="pd-rating-empty-tag">Awaiting reviews</span></div>';
  const productBenefitMarkup = (category.benefits || []).map((benefit) => `<li>${esc(benefit)}</li>`).join('');
  const faqItems = [
    [`What options are available for ${name.toLowerCase()}?`, `Options depend on the intended use, quantity and artwork. We can discuss available sizes, materials, print coverage and finishing before preparing a quote.`],
    ['Can you help prepare artwork for print?', 'Yes. Share your file or early concept and our team can advise on artwork setup and the next steps for print approval.'],
    ['Can I review a proof before production?', 'We share an artwork proof for your review. Production starts after you approve the final details.'],
    ['Do you deliver across the UAE?', 'Yes. We arrange delivery across the Emirates. Share your delivery location and required date so we can confirm the options for your order.']
  ];

  root.innerHTML = `${header}<main class="pd-main"><nav class="pd-breadcrumb" aria-label="Breadcrumb"><a href="${rootPath}index.html">Home</a><span>/</span><a href="${rootPath}products/${categoryKey}/index.html">${esc(category.label)}</a><span>/</span><span>${esc(name)}</span></nav><section class="pd-hero"><div class="pd-hero-copy"><p class="pd-eyebrow">${esc(category.short)} <i aria-hidden="true">*</i> MADE IN AJMAN</p><h1>${esc(name)}<br><em>made personal.</em></h1><p>${esc(summary)} ${esc(category.intro)}</p><ul><li><b>01</b> Made around your brief</li><li><b>02</b> Carefully finished</li><li><b>03</b> Delivered across the UAE</li></ul><a class="pd-primary-link" href="${rootPath}contact.html">GET A QUOTE <span>-&gt;</span></a></div><div class="pd-hero-visual"><img src="${rootPath}img/${productImage.local}" data-fallback="${productImage.remote}" onerror="this.onerror=null;this.src=this.dataset.fallback" alt="${esc(name)} print example" fetchpriority="high" decoding="async"><div class="pd-visual-glass"><span>MADE FOR YOUR BRAND</span><b>${esc(name)}</b><small>FORMAT / PAPER / FINISH</small></div><div class="pd-visual-index">P&amp;P / ${esc(category.short)}</div></div></section>${relatedMarkup ? `<section class="pd-related"><div class="pd-section-heading"><p class="pd-eyebrow">EXPLORE MORE</p><h2>More from <em>${esc(category.label)}.</em></h2></div><div class="pd-related-grid">${relatedMarkup}</div></section>` : ''}<section class="pd-final-cta"><p class="pd-eyebrow">READY WHEN YOU ARE</p><h2>Let us make your<br><em>${esc(name.toLowerCase())} work.</em></h2><p>Share your idea and we will come back with useful questions, options and a quote for your brief.</p><a class="pd-primary-link" href="${rootPath}contact.html">START A CONVERSATION <span>-&gt;</span></a></section></main><footer class="footer"><div class="footer-main"><div><h4>PRODUCTS</h4>${categoryGroups.map(([key, group]) => `<a href="${rootPath}products/${key}/index.html">${esc(group.label)}</a>`).join('')}</div><div><h4>QUICK LINKS</h4><a href="${rootPath}index.html#home-about">About the studio</a><a href="${rootPath}work.html">Our work</a><a href="${rootPath}process.html">Order process</a><a href="${rootPath}faqs.html">Frequently asked questions</a></div><div><h4>INFORMATION</h4><a href="${rootPath}about.html">Our story</a><a href="${rootPath}catalogues.html">Our catalogues</a><a href="${rootPath}categories.html">Browse all products</a><a href="${rootPath}index.html#home-our-work">Selected projects</a><a href="${rootPath}index.html#order-process">How to order</a></div><div><h4>HELP &amp; SUPPORT</h4><a href="${rootPath}contact.html">Get a quote</a><a href="${rootPath}contact.html">Artwork assistance</a><a href="${rootPath}contact.html">Delivery enquiries</a><a href="mailto:info@edendaybranding.com">Email our team</a></div><div><h4>CONTACT</h4><a href="tel:+971568258470">+971 56 825 8470</a><a href="mailto:info@edendaybranding.com">info@edendaybranding.com,</a> <a href="mailto:sales@edendaybranding.com">sales@edendaybranding.com,</a> <a href="mailto:admin@edendaybranding.com">admin@edendaybranding.com</a><p>Ajman, United Arab Emirates</p></div></div><div class="footer-contact-panel"><div class="footer-panel-brand"><a class="brand brand-footer" href="${rootPath}index.html" aria-label="EDENDAY BRANDING &amp; ADVERTISING home"><img class="brand-logo" src="${rootPath}img/Logo.png" alt="EDENDAY BRANDING &amp; ADVERTISING"></a><p>Good ideas deserve<br>good things to hold.</p><div class="socials"><a href="${rootPath}contact.html" aria-label="Instagram">ig</a><a href="${rootPath}contact.html" aria-label="LinkedIn">in</a><a href="${rootPath}work.html" aria-label="Our work">-&gt;</a></div></div><div class="footer-panel-note"><span>MADE WITH CARE IN AJMAN</span><p>Trusted by brands across the UAE to make thoughtful print, packaging and paper goods.</p></div><div class="newsletter"><label for="newsletter-email">NOTES FROM THE STUDIO</label><p>Occasional ideas, new work and print inspiration.</p><form><input id="newsletter-email" type="email" placeholder="Your email address" required><button aria-label="Subscribe">-&gt;</button></form><small class="form-message" aria-live="polite"></small></div></div><div class="footer-bottom"><span>Â© 2026 EDENDAY BRANDING &amp; ADVERTISING. All Rights Reserved. <span class="footer-credit">Design &amp; Development by <a class="footer-credit-link" href="https://itsmathewtj.github.io/TWODLE_MEDIA/" target="_blank" rel="noopener noreferrer">twopdle media</a>.</span></span><div><a href="${rootPath}contact.html" data-no-contact-modal>Contact</a><a href="${rootPath}faqs.html">FAQs</a><a href="${rootPath}terms-and-conditions.html">Terms &amp; Conditions</a><a href="${rootPath}privacy-policy.html">Privacy Policy</a><a href="${rootPath}index.html">Back to top â†‘</a></div><div class="footer-payment-methods" aria-label="Accepted payment methods"><img src="${rootPath}img/visa.png" alt="visa" loading="lazy"><img src="${rootPath}img/mastercard.png" alt="mastercard" loading="lazy"><img src="${rootPath}img/americanexpress.png" alt="americanexpress" loading="lazy"><img src="${rootPath}img/unionpay.png" alt="unionpay" loading="lazy"><img src="${rootPath}img/jaywan.png" alt="jaywan" loading="lazy"><img src="${rootPath}img/applepay.png" alt="applepay" loading="lazy"><img src="${rootPath}img/googlepay.png" alt="googlepay" loading="lazy"><img src="${rootPath}img/tabby.png" alt="tabby" loading="lazy"><img src="${rootPath}img/tamara.png" alt="tamara" loading="lazy"></div><span>GOOD PAPER. GOOD PEOPLE.</span></div></footer>`;

  const gallery = `<section class="pd-product-showcase" aria-label="${esc(name)} product details">
    <div class="pd-gallery">
      <div class="pd-gallery-frame">
        <img class="pd-gallery-main" src="${productImage.primary || `${rootPath}img/${productImage.local}`}" data-fallback="${rootPath}img/${productImage.local}" onerror="this.onerror=null;this.src=this.dataset.fallback" alt="${esc(name)} product photo">
        <div class="pd-gallery-tools">
          <button class="pd-gallery-favorite" type="button" aria-label="Save ${esc(name)}" aria-pressed="false" title="Add to wishlist"><img class="pd-wishlist-icon-outline" src="${rootPath}img/wishlist-icon.png" alt="" aria-hidden="true"><span class="pd-wishlist-icon-active" aria-hidden="true">&#9829;</span></button>
          <button class="pd-gallery-share" type="button" aria-label="Share ${esc(name)}" title="Share product" aria-expanded="false" aria-controls="pd-share-menu"><img src="${rootPath}img/share-icon.png" alt="" aria-hidden="true"></button>
          <div class="pd-share-menu" id="pd-share-menu" role="group" aria-label="Share this product" hidden>
            <a data-share="whatsapp" href="#" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a data-share="facebook" href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a data-share="linkedin" href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <button class="pd-share-copy" type="button">Copy product link</button>
          </div>
        </div>
        <span class="pd-gallery-feedback" aria-live="polite" aria-atomic="true"></span>
      </div>
      ${galleryImages.length > 1 ? `<div class="pd-gallery-thumbs" role="group" aria-label="Other ${esc(name)} product images">${thumbMarkup}</div>` : ''}
    </div>
    <div class="pd-product-copy">
      <div class="pd-promo-rotator" aria-label="EDENDAY product services">${promoMarkup}</div>
      <section class="pd-product-highlights" aria-label="Product highlights">
        <h2>Product information</h2>
        <dl><div><dt>Product</dt><dd>${esc(category.label)}</dd></div><div><dt>Production</dt><dd>Made to order</dd></div><div><dt>Proofing</dt><dd>Artwork approval</dd></div><div><dt>Delivery</dt><dd>Across the UAE</dd></div></dl>
        ${productBenefitMarkup ? `<ul>${productBenefitMarkup}</ul>` : ''}
      </section>
      <p class="pd-eyebrow">${esc(category.label)} / MADE IN AJMAN</p>
      <h1>${esc(name)}</h1>
      <section class="pd-rating" aria-label="Ratings and reviews"><h2>Ratings and reviews</h2>${ratingMarkup}</section>
      <p class="pd-product-description">${esc(summary)} ${esc(category.intro)}</p>
      <p class="pd-product-detail">From artwork and material choices to finishing and delivery, we will help you shape the right version for your brand and project.</p>
      <div class="pd-product-tags"><span>Made to order</span><span>Custom options</span><span>UAE delivery</span></div>
      <div class="pd-product-actions"><a class="pd-action-quote" href="${rootPath}contact.html">Get a quote</a><a class="pd-action-chat" href="https://wa.me/971568258470?text=${encodeURIComponent(`Hello EDENDAY BRANDING &amp; ADVERTISING, I would like a quote for ${name}.`)}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
      <p class="pd-response-note">Share your quantity and timeline and our team will help with the next step.</p>
    </div>
  </section>`;
  root.querySelector('.pd-breadcrumb')?.insertAdjacentHTML('afterend', gallery);
  root.querySelector('.pd-hero')?.remove();
  const mainImage = root.querySelector('.pd-gallery-main');
  root.querySelectorAll('.pd-gallery-thumb').forEach((thumb) => thumb.addEventListener('click', () => {
    root.querySelector('.pd-gallery-thumb.is-active')?.classList.remove('is-active');
    thumb.classList.add('is-active');
    mainImage.src = thumb.dataset.local;
    mainImage.onerror = thumb.dataset.fallback ? () => { mainImage.onerror = null; mainImage.src = thumb.dataset.fallback; } : null;
    mainImage.style.filter = 'none';
    mainImage.alt = `${thumb.dataset.label} product image ${Number(thumb.dataset.view) + 1}`;
  }));
  const feedback = root.querySelector('.pd-gallery-feedback');
  let feedbackTimer;
  const announce = (message) => {
    if (!feedback) return;
    feedback.textContent = message;
    window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(() => { feedback.textContent = ''; }, 2200);
  };
  const productId = String(root.dataset.productId || `${categoryKey}/${slug}`).trim();
  const productWishlistKey = `edenday:wishlist:${encodeURIComponent(productId)}`;
  let isWishlisted = false;
  try {
    const storedState = window.localStorage.getItem(productWishlistKey);
    if (storedState === null) {
      // Migrate this product's legacy array entry only; other product IDs never affect this heart.
      const legacyState = JSON.parse(window.localStorage.getItem('edenday:wishlist') || '[]');
      isWishlisted = Array.isArray(legacyState) && legacyState.includes(productId);
      if (isWishlisted) window.localStorage.setItem(productWishlistKey, 'true');
    } else {
      isWishlisted = storedState === 'true';
    }
  } catch (_) { /* Keep the control usable for this page if storage is blocked. */ }
  const favoriteButton = root.querySelector('.pd-gallery-favorite');
  const syncFavorite = (saved) => {
    favoriteButton?.setAttribute('aria-pressed', String(saved));
    favoriteButton?.setAttribute('aria-label', saved ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`);
    favoriteButton?.setAttribute('title', saved ? 'Remove from wishlist' : 'Add to wishlist');
  };
  syncFavorite(isWishlisted);
  window.addEventListener('storage', (event) => {
    if (event.key !== productWishlistKey) return;
    isWishlisted = event.newValue === 'true';
    syncFavorite(isWishlisted);
  });
  window.addEventListener('edenday:wishlist-change', (event) => {
    if (event.detail?.id !== productId) return;
    isWishlisted = Boolean(event.detail.saved);
    syncFavorite(isWishlisted);
  });
  favoriteButton?.addEventListener('click', () => {
    isWishlisted = !isWishlisted;
    try { window.localStorage.setItem(productWishlistKey, String(isWishlisted)); } catch (_) { /* Visual toggle still works. */ }
    syncFavorite(isWishlisted);
    window.dispatchEvent(new CustomEvent('edenday:wishlist-change', { detail: { id: productId, saved: isWishlisted } }));
    announce(isWishlisted ? 'Added to your wishlist' : 'Removed from your wishlist');
  });
  const shareButton = root.querySelector('.pd-gallery-share');
  const shareMenu = root.querySelector('.pd-share-menu');
  const productUrl = window.location.href;
  const shareText = `${name} from EDENDAY`;
  const shareTargets = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${productUrl}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(productUrl)}`
  };
  shareMenu?.querySelectorAll('[data-share]').forEach((link) => {
    link.href = shareTargets[link.dataset.share] || '#';
  });
  const closeShareMenu = () => {
    if (!shareMenu) return;
    shareMenu.hidden = true;
    shareButton?.setAttribute('aria-expanded', 'false');
  };
  const copyProductUrl = async () => {
    try {
      await navigator.clipboard.writeText(productUrl);
      announce('Product link copied');
    } catch (_) {
      const input = document.createElement('textarea');
      input.value = productUrl;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.append(input);
      input.select();
      const copied = document.execCommand('copy');
      input.remove();
      announce(copied ? 'Product link copied' : 'Copy this product link from your browser address bar');
    }
  };
  shareButton?.addEventListener('click', async () => {
    const shareData = { title: name, text: shareText, url: productUrl };
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        announce('Product shared');
        return;
      } catch (error) {
        if (error?.name === 'AbortError') return;
      }
    }
    if (shareMenu) {
      shareMenu.hidden = false;
      shareButton.setAttribute('aria-expanded', 'true');
      shareMenu.querySelector('a')?.focus();
    }
  });
  shareMenu?.querySelector('.pd-share-copy')?.addEventListener('click', () => {
    void copyProductUrl();
    closeShareMenu();
  });
  document.addEventListener('click', (event) => {
    if (shareMenu && !shareMenu.hidden && !shareMenu.contains(event.target) && !shareButton?.contains(event.target)) closeShareMenu();
  });
  shareMenu?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeShareMenu();
      shareButton?.focus();
    }
  });
  const promoCards = [...root.querySelectorAll('.pd-promo-card')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  promoCards.forEach((card, index) => {
    const inactive = index !== 0;
    card.setAttribute('aria-hidden', String(inactive));
    card.tabIndex = inactive ? -1 : 0;
  });
  if (promoCards.length > 1 && !reducedMotion.matches) {
    let promoIndex = 0;
    window.setInterval(() => {
      if (document.hidden) return;
      const outgoing = promoCards[promoIndex];
      outgoing.classList.remove('is-active');
      outgoing.classList.add('is-leaving');
      promoIndex = (promoIndex + 1) % promoCards.length;
      promoCards[promoIndex].classList.add('is-active');
      promoCards.forEach((card, index) => {
        const inactive = index !== promoIndex;
        card.setAttribute('aria-hidden', String(inactive));
        card.tabIndex = inactive ? -1 : 0;
      });
      window.setTimeout(() => outgoing.classList.remove('is-leaving'), 520);
    }, 3700);
  }
})();



