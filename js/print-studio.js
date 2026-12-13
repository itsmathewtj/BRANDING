const floatingContactScript = document.currentScript;
if (floatingContactScript && !document.querySelector('[data-floating-contact-styles]')) {
  const floatingContactStyles = document.createElement('link');
  floatingContactStyles.rel = 'stylesheet';
  floatingContactStyles.href = new URL('../css/floating-contact.css', floatingContactScript.src).href;
  floatingContactStyles.dataset.floatingContactStyles = '';
  document.head.append(floatingContactStyles);
}
if (!document.querySelector('.floating-contact')) {
  const floatingContact = document.createElement('nav');
  floatingContact.className = 'floating-contact';
  floatingContact.setAttribute('aria-label', 'Contact EDENDAY');
  floatingContact.innerHTML = `
    <a class="floating-contact-link floating-contact-call" href="tel:+971568258470" aria-label="Call EDENDAY at +971 56 825 8470" title="Call EDENDAY">
      <svg class="floating-contact-curve" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="call-contact-curve" d="M 11 53 A 39 39 0 0 1 89 53"/></defs><text><textPath href="#call-contact-curve" startOffset="50%" text-anchor="middle">CALL US NOW</textPath></text></svg>
      <span class="floating-contact-disc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.56 3.57a1 1 0 0 1-.25 1.02z"/></svg></span>
    </a>
    <a class="floating-contact-link floating-contact-whatsapp" href="https://wa.me/971568258470" target="_blank" rel="noopener noreferrer" aria-label="Chat with EDENDAY on WhatsApp" title="Chat on WhatsApp">
      <svg class="floating-contact-curve" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="whatsapp-contact-curve" d="M 11 53 A 39 39 0 0 1 89 53"/></defs><text><textPath href="#whatsapp-contact-curve" startOffset="50%" text-anchor="middle">CHAT WITH US</textPath></text></svg>
      <span class="floating-contact-disc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.3 4.75L7.1 20.5A9.95 9.95 0 1 0 12.04 2zm0 18.05a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-2.7.71.72-2.63-.2-.31a8.14 8.14 0 1 1 6.61 3.54zm4.47-6.1c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.5-1.4-1.75-.15-.25-.02-.39.11-.52.12-.12.25-.3.38-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.21-.5-.42-.43-.57-.44h-.49c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.12 0 1.25.91 2.45 1.04 2.62.13.17 1.79 2.74 4.33 3.84.61.26 1.08.41 1.45.53.61.19 1.16.16 1.6.1.49-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.1-.23-.16-.49-.29z"/></svg></span>
    </a>`;
  document.body.append(floatingContact);
}
const fixedContactWidget = document.querySelector('.floating-contact');
if (fixedContactWidget) {
  // Keep viewport controls outside transformed or clipped page sections.
  if (fixedContactWidget.parentElement !== document.body) {
    document.body.append(fixedContactWidget);
  }
  Object.assign(fixedContactWidget.style, {
    position: 'fixed',
    right: 'max(12px, env(safe-area-inset-right))',
    bottom: 'max(12px, env(safe-area-inset-bottom))',
    left: 'auto',
    top: 'auto',
    zIndex: '2147483000',
    visibility: 'visible',
    opacity: '1',
    display: 'flex',
    transform: 'none'
  });
  // Keep the floating controls above every page layer, even if page scripts
  // later move or restyle navigation elements.
  document.documentElement.append(fixedContactWidget);
}
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');const currentPage = location.pathname.split('/').pop() || 'index.html';
const testimonialTrack = document.querySelector('.home-testimonial-track');
if (testimonialTrack && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const originalReviews = [...testimonialTrack.querySelectorAll('.home-testimonial-card')];
  if (originalReviews.length > 1) {
    originalReviews.forEach((review) => {
      const copy = review.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      testimonialTrack.append(copy);
    });
    const cycleDistance = testimonialTrack.scrollWidth / 2;
    testimonialTrack.style.setProperty('--testimonial-cycle', `${Math.max(24, cycleDistance / 34)}s`);
    testimonialTrack.classList.add('is-looping');
  }
}
const productNav = document.querySelector('.product-nav');
const siteHeader = document.querySelector('.site-header');
const siteHomeHref = siteHeader?.querySelector('.brand')?.getAttribute('href') || 'index.html';
const siteRootUrl = new URL('.', new URL(siteHomeHref, document.baseURI));
const serviceMenuItems = [
  ['Print & publications', 'products/books/index.html'],
  ['Packaging & labels', 'products/packaging/index.html'],
  ['Invitations & gifts', 'products/invitations/index.html'],
  ['MORE SERVICES', null],
  ['Digital marketing', 'more-services/digital-marketing.html'],
  ['Web development', 'more-services/web-development.html'],
  ['App development', 'more-services/app-development.html'],
  ['Content creation', 'more-services/content-creation.html'],
  ['SEO', 'more-services/seo.html'],
  ['UI/UX design', 'more-services/ui-ux.html'],
  ['Brand identity', 'more-services/brand-identity.html'],
  ['Analytics', 'more-services/analytics.html'],
  ['Logo design', 'more-services/logo-design.html'],
  ['Poster design', 'more-services/poster-design.html'],
  ['Videography', 'more-services/videography.html'],
  ['Brand promotion', 'more-services/brand-promotion.html'],
  ['Social media handling', 'more-services/social-media-handling.html'],
  ['Explore all services', 'more-services/index.html']
];
const installServicesDropdown = () => {
  const nav = document.querySelector('.site-header .main-nav');
  if (!nav) return;
  const servicesLink = [...nav.querySelectorAll('a[href]')].find(link => link.textContent.trim().toLowerCase().startsWith('services'));
  if (!servicesLink) return;

  let dropdown = servicesLink.closest('.nav-dropdown');
  if (!dropdown || dropdown.parentElement !== nav) {
    dropdown = document.createElement('div');
    servicesLink.replaceWith(dropdown);
    dropdown.append(servicesLink);
  }
  dropdown.classList.add('nav-dropdown', 'ms-nav-dropdown');
  servicesLink.textContent = 'Services';
  servicesLink.setAttribute('aria-haspopup', 'true');
  servicesLink.setAttribute('aria-expanded', 'false');
  const caret = document.createElement('span');
  caret.className = 'nav-caret';
  caret.setAttribute('aria-hidden', 'true');
  servicesLink.append(caret);

  let submenu = dropdown.querySelector(':scope > .ms-nav-menu');
  if (!submenu) {
    submenu = document.createElement('div');
    submenu.className = 'nav-submenu ms-nav-menu';
    dropdown.querySelector(':scope > .nav-submenu')?.remove();
    dropdown.append(submenu);
  }
  submenu.replaceChildren();
  submenu.id = 'site-services-menu';
  servicesLink.setAttribute('aria-controls', submenu.id);
  serviceMenuItems.forEach(([label, path]) => {
    if (!path) {
      const heading = document.createElement('strong');
      heading.textContent = label;
      submenu.append(heading);
      return;
    }
    const item = document.createElement('a');
    item.href = new URL(path, siteRootUrl).href;
    item.textContent = label;
    if (path === 'more-services/index.html') item.className = 'ms-nav-all';
    submenu.append(item);
  });

  if (!servicesLink.dataset.mobileDropdownBound) {
    servicesLink.dataset.mobileDropdownBound = 'true';
    servicesLink.addEventListener('click', event => {
      if (!window.matchMedia('(max-width: 1180px)').matches) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const open = dropdown.classList.toggle('open');
      servicesLink.setAttribute('aria-expanded', String(open));
    }, true);
    servicesLink.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !dropdown.classList.contains('open')) return;
      event.preventDefault();
      dropdown.classList.remove('open');
      servicesLink.setAttribute('aria-expanded', 'false');
      servicesLink.focus();
    });
  }
};
installServicesDropdown();
const wishlistPageHref = new URL('wishlist.html', siteRootUrl).href;
const createWishlistLink = (className, mobile = false) => {
  const link = document.createElement('a');
  link.className = className;
  link.href = wishlistPageHref;
  link.setAttribute('aria-label', mobile ? 'Wishlist' : 'Open your wishlist');
  link.title = 'Wishlist';
  link.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.8 2.8Z"/></svg>${mobile ? '<span>Wishlist</span>' : ''}`;
  return link;
};
if (siteHeader && !siteHeader.querySelector('.site-wishlist-link')) {
  const desktopWishlistLink = createWishlistLink('site-wishlist-link');
  const locale = siteHeader.querySelector('.locale-indicator');
  const quote = siteHeader.querySelector('.header-cta');
  if (locale) locale.after(desktopWishlistLink);
  else if (quote) quote.before(desktopWishlistLink);
}
if (navigation && productNav && !navigation.querySelector('.mobile-product-menu')) {
  const mobileMenu = document.createElement('section');
  mobileMenu.className = 'mobile-product-menu';
  mobileMenu.setAttribute('aria-label', 'Browse products');
  mobileMenu.innerHTML = '<h2 class="mobile-product-title">Categories</h2><a class="mobile-product-overview" href="categories.html"><span>All products</span><b class="mobile-product-count"></b></a><div class="mobile-product-links"></div><a class="mobile-quick-quote" href="' + (productNav.querySelector('.product-nav-event')?.getAttribute('href') || '#') + '">Event Coordination <span aria-hidden="true">&rarr;</span></a>';
  const overviewHref = productNav.querySelector('.product-nav-home')?.getAttribute('href');
  if (overviewHref) mobileMenu.querySelector('.mobile-product-overview').href = overviewHref;
  const links = mobileMenu.querySelector('.mobile-product-links');
  const categoryLabels = {
    books: 'Digital Offset Printing',
    business: 'Stationary Prints',
    packaging: 'Stationary Prints',
    gifts: 'Promotional & Corporate Gifts',
    invitations: 'Custom Gift and Brand Gift',
    signage: 'Printing & Advertising'
  };
  let productCount = 0;
  productNav.querySelectorAll('.product-nav-group').forEach((group) => {
    const heading = group.querySelector(':scope > a');
    const menu = group.querySelector(':scope > .product-nav-menu');
    if (!heading || !menu) return;
    const categoryKey = heading.getAttribute('href')?.match(/products\/([^/]+)\//)?.[1];
    const products = [...menu.querySelectorAll('a[href]')];
    const detail = document.createElement('details');
    detail.className = 'mobile-product-group';
    const summary = document.createElement('summary');
    summary.innerHTML = `<span>${categoryLabels[categoryKey] || heading.textContent.trim()}</span><span aria-hidden="true">⌄</span>`;
    detail.append(summary);
    const showAll = document.createElement('a');
    showAll.className = 'mobile-product-category';
    showAll.href = heading.getAttribute('href');
    showAll.innerHTML = `SHOW ALL ${products.length} <span aria-hidden="true">&rarr;</span>`;
    detail.append(showAll);
    products.forEach((product) => {
      const item = product.cloneNode(true);
      item.className = 'mobile-product-item';
      detail.append(item);
    });
    productCount += products.length;
    links.append(detail);
  });
  mobileMenu.querySelector('.mobile-product-count').textContent = `(${productCount})`;
  navigation.append(mobileMenu);
}
if (navigation && !navigation.querySelector('.mobile-wishlist-link')) {
  const mobileWishlistLink = createWishlistLink('mobile-wishlist-link', true);
  const mobileProductMenu = navigation.querySelector('.mobile-product-menu');
  const categoriesHeading = mobileProductMenu?.querySelector('.mobile-product-title');
  if (mobileProductMenu && categoriesHeading) mobileProductMenu.insertBefore(mobileWishlistLink, categoriesHeading);
  else navigation.prepend(mobileWishlistLink);
}
navigation?.querySelectorAll('a[href]').forEach((link) => {
  if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
});

if (productNav) {
  productNav.querySelectorAll('.product-nav-group').forEach((group, index) => {
    const heading = group.querySelector(':scope > a');
    const menu = group.querySelector(':scope > .product-nav-menu');
    if (!heading || !menu) return;
    const caret = heading.querySelector('.product-nav-caret');
    if (!group.querySelector(':scope > .product-nav-toggle')) {
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'product-nav-toggle';
      toggle.setAttribute('aria-label', `Open ${heading.textContent.trim()} menu`);
      toggle.setAttribute('aria-expanded', 'false');
      menu.id ||= `product-nav-menu-${index + 1}`;
      toggle.setAttribute('aria-controls', menu.id);
      const icon = document.createElement('i');
      icon.className = 'product-nav-caret';
      icon.setAttribute('aria-hidden', 'true');
      toggle.append(icon);
      caret?.remove();
      group.append(toggle);
    }
  });

  const closeProductMenus = (except) => {
    productNav.querySelectorAll('.product-nav-group.is-open').forEach((group) => {
      if (group === except) return;
      group.classList.remove('is-open');
      group.querySelector('.product-nav-toggle')?.setAttribute('aria-expanded', 'false');
    });
  };

  productNav.querySelectorAll('.product-nav-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const group = toggle.closest('.product-nav-group');
      const shouldOpen = !group.classList.contains('is-open');
      closeProductMenus(group);
      group.classList.toggle('is-open', shouldOpen);
      toggle.setAttribute('aria-expanded', String(shouldOpen));
      toggle.setAttribute('aria-label', `${shouldOpen ? 'Close' : 'Open'} ${group.querySelector(':scope > a').textContent.trim()} menu`);
    });
  });

  document.addEventListener('click', (event) => {
    if (!productNav.contains(event.target)) closeProductMenus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openGroup = productNav.querySelector('.product-nav-group.is-open');
    if (!openGroup) return;
    closeProductMenus();
    openGroup.querySelector('.product-nav-toggle')?.focus();
  });
}
const heroBackground = document.querySelector('.hero-background-image');
if (heroBackground && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const heroSlides = ['img/6.png', 'img/5.png', 'img/2.png', 'img/1.png'];
  const slideAssets = heroSlides.map((source) => {
    const preload = new Image();
    const ready = new Promise((resolve) => {
      preload.onload = () => resolve(preload);
      preload.onerror = () => resolve(null);
    });
    preload.src = source;
    if (preload.complete && preload.naturalWidth) return Promise.resolve(preload);
    return ready;
  });
  let activeSlide = 0;
  const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));
  const advanceHero = async () => {
    await wait(6500);
    const nextSlide = (activeSlide + 1) % heroSlides.length;
    const nextAsset = await slideAssets[nextSlide];
    if (!nextAsset) {
      advanceHero();
      return;
    }
    if (nextAsset.decode) await nextAsset.decode().catch(() => {});
    heroBackground.classList.add('is-changing');
    await wait(500);
    heroBackground.src = nextAsset.src;
    activeSlide = nextSlide;
    heroBackground.classList.remove('is-zooming');
    void heroBackground.offsetWidth;
    requestAnimationFrame(() => {
      heroBackground.classList.remove('is-changing');
      heroBackground.classList.add('is-zooming');
    });
    advanceHero();
  };
  advanceHero();
}

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (menuButton) {
      menuButton.setAttribute('aria-label', 'Open navigation');
    }
  });
});

