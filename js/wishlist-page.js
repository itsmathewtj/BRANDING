(() => {
  const catalog = window.paperPressProductCatalog || {};
  const shell = document.querySelector('#wishlist-site-shell');
  const root = document.querySelector('[data-wishlist-page]');
  if (!shell || !root) return;

  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const categories = Object.entries(catalog);
  const navGroups = categories.map(([key, group]) => `<div class="product-nav-group"><a href="products/${key}/index.html">${esc(group.menu)} <i class="product-nav-caret" aria-hidden="true"></i></a><div class="product-nav-menu"><div class="product-menu-heading"><strong>${esc(group.label)}</strong><small>${esc(group.short)}</small></div>${group.products.map((item) => `<a href="products/${key}/${item[0]}.html">${esc(item[1])}</a>`).join('')}</div></div>`).join('');
  shell.innerHTML = `<div class="announcement"><span>Ajman made, UAE delivered</span><span>Thoughtful print for your brand</span></div><header class="site-header"><a class="brand" href="index.html" aria-label="EDENDAY home"><img class="brand-logo" src="img/Logo.png" alt="EDENDAY Branding &amp; Advertising"></a><a class="mobile-header-quote" href="contact.html">Get a Quote</a><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false"></button><nav class="main-nav" aria-label="Main navigation"><a href="index.html">Home</a><a href="about.html">About us</a><div class="nav-dropdown"><a href="categories.html">Services <span class="nav-caret">&#8964;</span></a><div class="nav-submenu"><a href="products/books/index.html">Print &amp; publications</a><a href="products/packaging/index.html">Packaging &amp; labels</a><a href="products/gifts/index.html">Promotional gifts</a></div></div><a href="work.html">Projects</a><a href="contact.html">Contact us</a><div class="nav-dropdown all-categories-dropdown"><a class="all-categories-button" href="categories.html"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="12" y="2" width="6" height="6" rx="1"/><rect x="2" y="12" width="6" height="6" rx="1"/><rect x="12" y="12" width="6" height="6" rx="1"/></svg><span>All Categories</span><i class="all-categories-caret" aria-hidden="true"></i></a><div class="nav-submenu all-categories-menu">${categories.map(([key, group]) => `<a href="products/${key}/index.html">${esc(group.label)}</a>`).join('')}</div></div></nav><div class="locale-indicator" aria-label="United Arab Emirates"><span class="uae-flag" aria-hidden="true"></span><span>UAE</span></div><a class="button button-dark header-cta" href="contact.html">Get a quote</a></header><nav class="product-nav" aria-label="Product categories"><a class="product-nav-home" href="categories.html">Products</a>${navGroups}<a class="product-nav-event" href="event-coordination.html">Event Coordination</a></nav>`;

  const getWishlistIds = () => {
    const ids = new Set();
    try {
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (!key?.startsWith('edenday:wishlist:') || localStorage.getItem(key) !== 'true') continue;
        try { ids.add(decodeURIComponent(key.slice('edenday:wishlist:'.length))); } catch (_) { /* Ignore malformed stored keys. */ }
      }
      const legacy = JSON.parse(localStorage.getItem('edenday:wishlist') || '[]');
      if (Array.isArray(legacy)) legacy.forEach((id) => typeof id === 'string' && ids.add(id));
    } catch (_) { /* Empty state is shown if browser storage is unavailable. */ }
    return ids;
  };
  const getProducts = () => categories.flatMap(([key, group]) => group.products.map(([slug, name, description]) => ({
    id: `${key}/${slug}`,
    key,
    slug,
    name,
    description,
    category: group.label,
    image: window.paperPressProductImages?.[`${key}/${slug}`] || { local: encodeURIComponent(group.image), remote: '' }
  })));
  const products = getProducts();
  const footerMarkup = `<footer class="footer"><div class="footer-main"><div><h4>PRODUCTS</h4>${categories.map(([key, group]) => `<a href="products/${key}/index.html">${esc(group.label)}</a>`).join('')}</div><div><h4>QUICK LINKS</h4><a href="index.html#home-about">About the studio</a><a href="work.html">Our work</a><a href="process.html">Order process</a></div><div><h4>INFORMATION</h4><a href="about.html">Our story</a><a href="catalogues.html">Our catalogues</a><a href="categories.html">Browse all products</a><a href="index.html#order-process">How to order</a></div><div><h4>HELP &amp; SUPPORT</h4><a href="contact.html">Get a quote</a><a href="contact.html">Artwork assistance</a><a href="contact.html">Delivery enquiries</a><a href="mailto:info@edendaybranding.com">Email our team</a></div><div><h4>CONTACT</h4><a href="tel:+971568258470">+971 56 825 8470</a><a href="mailto:info@edendaybranding.com">info@edendaybranding.com,</a> <a href="mailto:sales@edendaybranding.com">sales@edendaybranding.com,</a> <a href="mailto:admin@edendaybranding.com">admin@edendaybranding.com</a><p>Ajman, United Arab Emirates</p></div></div><div class="footer-contact-panel"><div class="footer-panel-brand"><a class="brand brand-footer" href="index.html" aria-label="EDENDAY BRANDING &amp; ADVERTISING home"><img class="brand-logo" src="img/Logo.png" alt="EDENDAY BRANDING &amp; ADVERTISING"></a><p>Good ideas deserve<br>good things to hold.</p><div class="socials"><a href="contact.html" aria-label="Instagram">ig</a><a href="contact.html" aria-label="LinkedIn">in</a><a href="work.html" aria-label="Our work">&rarr;</a></div></div><div class="footer-panel-note"><span>MADE WITH CARE IN AJMAN</span><p>Trusted by brands across the UAE to make thoughtful print, packaging and paper goods.</p></div><div class="footer-project-cta"><span class="footer-project-eyebrow">HAVE A PROJECT IN MIND?</span><p>Tell us what you are making. We will help plan the next step.</p><a href="contact.html">Start a conversation <span aria-hidden="true">&rarr;</span></a></div></div><div class="footer-bottom"><span>© 2026 EDENDAY BRANDING &amp; ADVERTISING. All Rights Reserved. <span class="footer-credit">Design &amp; Development by <a class="footer-credit-link" href="https://itsmathewtj.github.io/TWODLE_MEDIA/" target="_blank" rel="noopener noreferrer">twopdle media</a>.</span></span><div><a href="contact.html" data-no-contact-modal>Contact</a><a href="faqs.html">FAQs</a><a href="terms-and-conditions.html">Terms &amp; Conditions</a><a href="privacy-policy.html">Privacy Policy</a><a href="index.html">Back to top ↑</a></div><div class="footer-payment-methods" aria-label="Accepted payment methods"><img src="img/visa.png" alt="visa" loading="lazy"><img src="img/mastercard.png" alt="mastercard" loading="lazy"><img src="img/americanexpress.png" alt="americanexpress" loading="lazy"><img src="img/unionpay.png" alt="unionpay" loading="lazy"><img src="img/jaywan.png" alt="jaywan" loading="lazy"><img src="img/applepay.png" alt="applepay" loading="lazy"><img src="img/googlepay.png" alt="googlepay" loading="lazy"><img src="img/tabby.png" alt="tabby" loading="lazy"><img src="img/tamara.png" alt="tamara" loading="lazy"></div><span>GOOD PAPER. GOOD PEOPLE.</span></div></footer>`;
  const render = () => {
    const savedIds = getWishlistIds();
    const savedProducts = products.filter((product) => savedIds.has(product.id));
    if (!savedProducts.length) {
      root.innerHTML = `<main class="wishlist-main"><nav class="pd-breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><span>Wishlist</span></nav><section class="wishlist-content"><div class="wishlist-banner"><div><p class="wishlist-eyebrow">SAVED FOR LATER</p><h1>My <em>Wishlist.</em></h1><p>Keep the ideas you love close. Your saved products will be right here when you need them.</p></div><span class="wishlist-banner-stamp" aria-hidden="true">EDENDAY<br><b>WISHLIST</b></span></div><div class="wishlist-empty"><span class="wishlist-empty-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 40S6 29 6 17A10 10 0 0 1 24 11a10 10 0 0 1 18 6c0 12-18 23-18 23Z"/></svg></span><h2>Your wishlist is currently empty</h2><p>Save products you love and they’ll be waiting here when you return.</p><a class="wishlist-continue" href="categories.html">Continue shopping <span aria-hidden="true">&rarr;</span></a></div></section></main>${footerMarkup}`;
      return;
    }
    root.innerHTML = `<main class="wishlist-main"><nav class="pd-breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><span>Wishlist</span></nav><section class="wishlist-content"><div class="wishlist-heading"><div><p class="wishlist-eyebrow">SAVED FOR LATER</p><h1>My <em>Wishlist.</em></h1><p>Good ideas you’ve saved for your next project.</p></div><span class="wishlist-count">${savedProducts.length} ${savedProducts.length === 1 ? 'product' : 'products'}</span></div><div class="wishlist-grid">${savedProducts.map((product, index) => `<article class="wishlist-card" data-wishlist-item="${esc(product.id)}"><div class="wishlist-card-visual"><a class="wishlist-card-image" href="products/${product.key}/${product.slug}.html" aria-label="View ${esc(product.name)}"><img src="img/${product.image.local}"${product.image.remote ? ` data-fallback="${esc(product.image.remote)}" onerror="this.onerror=null;this.src=this.dataset.fallback"` : ''} alt="${esc(product.name)}" loading="lazy"><span>${String(index + 1).padStart(2, '0')}</span></a><button class="wishlist-remove" type="button" data-product-id="${esc(product.id)}" aria-label="Remove ${esc(product.name)} from wishlist" title="Remove from wishlist"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.8 2.8Z"/></svg></button></div><div class="wishlist-card-copy"><p>${esc(product.category)}</p><h2><a href="products/${product.key}/${product.slug}.html">${esc(product.name)}</a></h2><p class="wishlist-card-description">${esc(product.description)}</p><a class="wishlist-card-link" href="products/${product.key}/${product.slug}.html">View product <span aria-hidden="true">&rarr;</span></a></div></article>`).join('')}</div></section></main>${footerMarkup}`;
  };
  const removeProduct = (id) => {
    try {
      localStorage.removeItem(`edenday:wishlist:${encodeURIComponent(id)}`);
      const legacy = JSON.parse(localStorage.getItem('edenday:wishlist') || '[]');
      if (Array.isArray(legacy)) localStorage.setItem('edenday:wishlist', JSON.stringify(legacy.filter((entry) => entry !== id)));
    } catch (_) { /* The visible item is still removed for this page view. */ }
    window.dispatchEvent(new CustomEvent('edenday:wishlist-change', { detail: { id, saved: false } }));
  };
  root.addEventListener('click', (event) => {
    const removeButton = event.target.closest('.wishlist-remove');
    if (removeButton) removeProduct(removeButton.dataset.productId);
  });
  window.addEventListener('storage', (event) => {
    if (!event.key || event.key.startsWith('edenday:wishlist')) render();
  });
  window.addEventListener('edenday:wishlist-change', render);
  render();
})();
