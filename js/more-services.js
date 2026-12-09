(() => {
  const items = [
    { id: 'digital-marketing', title: 'Digital marketing', label: 'Reach the right people', accent: 'with a clearer signal.', intro: 'Bring campaign planning, creative production and channel choices into one connected digital marketing plan. We help your brand show up with a consistent voice and useful content.', image: 'photo-1460925895917-afdab827c52f', imageAlt: 'Laptop showing a digital marketing performance dashboard', gallery: ['photo-1553877522-43269d4ea984', 'photo-1552664730-d307ca884978'], supporting: 'Audience and channel choices guide the plan, so campaign creative reaches people with a clear message.', areas: ['Campaign planning and channel mix', 'Creative assets for digital placements', 'Audience-focused messaging and rollout'] },
    { id: 'web-development', title: 'Web development', label: 'A better home', accent: 'for your brand online.', intro: 'Turn your website into a clear, responsive experience that introduces your business, guides visitors and makes the next step easy.', image: 'photo-1498050108023-c5249f4df085', imageAlt: 'Web developer working at a laptop in a bright workspace', gallery: ['photo-1507238691740-187a5b1d37b8', 'photo-1487014679447-9f8336841d58'], supporting: 'From first page structure to polished responsive layouts, each component is designed to make browsing and enquiry simple.', areas: ['Responsive business websites', 'Landing pages for launches and campaigns', 'Content structure and enquiry paths'] },
    { id: 'app-development', title: 'App development', label: 'Useful ideas', accent: 'made easier to reach.', intro: 'Shape digital product experiences around what your customers need to do. From early structure to launch-ready interfaces, we make the journey feel considered.', image: 'photo-1512941937669-90a1b58e7e9c', imageAlt: 'Smartphone displaying a mobile app interface', gallery: ['photo-1551650975-87deedd944c3', 'photo-1512499617640-c74ae3a79d37'], supporting: 'We map the key tasks first, then shape clear screens and feedback states for a smooth mobile experience.', areas: ['Product planning and user flows', 'Mobile-first interface development', 'Quality checks across common devices'] },
    { id: 'content-creation', title: 'Content creation', label: 'Give good ideas', accent: 'a voice of their own.', intro: 'Create purposeful copy and visual content for your website, campaigns and social channels, with a consistent tone that sounds like your brand.', image: 'photo-1542435503-956c469947f6', imageAlt: 'Creative writing and content planning at a notebook desk', gallery: ['photo-1455390582262-044cdead277a', 'photo-1506784983877-45594efa4cbe'], supporting: 'Editorial and campaign assets can be planned together, giving each channel a consistent voice and visual rhythm.', areas: ['Brand and campaign copywriting', 'Short-form and editorial content', 'Creative direction for content shoots'] },
    { id: 'seo', title: 'SEO', label: 'Help the right audience', accent: 'find their way to you.', intro: 'Build a stronger search foundation with useful page content, clear site structure and practical improvements shaped around the way customers search.', image: 'photo-1432888622747-4eb9a8efeb07', imageAlt: 'Search optimization work on a laptop screen', gallery: ['photo-1562577309-4932fdd64cd1', 'photo-1516321318423-f06f85e504b3'], supporting: 'Search intent, on-page structure and local discovery work together to connect useful content with relevant searches.', areas: ['Search intent and keyword mapping', 'On-page content and metadata', 'Technical and local search improvements'] },
    { id: 'ui-ux', title: 'UI/UX design', label: 'Make every interaction', accent: 'feel considered.', intro: 'Plan digital journeys that are easy to understand and pleasant to use, pairing clear information with a visual language that fits your business.', image: 'photo-1586717791821-3f44a563fa4c', imageAlt: 'Designer sketching a digital interface and user experience', gallery: ['photo-1559028012-481c04fa702d', 'photo-1531403009284-440f080d1e12'], supporting: 'Research and prototype feedback help remove friction, clarify choices and keep each screen consistent across devices.', areas: ['User journeys and wireframes', 'Responsive interface systems', 'Prototypes and usability refinement'] },
    { id: 'brand-identity', title: 'Brand identity', label: 'Make your difference', accent: 'easy to recognise.', intro: 'Develop a coherent identity system that helps your business look and sound consistent across print, digital, packaging and customer touchpoints.', image: 'photo-1558655146-364adaf1fcc9', imageAlt: 'Brand identity elements and visual design materials', gallery: ['photo-1523726491678-bf852e717f6a', 'photo-1634942536790-2533906f3d2e'], supporting: 'A flexible system brings your mark, typography, colour and graphic elements together across every customer touchpoint.', areas: ['Visual direction and identity systems', 'Colour, type and graphic language', 'Practical brand usage guidelines'] },
    { id: 'analytics', title: 'Analytics', label: 'Turn activity', accent: 'into useful insight.', intro: 'Understand how people find and use your digital channels. Clear measurement helps teams see what is working and decide what to improve next.', image: 'photo-1551288049-bebda4e38f71', imageAlt: 'Analytics charts and data visualizations on a dashboard', gallery: ['photo-1543286386-713bdd548da4', 'photo-1504868584819-f8e8b4b6d7e3'], supporting: 'Reliable event tracking and concise reporting reveal where visitors engage and what deserves attention next.', areas: ['Measurement goals and event setup', 'Channel and campaign reporting', 'Performance reviews with next steps'] },
    { id: 'logo-design', title: 'Logo design', label: 'A distinctive mark', accent: 'for every application.', intro: 'Create a logo that feels right for your business and works across the places people encounter it, from a small screen to a printed sign.', image: 'photo-1572044162444-ad60f128bdea', imageAlt: 'Graphic designer creating a visual identity on a tablet', gallery: ['photo-1626785774573-4b799315345d', 'photo-1618005182384-a83a8bd57fbe'], supporting: 'We refine concepts into versatile marks, then prepare files that reproduce cleanly at every size.', areas: ['Concept development and refinement', 'Responsive logo variations', 'Production-ready files for print and web'] },
    { id: 'poster-design', title: 'Poster design', label: 'Make a moment', accent: 'hard to miss.', intro: 'Bring a campaign, event or announcement to life with a strong visual hierarchy and artwork prepared for its intended print or digital format.', image: 'photo-1545235617-9465d2a55698', imageAlt: 'Bold printed poster artwork displayed on a wall', gallery: ['photo-1509223197845-458d87318791', 'photo-1541701494587-cb58502866ab'], supporting: 'Clear hierarchy, purposeful imagery and print-ready specifications help your message stand out at a glance.', areas: ['Campaign and event poster concepts', 'Print-ready artwork and sizing', 'Coordinated supporting graphics'] },
    { id: 'videography', title: 'Videography', label: 'Stories in motion', accent: 'made for your audience.', intro: 'Plan and produce video content that introduces your people, products and process in a way that feels natural to your brand and channel.', image: 'photo-1500883004191-41545391b020', imageAlt: 'Video camera prepared for a professional shoot', gallery: ['photo-1492619375914-88005aa9e8fb', 'photo-1485846234645-a62644f84728'], supporting: 'A focused shoot plan keeps production efficient, while edits are tailored to where each story will be watched.', areas: ['Concept, shot planning and direction', 'Brand and product video production', 'Social edits and delivery formats'] },
    { id: 'brand-promotion', title: 'Brand promotion', label: 'Bring your brand', accent: 'into the conversation.', intro: 'Connect promotional campaigns with the right message, materials and moments so more people can discover and remember your business.', image: 'photo-1531058020387-3be344556be6', imageAlt: 'Branded activation and event experience for an audience', gallery: ['photo-1511795409834-ef04bbd61622', 'photo-1492684223066-81342ee5ff30'], supporting: 'Campaign themes, physical touchpoints and digital assets are coordinated to make a promotion feel consistent.', areas: ['Promotional campaign concepts', 'Branded materials and giveaways', 'Launch and event support'] },
    { id: 'social-media-handling', title: 'Social media handling', label: 'Show up consistently', accent: 'where your audience is.', intro: 'Keep your social presence organised with a practical content plan, on-brand creative and a steady publishing rhythm across relevant channels.', image: 'photo-1611262588024-d12430b98920', imageAlt: 'Social media content being created on a smartphone', gallery: ['photo-1611162616305-c69b3fa7fbe0', 'photo-1611926653458-09294b3142bf'], supporting: 'Planned publishing keeps messaging regular, while channel-specific creative gives each post a natural place in the feed.', areas: ['Content calendar and channel planning', 'Post design, copy and scheduling', 'Community and performance summaries'] }
  ];
  const root = '../';
  const esc = (value) => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const href = item => `${item.id}.html`;
  const cards = () => items.map((item, index) => `<a class="ms-card" href="${href(item)}"><span class="ms-card-visual"><img src="https://images.unsplash.com/${item.image}?auto=format&amp;fit=crop&amp;w=1000&amp;q=86" alt="${esc(item.imageAlt)}" loading="lazy" decoding="async"><span class="ms-card-index">${String(index + 1).padStart(2, '0')} / CREATIVE SERVICES</span><span class="ms-card-mark" aria-hidden="true">&#8599;</span></span><span class="ms-card-copy"><h3>${esc(item.title)}</h3><p>${esc(item.label)} ${esc(item.accent)}</p><span class="ms-card-cta">Explore service <b aria-hidden="true">&#8594;</b></span></span></a>`).join('');
  const homeGrid = document.querySelector('[data-more-services-grid]');
  if (homeGrid) homeGrid.innerHTML = items.map((item, index) => `<article class="home-category-card home-service-card"><img src="https://images.unsplash.com/${item.image}?auto=format&amp;fit=crop&amp;w=1200&amp;q=85" alt="${esc(item.imageAlt)}" loading="lazy" decoding="async"><span class="home-category-count">${String(index + 1).padStart(2, '0')} / BRAND &amp; DIGITAL</span><a class="home-service-card-link" href="more-services/${href(item)}"><div><h3>${esc(item.title)}</h3><p>${esc(item.label)} ${esc(item.accent)}</p><b aria-hidden="true">&#8599;</b></div></a></article>`).join('');
  const homepageHeader = `
<div class="announcement"><span>Ajman made, UAE delivered</span><span>Premium print, thoughtfully produced&nbsp;
      -></span></div>
  <header class="site-header">
    <a class="brand" href="${root}index.html" aria-label="EDENDAY BRANDING &amp; ADVERTISING home"><img class="brand-logo"
        src="${root}img/Logo.png" alt="EDENDAY BRANDING &amp; ADVERTISING"></a>
    <a class="mobile-header-quote" href="${root}contact.html">Get a Quote</a><button class="menu-toggle" type="button"
      aria-label="Open navigation" aria-expanded="false"></button>
    <nav class="main-nav" aria-label="Main navigation">
      <a href="${root}index.html">Home</a>
      <a href="${root}about.html">About us</a>
      <div class="nav-dropdown ms-nav-dropdown"><a href="${root}categories.html">Services <span class="nav-caret">&darr;</span></a><div class="nav-submenu ms-nav-menu"><a href="${root}products/books/index.html">Print &amp; publications</a><a href="${root}products/packaging/index.html">Packaging &amp; labels</a><a href="${root}products/invitations/index.html">Invitations &amp; gifts</a><strong>MORE SERVICES</strong><a href="${root}more-services/digital-marketing.html">Digital marketing</a><a href="${root}more-services/web-development.html">Web development</a><a href="${root}more-services/app-development.html">App development</a><a href="${root}more-services/content-creation.html">Content creation</a><a href="${root}more-services/seo.html">SEO</a><a href="${root}more-services/ui-ux.html">UI/UX design</a><a href="${root}more-services/brand-identity.html">Brand identity</a><a href="${root}more-services/analytics.html">Analytics</a><a href="${root}more-services/logo-design.html">Logo design</a><a href="${root}more-services/poster-design.html">Poster design</a><a href="${root}more-services/videography.html">Videography</a><a href="${root}more-services/brand-promotion.html">Brand promotion</a><a href="${root}more-services/social-media-handling.html">Social media handling</a><a class="ms-nav-all" href="${root}more-services/index.html">Explore all services <span>&#8599;</span></a></div></div>
      <a href="${root}work.html">Projects</a>
      <a href="${root}contact.html">Contact us</a>
      <div class="nav-dropdown all-categories-dropdown"><a class="all-categories-button" href="${root}categories.html"
          aria-haspopup="true"><svg viewBox="0 0 20 20" aria-hidden="true">
            <rect x="2" y="2" width="6" height="6" rx="1" />
            <rect x="12" y="2" width="6" height="6" rx="1" />
            <rect x="2" y="12" width="6" height="6" rx="1" />
            <rect x="12" y="12" width="6" height="6" rx="1" />
          </svg><span>All Categories</span><i class="all-categories-caret" aria-hidden="true"></i></a>
        <div class="nav-submenu all-categories-menu"><a href="${root}products/books/index.html">Books & documents</a><a
            href="${root}products/business/index.html">Business & marketing</a><a
            href="${root}products/packaging/index.html">Stationary Prints</a><a href="${root}products/gifts/index.html">Promotional &
            gifts</a><a href="${root}products/invitations/index.html">Invitations & cards</a><a
            href="${root}products/signage/index.html">Banners & signage</a></div>
      </div>
    </nav>
    <div class="locale-indicator" aria-label="United Arab Emirates"><span class="uae-flag"
        aria-hidden="true"></span><span>UAE</span></div><a class="button button-dark header-cta" href="${root}contact.html">Get
      a quote</a>
  </header>
  <nav class="product-nav" aria-label="Product categories"><a class="product-nav-home"
      href="${root}categories.html">Products</a>
    <div class="product-nav-group"><a href="${root}products/books/index.html">Book & Document <i class="product-nav-caret"
          aria-hidden="true"></i></a>
      <div class="product-nav-menu">
        <div class="product-menu-heading"><strong>Books & Documents</strong><small>PRINTED TO BE KEPT</small></div><a
          href="${root}products/books/books.html">Books</a><a href="${root}products/books/magazines.html">Magazines</a><a
          href="${root}products/books/notebook.html">Notebook</a><a href="${root}products/books/note-pads.html">Note Pads</a><a
          href="${root}products/books/certificates.html">Certificates</a><a href="${root}products/books/menus.html">Menus</a><a
          href="${root}products/books/folders.html">Folders</a><a href="${root}products/books/calendar.html">Calendar</a><a
          href="${root}products/books/diary.html">Diary</a>
      </div>
    </div>
    <div class="product-nav-group"><a href="${root}products/business/index.html">Business & Marketing <i
          class="product-nav-caret" aria-hidden="true"></i></a>
      <div class="product-nav-menu">
        <div class="product-menu-heading"><strong>Business & Marketing</strong><small>YOUR BRAND, IN EVERY
            DETAIL</small></div><a href="${root}products/business/business-cards.html">Business Cards</a><a
          href="${root}products/business/envelopes.html">Envelopes</a><a
          href="${root}products/business/catalogues.html">Catalogues</a><a
          href="${root}products/business/letterhead.html">Letterhead</a><a href="${root}products/business/flyers.html">Flyers</a><a
          href="${root}products/business/brochures.html">Brochures</a><a href="${root}products/business/door-hangers.html">Door
          Hangers</a><a href="${root}products/business/tent-cards.html">Tent Cards</a><a
          href="${root}products/business/stickers.html">Stickers</a><a href="${root}products/business/stamp.html">Stamp</a>
      </div>
    </div>
    <div class="product-nav-group"><a href="${root}products/packaging/index.html">Packaging Solutions <i
          class="product-nav-caret" aria-hidden="true"></i></a>
      <div class="product-nav-menu">
        <div class="product-menu-heading"><strong>Packaging Solutions</strong><small>MADE TO MAKE AN ENTRANCE</small>
        </div><a href="${root}products/packaging/soft-case-boxes.html">Soft Case Boxes</a><a
          href="${root}products/packaging/hard-case-boxes.html">Hard Case Boxes</a><a
          href="${root}products/packaging/paper-bags.html">Paper Bags</a>
      </div>
    </div>
    <div class="product-nav-group"><a href="${root}products/gifts/index.html">Promotional & Gifts <i class="product-nav-caret"
          aria-hidden="true"></i></a>
      <div class="product-nav-menu">
        <div class="product-menu-heading"><strong>Promotional & Gifts</strong><small>THOUGHTFUL BRAND MOMENTS</small>
        </div><a href="${root}products/gifts/lanyards.html">Lanyards</a><a href="${root}products/gifts/t-shirts.html">T-Shirts</a><a
          href="${root}products/gifts/pens.html">Pens</a><a href="${root}products/gifts/mug.html">Mug</a><a
          href="${root}products/gifts/ramadan-products.html">Ramadan Products</a>
      </div>
    </div>
    <div class="product-nav-group"><a href="${root}products/invitations/index.html">Invitations & Cards <i
          class="product-nav-caret" aria-hidden="true"></i></a>
      <div class="product-nav-menu">
        <div class="product-menu-heading"><strong>Invitations & Cards</strong><small>FOR DAYS WORTH REMEMBERING</small>
        </div><a href="${root}products/invitations/invitations.html">Invitations</a><a
          href="${root}products/invitations/wedding-invitations.html">Wedding Invitations</a><a
          href="${root}products/invitations/inauguration-invitations.html">Inauguration Invitations</a>
      </div>
    </div>
    <div class="product-nav-group"><a href="${root}products/signage/index.html">Printing &amp; Advertising <i class="product-nav-caret" aria-hidden="true"></i></a><div class="product-nav-menu"><div class="product-menu-heading"><strong>Printing &amp; Advertising</strong><small>MAKE YOURSELF SEEN</small></div><a href="${root}products/signage/3d-signage.html">Signage &amp; 3D Printing</a><a href="${root}products/signage/exhibition-events.html">Exhibition &amp; Events</a><a href="${root}products/signage/roll-up-banner.html">Roll-up Banner</a><a href="${root}products/signage/canvas.html">Canvas</a></div></div><a class="product-nav-event" href="${root}event-coordination.html">Event Coordination</a>
  </nav>
  `;
  const header = `${homepageHeader}`;
  const homepageFooter = `
<footer class="footer">
    <div class="footer-main">
      <div>
        <h4>PRODUCTS</h4><a href="${root}products/books/index.html">Books & documents</a><a
          href="${root}products/business/index.html">Business & marketing</a><a
          href="${root}categories.html#packaging">Packaging</a><a href="${root}products/gifts/index.html">Promotional & gifts</a><a
          href="${root}products/invitations/index.html">Invitations & cards</a><a href="${root}products/signage/index.html">Banners &
          signage</a>
      </div>
      <div>
        <h4>QUICK LINKS</h4><a href="${root}index.html#home-about">About the studio</a><a href="${root}work.html">Our work</a><a
          href="${root}process.html">Order process</a>
      </div>
      <div>
        <h4>INFORMATION</h4><a href="${root}about.html">Our story</a><a href="${root}catalogues.html">Our catalogues</a><a
          href="${root}categories.html">Browse all products</a><a href="${root}index.html#order-process">How to order</a>
      </div>
      <div>
        <h4>HELP & SUPPORT</h4><a href="${root}contact.html">Get a quote</a><a href="${root}contact.html">Artwork assistance</a><a
          href="${root}contact.html">Delivery enquiries</a><a href="mailto:info@edenday.ae">Email our team</a>
      </div>
      <div>
        <h4>CONTACT</h4><a href="tel:+971568258470">+971 56 825 8470</a><a
          href="mailto:info@edenday.ae">info@edenday.ae</a>
        <p>Ajman, United Arab Emirates</p>
      </div>
    </div>
    <div class="footer-contact-panel">
      <div class="footer-panel-brand"><a class="brand brand-footer" href="${root}index.html"
          aria-label="EDENDAY BRANDING &amp; ADVERTISING home"><img class="brand-logo" src="${root}img/Logo.png"
            alt="EDENDAY BRANDING &amp; ADVERTISING"></a>
        <p>Good ideas deserve<br>good things to hold.</p>
        <div class="socials"><a href="${root}contact.html" aria-label="Instagram">ig</a><a href="${root}contact.html"
            aria-label="LinkedIn">in</a><a href="${root}work.html" aria-label="Our work">&#8599;</a></div>
      </div>
      <div class="footer-panel-note"><span>MADE WITH CARE IN Ajman</span>
        <p>Trusted by brands across the UAE to make thoughtful print, packaging and paper goods.</p>
      </div>
      <div class="footer-project-cta"><span class="footer-project-eyebrow">HAVE A PROJECT IN MIND?</span>
        <p>Tell us what you are making. We will help plan the next step.</p><a href="${root}contact.html">Start a conversation
          <span aria-hidden="true">-&gt;</span></a>
      </div>
    </div>
    <div class="footer-bottom"><span>© 2026 EDENDAY BRANDING &amp; ADVERTISING. All Rights Reserved. <span
          class="footer-credit">Design &amp; Development by <a class="footer-credit-link" href="https://itsmathewtj.github.io/TWODLE_MEDIA/" target="_blank" rel="noopener noreferrer">twopdle media</a>.</span></span>
      <div><a href="${root}contact.html" data-no-contact-modal>Contact</a><a href="${root}faqs.html">FAQs</a><a
          href="${root}terms-and-conditions.html">Terms &amp; Conditions</a><a href="${root}privacy-policy.html">Privacy Policy</a><a
          href="${root}index.html">Back to top &#8593;</a></div><div class="footer-payment-methods" aria-label="Accepted payment methods"><img src="${root}img/visa.png" alt="visa" loading="lazy"><img src="${root}img/mastercard.png" alt="mastercard" loading="lazy"><img src="${root}img/americanexpress.png" alt="americanexpress" loading="lazy"><img src="${root}img/unionpay.png" alt="unionpay" loading="lazy"><img src="${root}img/jaywan.png" alt="jaywan" loading="lazy"><img src="${root}img/applepay.png" alt="applepay" loading="lazy"><img src="${root}img/googlepay.png" alt="googlepay" loading="lazy"><img src="${root}img/tabby.png" alt="tabby" loading="lazy"><img src="${root}img/tamara.png" alt="tamara" loading="lazy"></div><span>GOOD PAPER. GOOD PEOPLE.</span>
    </div>
  </footer>
  `;
  const footer = `${homepageFooter}`;
  const page = document.querySelector('[data-more-service-key]');
  const enableMobileServiceDropdown = () => document.querySelectorAll('.ms-nav-dropdown > a').forEach(link => {
    if (link.dataset.mobileDropdownBound) return;
    link.dataset.mobileDropdownBound = 'true';
    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');
    link.addEventListener('click', event => {
      if (!window.matchMedia('(max-width: 760px)').matches) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const dropdown = link.closest('.ms-nav-dropdown');
      const open = dropdown.classList.toggle('open');
      link.setAttribute('aria-expanded', String(open));
    }, true);
  });
  enableMobileServiceDropdown();
  if (!page) return;
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);
  enableMobileServiceDropdown();
  const key = page.dataset.moreServiceKey;
  if (key === 'all') {
    document.title = 'More Services | EDENDAY BRANDING & ADVERTISING';
    page.innerHTML = `<main class="ms-main"><nav class="ms-breadcrumb"><a href="${root}index.html">Home</a><span>/</span><span>More services</span></nav><section class="ms-intro"><p class="ms-eyebrow">DIGITAL / BRAND / CREATIVE</p><h1>More ways to<br><em>make your mark.</em></h1><p>Explore complementary services for a clearer brand, a stronger online presence and more useful customer experiences.</p></section><section class="ms-grid-section"><div class="ms-grid-heading"><span>IDEAS INTO ACTION</span><p>Choose a service to see how we can shape it around your goals.</p></div><div class="ms-grid">${cards()}</div></section><section class="ms-cta"><p>ONE CONNECTED CREATIVE PARTNER</p><h2>Let's build what<br><em>comes next.</em></h2><a href="${root}contact.html">TELL US ABOUT YOUR PROJECT <span>&#8599;</span></a></section></main>`;
    return;
  }
  const item = items.find(entry => entry.id === key);
  if (!item) return;
  document.title = `${item.title} | EDENDAY BRANDING & ADVERTISING`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', item.intro);
  page.innerHTML = `<main class="ms-main"><nav class="ms-breadcrumb"><a href="${root}index.html">Home</a><span>/</span><a href="index.html">More services</a><span>/</span><span>${esc(item.title)}</span></nav><section class="ms-detail-hero"><div class="ms-detail-copy"><p class="ms-eyebrow">EDENDAY / MORE SERVICES / ${String(items.indexOf(item) + 1).padStart(2, '0')}</p><h1>${esc(item.title)}<br><em>${esc(item.accent)}</em></h1><p>${esc(item.intro)}</p><div class="ms-detail-actions"><a href="${root}contact.html?service=${encodeURIComponent(item.title)}" class="ms-primary">LET'S TALK ABOUT IT <span>&#8599;</span></a><a class="ms-secondary" href="#service-capabilities">EXPLORE THE DETAILS <span>&#8595;</span></a></div></div><figure class="ms-detail-art"><img src="https://images.unsplash.com/${item.image}?auto=format&amp;fit=crop&amp;w=1800&amp;q=88" alt="${esc(item.imageAlt)}" fetchpriority="high"><span class="ms-image-shade" aria-hidden="true"></span><span class="ms-orbit ms-orbit-one" aria-hidden="true"></span><span class="ms-orbit ms-orbit-two" aria-hidden="true"></span><span class="ms-art-label">EDENDAY<br><b>${esc(item.title.toUpperCase())}</b></span><span class="ms-art-word">${esc(item.label.split(' ')[0])}<br><em>${esc(item.label.split(' ').slice(1).join(' '))}</em></span><figcaption class="ms-art-index">${String(items.indexOf(item) + 1).padStart(2, '0')} / ${esc(item.title.toUpperCase())} / AJMAN</figcaption></figure></section><section class="ms-detail-services" id="service-capabilities"><div><p class="ms-eyebrow">THE WORK, IN FOCUS</p><h2>What we shape<br><em>with you.</em></h2><p class="ms-capability-intro">${esc(item.supporting)}</p></div><div class="ms-area-list">${item.areas.map((area, i) => `<article><span>0${i + 1}</span><h3>${esc(area)}</h3><i aria-hidden="true">&#8599;</i></article>`).join('')}</div></section><section class="ms-detail-gallery"><div class="ms-gallery-heading"><div><p class="ms-eyebrow">IDEAS, MADE VISIBLE</p><h2>A closer look at<br><em>${esc(item.title)}.</em></h2></div><p>Explore how ${esc(item.areas[1].toLowerCase())} gives ${esc(item.title.toLowerCase())} a clear, consistent direction.</p></div><div class="ms-gallery-grid">${item.gallery.map((image, i) => `<figure><img src="https://images.unsplash.com/${image}?auto=format&amp;fit=crop&amp;w=1200&amp;q=85" alt="${esc(item.title)} - ${esc(item.areas[i])}" loading="lazy" decoding="async"><figcaption><span>0${i + 1}</span><strong>${esc(item.areas[i])}</strong></figcaption></figure>`).join('')}</div></section></main>`;
})();