const newsletterForm = document.querySelector('.newsletter form');
newsletterForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = newsletterForm.querySelector('input');
  const message = document.querySelector('.form-message');
  if (email?.checkValidity() && message) {
    message.textContent = 'Thanks for joining us. Watch your inbox!';
    newsletterForm.reset();
  }
});

const revealItems = document.querySelectorAll('.category-card,.product-card,.why-grid article,.showcase-item,.steps article,.detail-tile,.timeline article,.sign-service-card,.sign-project-card,.sign-faq-list details,.home-benefit,.home-category-card');
revealItems.forEach((item) => item.classList.add('motion-reveal'));
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const projectForm = document.querySelector('.project-form');
const signageEnquiryForm = document.querySelector('.sign-enquiry-form');

// Keep the dedicated navigation link as a page link. All other contact CTAs
// open the same accessible, in-page enquiry form.
const contactModal = document.createElement('dialog');
contactModal.className = 'contact-form-modal';
contactModal.setAttribute('aria-labelledby', 'contact-modal-title');
contactModal.setAttribute('aria-describedby', 'contact-modal-description');
contactModal.innerHTML = `
  <div class="contact-modal-panel">
    <button class="contact-modal-close" type="button" aria-label="Close contact form">&times;</button>
    <p class="contact-modal-eyebrow">LET'S MAKE IT REAL</p>
    <h2 id="contact-modal-title">Tell us what you’re<br><em>making.</em></h2>
    <p id="contact-modal-description" class="contact-modal-intro">Share a few details and our team can help you plan the right next step.</p>
    <div class="contact-modal-direct" aria-label="Direct contact details">
      <a href="tel:+971568258470">+971 56 825 8470</a>
      <a href="mailto:info@edendaybranding.com">info@edendaybranding.com,</a> <a href="mailto:sales@edendaybranding.com">sales@edendaybranding.com,</a> <a href="mailto:admin@edendaybranding.com">admin@edendaybranding.com</a>
      <span>Ajman, United Arab Emirates</span>
    </div>
    <form class="contact-modal-form" method="dialog">
      <input type="hidden" name="enquiry_source">
      <label>Your name<input name="name" autocomplete="name" required placeholder="How should we call you?"></label>
      <label>Email address<input type="email" name="email" autocomplete="email" required placeholder="you@company.com"></label>
      <label>Phone number<input type="tel" name="phone" autocomplete="tel" placeholder="+971 56 825 8470"></label>
      <label>Company<input name="company" autocomplete="organization" placeholder="Your brand or studio"></label>
      <label class="contact-modal-wide">What are you making?<select name="project" required><option value="" disabled selected>Choose a project type</option><option>Business cards &amp; marketing</option><option>Books &amp; documents</option><option>Packaging</option><option>Invitations &amp; cards</option><option>Gifts &amp; promotional items</option><option>Banners &amp; signage</option><option>Event coordination</option><option>Something else</option></select></label>
      <label class="contact-modal-wide">A little more about it<textarea name="details" rows="4" placeholder="Quantity, timing, finishes, ideas — whatever you know so far."></textarea></label>
      <button class="contact-modal-submit" type="submit">Send project enquiry <span aria-hidden="true">-&gt;</span></button>
      <p class="contact-modal-message" role="status" aria-live="polite"></p>
    </form>
  </div>`;
document.body.append(contactModal);

const successModal = document.createElement('dialog');
successModal.className = 'form-success-modal';
successModal.setAttribute('aria-labelledby', 'form-success-title');
successModal.setAttribute('aria-describedby', 'form-success-description');
successModal.innerHTML = `
  <div class="form-success-panel">
    <div class="form-success-icon" aria-hidden="true"><svg viewBox="0 0 52 52"><circle class="success-ring" cx="26" cy="26" r="23"/><path class="success-tick" d="m15 27 7 7 15-16"/></svg></div>
    <p class="form-success-eyebrow">MESSAGE RECEIVED</p>
    <h2 id="form-success-title">Thank You!</h2>
    <p id="form-success-description">Your Message Has Been Sent Successfully.</p>

  </div>`;
document.body.append(successModal);

let successCloseTimer = 0;
let successModalClosing = false;
const closeSuccessModal = () => {
  if (!successModal.open || successModalClosing) return;
  successModalClosing = true;
  successModal.classList.add('is-closing');
  const finishClose = () => { if (successModal.open) successModal.close(); };
  successModal.addEventListener('transitionend', (event) => {
    if (event.target === successModal && event.propertyName === 'opacity') finishClose();
  }, { once: true });
  window.setTimeout(finishClose, 420);
};
const showSuccessModal = (title = 'Thank You!', description = 'Your Message Has Been Sent Successfully.') => {
  window.clearTimeout(successCloseTimer);
  successModal.classList.remove('is-closing');
  successModalClosing = false;
  successModal.querySelector('#form-success-title').textContent = title;
  successModal.querySelector('#form-success-description').textContent = description;
  if (!successModal.open) successModal.showModal();
  successCloseTimer = window.setTimeout(closeSuccessModal, 5000);
};
successModal.addEventListener('close', () => {
  window.clearTimeout(successCloseTimer);
  successModalClosing = false;
  successModal.classList.remove('is-closing');
});
successModal.addEventListener('click', (event) => { if (event.target === successModal) closeSuccessModal(); });
successModal.addEventListener('cancel', (event) => { event.preventDefault(); closeSuccessModal(); });

const EDENDAY_WHATSAPP_NUMBER = '971568258470';
const submitContactForm = (form) => {
  const message = form.querySelector('.project-form-message, .sign-form-message, .contact-modal-message');
  message?.classList.remove('form-submit-error');
  const formData = new FormData(form);
  const enquiryLines = [...formData.entries()]
    .filter(([key, value]) => key !== 'enquiry_source' && String(value).trim())
    .map(([key, value]) => `${key.replaceAll('_', ' ')}: ${String(value).trim()}`);
  const whatsappUrl = `https://wa.me/${EDENDAY_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `EDENDAY project enquiry\n${enquiryLines.join('\n')}`
  )}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  if (contactModal.open) closeContactModal();
  form.reset();
  if (message) message.textContent = 'Your enquiry is ready to send in WhatsApp.';
  return true;
};
const bindContactForm = (form) => form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (form.reportValidity()) await submitContactForm(form);
});
bindContactForm(projectForm);
bindContactForm(signageEnquiryForm);

let contactModalScrollY = 0;
let contactModalPageStyles = null;
const lockPageAtCurrentScroll = () => {
  if (contactModalPageStyles) return;
  contactModalScrollY = window.scrollY || document.documentElement.scrollTop || 0;
  const body = document.body;
  contactModalPageStyles = {
    position: body.style.position,
    top: body.style.top,
    left: body.style.left,
    right: body.style.right,
    width: body.style.width,
    overflow: body.style.overflow,
    paddingRight: body.style.paddingRight,
    scrollBehavior: document.documentElement.style.scrollBehavior
  };
  const scrollbarWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
  body.classList.add('contact-modal-page-locked');
  body.style.position = 'fixed';
  body.style.top = `-${contactModalScrollY}px`;
  body.style.left = '0';
  body.style.right = '0';
  body.style.width = '100%';
  body.style.overflow = 'hidden';
  if (scrollbarWidth) body.style.paddingRight = `${scrollbarWidth}px`;
};
const restorePageScroll = () => {
  if (!contactModalPageStyles) return;
  const body = document.body;
  const savedScrollY = contactModalScrollY;
  const savedStyles = contactModalPageStyles;
  contactModalPageStyles = null;
  body.classList.remove('contact-modal-page-locked');
  body.style.position = savedStyles.position;
  body.style.top = savedStyles.top;
  body.style.left = savedStyles.left;
  body.style.right = savedStyles.right;
  body.style.width = savedStyles.width;
  body.style.overflow = savedStyles.overflow;
  body.style.paddingRight = savedStyles.paddingRight;
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo(0, savedScrollY);
  requestAnimationFrame(() => {
    document.documentElement.style.scrollBehavior = savedStyles.scrollBehavior;
  });
};

let contactModalClosing = false;
const closeContactModal = () => {
  if (!contactModal.open || contactModalClosing) return;
  contactModalClosing = true;
  contactModal.classList.add('is-closing');
  const finishClose = () => {
    if (!contactModal.open) return;
    contactModal.close();
  };
  contactModal.addEventListener('transitionend', (event) => {
    if (event.target === contactModal && event.propertyName === 'opacity') finishClose();
  }, { once: true });
  window.setTimeout(finishClose, 440);
};
contactModal.addEventListener('close', () => {
  contactModalClosing = false;
  contactModal.classList.remove('is-closing');
  restorePageScroll();
});
contactModal.querySelector('.contact-modal-close')?.addEventListener('click', closeContactModal);
contactModal.addEventListener('click', (event) => {
  if (event.target === contactModal) closeContactModal();
});
contactModal.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeContactModal();
});
bindContactForm(contactModal.querySelector('.contact-modal-form'));

document.addEventListener('click', (event) => {
  const trigger = event.target instanceof Element ? event.target.closest('a[href], [data-contact-modal]') : null;
  if (!trigger || trigger.hasAttribute('data-no-contact-modal') || trigger.closest('.main-nav')) return;
  const href = trigger.getAttribute('href');
  if (!href) return;
  let destination;
  try { destination = new URL(href, window.location.href); } catch { return; }
  if (destination.origin !== window.location.origin || !/\/contact\.html$/i.test(destination.pathname)) return;
  event.preventDefault();
  const source = trigger.textContent.trim().replace(/\s+/g, ' ') || 'Website enquiry';
  const sourceField = contactModal.querySelector('[name="enquiry_source"]');
  if (sourceField) sourceField.value = source;
  contactModal.querySelector('.contact-modal-message').textContent = '';
  if (!contactModal.open) {
    lockPageAtCurrentScroll();
    contactModal.classList.remove('is-closing');
    contactModalClosing = false;
    contactModal.showModal();
  }
});






