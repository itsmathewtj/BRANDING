(() => {
  const items = [
    { id: 'digital-marketing', title: 'Digital marketing', label: 'Reach the right people', accent: 'with a clearer signal.', intro: 'Bring campaign planning, creative production and channel choices into one connected digital marketing plan. We help your brand show up with a consistent voice and useful content.', image: 'photo-1460925895917-afdab827c52f', imageAlt: 'Laptop showing a digital marketing performance dashboard', gallery: ['photo-1553877522-43269d4ea984', 'photo-1552664730-d307ca884978'], supporting: 'Audience and channel choices guide the plan, so campaign creative reaches people with a clear message.', areas: ['Campaign planning and channel mix', 'Creative assets for digital placements', 'Audience-focused messaging and rollout'] },
    { id: 'web-development', title: 'Web development', label: 'A better home', accent: 'for your brand online.', intro: 'Turn your website into a clear, responsive experience that introduces your business, guides visitors and makes the next step easy.', image: 'photo-1498050108023-c5249f4df085', imageAlt: 'Web developer working at a laptop in a bright workspace', gallery: ['photo-1507238691740-187a5b1d37b8', 'photo-1487014679447-9f8336841d58'], supporting: 'From first page structure to polished responsive layouts, each component is designed to make browsing and enquiry simple.', areas: ['Responsive business websites', 'Landing pages for launches and campaigns', 'Content structure and enquiry paths'] },
    { id: 'app-development', title: 'App development', label: 'Useful ideas', accent: 'made easier to reach.', intro: 'Shape digital product experiences around what your customers need to do. From early structure to launch-ready interfaces, we make the journey feel considered.', image: 'photo-1512941937669-90a1b58e7e9c', imageAlt: 'Smartphone displaying a mobile app interface', gallery: ['photo-1551650975-87deedd944c3', 'photo-1512499617640-c74ae3a79d37'], supporting: 'We map the key tasks first, then shape clear screens and feedback states for a smooth mobile experience.', areas: ['Product planning and user flows', 'Mobile-first interface development', 'Quality checks across common devices'] },
    { id: 'content-creation', title: 'Content creation', label: 'Give good ideas', accent: 'a voice of their own.', intro: 'Create purposeful copy and visual content for your website, campaigns and social channels, with a consistent tone that sounds like your brand.', image: 'photo-1542435503-956c469947f6', imageAlt: 'Creative writing and content planning at a notebook desk', gallery: ['photo-1455390582262-044cdead277a', 'photo-1506784983877-45594efa4cbe'], supporting: 'Editorial and campaign assets can be planned together, giving each channel a consistent voice and visual rhythm.', areas: ['Brand and campaign copywriting', 'Short-form and editorial content', 'Creative direction for content shoots'] },
    { id: 'seo', title: 'SEO services', label: 'Help the right audience', accent: 'find their way to you.', intro: 'Build a stronger search foundation with useful page content, clear site structure and practical improvements shaped around the way customers search.', image: 'photo-1432888622747-4eb9a8efeb07', imageAlt: 'Search optimization work on a laptop screen', gallery: ['photo-1562577309-4932fdd64cd1', 'photo-1516321318423-f06f85e504b3'], supporting: 'Search intent, on-page structure and local discovery work together to connect useful content with relevant searches.', areas: ['Search intent and keyword mapping', 'On-page content and metadata', 'Technical and local search improvements'] },
    { id: 'ui-ux', title: 'UI/UX design', label: 'Make every interaction', accent: 'feel considered.', intro: 'Plan digital journeys that are easy to understand and pleasant to use, pairing clear information with a visual language that fits your business.', image: 'photo-1586717791821-3f44a563fa4c', imageAlt: 'Designer sketching a digital interface and user experience', gallery: ['photo-1559028012-481c04fa702d', 'photo-1531403009284-440f080d1e12'], supporting: 'Research and prototype feedback help remove friction, clarify choices and keep each screen consistent across devices.', areas: ['User journeys and wireframes', 'Responsive interface systems', 'Prototypes and usability refinement'] },
    { id: 'brand-identity', title: 'Brand identity', label: 'Make your difference', accent: 'easy to recognise.', intro: 'Develop a coherent identity system that helps your business look and sound consistent across print, digital, packaging and customer touchpoints.', image: 'photo-1558655146-364adaf1fcc9', imageAlt: 'Brand identity elements and visual design materials', gallery: ['photo-1523726491678-bf852e717f6a', 'photo-1634942536790-2533906f3d2e'], supporting: 'A flexible system brings your mark, typography, colour and graphic elements together across every customer touchpoint.', areas: ['Visual direction and identity systems', 'Colour, type and graphic language', 'Practical brand usage guidelines'] },
    { id: 'analytics', title: 'Analytics', label: 'Turn activity', accent: 'into useful insight.', intro: 'Understand how people find and use your digital channels. Clear measurement helps teams see what is working and decide what to improve next.', image: 'photo-1551288049-bebda4e38f71', imageAlt: 'Analytics charts and data visualizations on a dashboard', gallery: ['photo-1543286386-713bdd548da4', 'photo-1504868584819-f8e8b4b6d7e3'], supporting: 'Reliable event tracking and concise reporting reveal where visitors engage and what deserves attention next.', areas: ['Measurement goals and event setup', 'Channel and campaign reporting', 'Performance reviews with next steps'] },
    { id: 'logo-design', title: 'Logo design', label: 'A distinctive mark', accent: 'for every application.', intro: 'Create a logo that feels right for your business and works across the places people encounter it, from a small screen to a printed sign.', image: 'photo-1572044162444-ad60f128bdea', imageAlt: 'Graphic designer creating a visual identity on a tablet', gallery: ['photo-1626785774573-4b799315345d', 'photo-1618005182384-a83a8bd57fbe'], supporting: 'We refine concepts into versatile marks, then prepare files that reproduce cleanly at every size.', areas: ['Concept development and refinement', 'Responsive logo variations', 'Production-ready files for print and web'] },
    { id: 'poster-design', title: 'Poster design', label: 'Make a moment', accent: 'hard to miss.', intro: 'Bring a campaign, event or announcement to life with a strong visual hierarchy and artwork prepared for its intended print or digital format.', image: 'photo-1545235617-9465d2a55698', imageAlt: 'Bold printed poster artwork displayed on a wall', gallery: ['photo-1509223197845-458d87318791', 'photo-1541701494587-cb58502866ab'], supporting: 'Clear hierarchy, purposeful imagery and print-ready specifications help your message stand out at a glance.', areas: ['Campaign and event poster concepts', 'Print-ready artwork and sizing', 'Coordinated supporting graphics'] },
    { id: 'videography', title: 'Videography', label: 'Stories in motion', accent: 'made for your audience.', intro: 'Plan and produce video content that introduces your people, products and process in a way that feels natural to your brand and channel.', image: 'photo-1500883004191-41545391b020', imageAlt: 'Video camera prepared for a professional shoot', gallery: ['photo-1492619375914-88005aa9e8fb', 'photo-1485846234645-a62644f84728'], supporting: 'A focused shoot plan keeps production efficient, while edits are tailored to where each story will be watched.', areas: ['Concept, shot planning and direction', 'Brand and product video production', 'Social edits and delivery formats'] },
    { id: 'brand-promotion', title: 'Brand promotion', label: 'Bring your brand', accent: 'into the conversation.', intro: 'Connect promotional campaigns with the right message, materials and moments so more people can discover and remember your business.', image: 'photo-1531058020387-3be344556be6', imageAlt: 'Branded activation and event experience for an audience', gallery: ['photo-1511795409834-ef04bbd61622', 'photo-1492684223066-81342ee5ff30'], supporting: 'Campaign themes, physical touchpoints and digital assets are coordinated to make a promotion feel consistent.', areas: ['Promotional campaign concepts', 'Branded materials and giveaways', 'Launch and event support'] },
    { id: 'social-media-handling', title: 'Social media management', label: 'Show up consistently', accent: 'where your audience is.', intro: 'Keep your social presence organised with a practical content plan, on-brand creative and a steady publishing rhythm across relevant channels.', image: 'photo-1611262588024-d12430b98920', imageAlt: 'Social media content being created on a smartphone', gallery: ['photo-1611162616305-c69b3fa7fbe0', 'photo-1611926653458-09294b3142bf'], supporting: 'Planned publishing keeps messaging regular, while channel-specific creative gives each post a natural place in the feed.', areas: ['Content calendar and channel planning', 'Post design, copy and scheduling', 'Community and performance summaries'] }
  ];
  const serviceSeo = {
    'digital-marketing': {
      title: 'Digital Marketing Agency in UAE | EDENDAY', primary: 'digital marketing agency UAE', keywords: ['digital marketing agency UAE', 'digital marketing company Dubai', 'online marketing services UAE', 'digital marketing solutions Ajman', 'business digital marketing services UAE'],
      description: 'Digital marketing for UAE businesses with campaign planning, channel selection, creative assets and performance review. EDENDAY serves clients from Ajman.',
      overview: 'Start with the business goal, audience and channels that make sense for the campaign. EDENDAY can bring planning, message development and creative production into one brief, then review available performance data to guide the next step. The approach is suitable for businesses in Ajman and across the UAE that need connected online marketing support.',
      benefits: ['A campaign plan tied to a clear business objective', 'Consistent messages and creative across selected channels', 'A practical review of results and next actions'],
      faqs: [['What can digital marketing support include?', 'Work can include campaign planning, channel selection, creative assets and performance review. The scope depends on your goals, audience and existing channels.'], ['Can you support a business outside Ajman?', 'EDENDAY is based in Ajman and serves businesses across the UAE. Share your market, target audience and requirements so the team can discuss a suitable scope.']],
      related: ['seo', 'analytics', 'content-creation'], traditional: [['../services/printing-advertising.html', 'Printing and advertising materials']]
    },
    'web-development': {
      title: 'Web Development Company in UAE | EDENDAY', primary: 'web development company UAE', keywords: ['web development company UAE', 'website development Dubai', 'web design company UAE', 'professional website developers UAE', 'business website development UAE'],
      description: 'Responsive business website development with clear page structure and enquiry paths. EDENDAY supports UAE businesses from its Ajman base.',
      overview: 'A business website should help visitors understand what you offer and what to do next. EDENDAY works through page structure, responsive layouts and enquiry paths so the experience is clear on desktop and mobile. Website development in the UAE can be scoped around a new business site, campaign landing pages or improvements to an existing experience.',
      benefits: ['A page structure shaped around visitor tasks', 'Responsive layouts for common screen sizes', 'Clear content and enquiry journeys'],
      faqs: [['What information should I prepare for a website project?', 'Bring your business goals, audience, existing brand materials, required pages and any functionality needs. These help define a useful first scope.'], ['Can you help improve an existing website?', 'Yes. The team can discuss the current site, identify priority content or experience issues and agree on a practical improvement scope.']],
      related: ['ui-ux', 'seo', 'content-creation'], traditional: [['../services/printing-advertising.html', 'Printed brand materials']]
    },
    'app-development': {
      title: 'Mobile App Development Company in UAE | EDENDAY', primary: 'mobile app development UAE', keywords: ['mobile app development UAE', 'Android app development Dubai', 'iOS app development UAE', 'custom mobile application development UAE', 'mobile app development company UAE'],
      description: 'Plan mobile app requirements, user flows and mobile-first screens with EDENDAY in Ajman, serving businesses across the UAE.',
      overview: 'App work begins by clarifying what people need to accomplish, which features matter first and how the product should respond. EDENDAY can help with product planning, user flows, mobile-first interface development and quality checks across common devices. Platform requirements, integrations and release needs are confirmed during project scoping.',
      benefits: ['User flows that keep key tasks easy to follow', 'A consistent mobile-first interface direction', 'Early agreement on platform, features and project scope'],
      faqs: [['Do you develop Android and iOS apps?', 'Platform requirements are discussed during scoping. Share the intended users, essential features and target platforms so the team can assess the project.'], ['Can you help before development begins?', 'Yes. Product planning, user flows and interface direction can help clarify requirements before a build scope is agreed.']],
      related: ['ui-ux', 'web-development', 'analytics'], traditional: [['../services/promotional-gifts.html', 'Promotional products for app launches']]
    },
    'content-creation': {
      title: 'Content Creation Agency in UAE | EDENDAY', primary: 'content creation agency UAE', keywords: ['content creation agency UAE', 'professional content creation Dubai', 'business content creation UAE', 'creative content production UAE', 'brand content creation services'],
      description: 'On-brand website, campaign and social content planning for UAE businesses. EDENDAY supports content production from its Ajman base.',
      overview: 'Useful content starts with the audience, message and channel. EDENDAY helps shape copy and visual direction for business websites, campaigns and social media, keeping the voice and look connected across touchpoints. Content scope can include editorial planning, short-form copy and creative direction for a production brief.',
      benefits: ['A consistent brand voice across selected channels', 'Content planned around audience and purpose', 'Creative direction connected to campaign needs'],
      faqs: [['What types of content can you help create?', 'Depending on the brief, support can include website and campaign copy, short-form content, editorial planning and creative direction.'], ['Can content be prepared for social media?', 'Yes. The team can plan content for relevant social channels and coordinate it with social media management or video requirements.']],
      related: ['social-media-handling', 'videography', 'brand-identity'], traditional: [['../services/printing-advertising.html', 'Printed campaign materials']]
    },
    seo: {
      title: 'SEO Company in UAE | EDENDAY', primary: 'SEO company UAE', keywords: ['SEO company UAE', 'SEO agency Dubai', 'professional SEO services UAE', 'local SEO services UAE', 'search engine optimization company UAE', 'website SEO optimization UAE'],
      description: 'SEO services for UAE businesses, covering on-page structure, useful content and local search foundations. EDENDAY is based in Ajman.',
      overview: 'Search optimization connects customer intent with pages that are clear, useful and technically accessible. EDENDAY can review search intent, page content, metadata, internal links and local discovery foundations, then prioritize work around the site and available evidence. SEO is an ongoing process; rankings and timing depend on competition, site condition and implementation.',
      benefits: ['Priorities based on search intent and site condition', 'Clearer page structure and internal connections', 'Local search foundations for an Ajman-based business serving the UAE'],
      faqs: [['What does an SEO project usually review?', 'A review can cover page titles and descriptions, headings, content usefulness, internal links, crawlability, local information and measurement setup.'], ['Can SEO guarantee a first-page ranking?', 'No. Search rankings depend on many factors and cannot be guaranteed. The work focuses on sustainable improvements and tracking evidence over time.']],
      related: ['digital-marketing', 'analytics', 'web-development'], traditional: [['../services/printing-advertising.html', 'Brand and advertising services']]
    },
    'ui-ux': {
      title: 'UI/UX Design Agency in UAE | EDENDAY', primary: 'UI UX design agency UAE', keywords: ['UI UX design agency UAE', 'UI design company Dubai', 'UX design services UAE', 'website UI UX design UAE', 'mobile app UI UX design UAE'],
      description: 'Plan user journeys, wireframes and responsive website or app interfaces with EDENDAY, serving UAE businesses from Ajman.',
      overview: 'Good digital experiences make information easier to understand and tasks easier to complete. EDENDAY can map user journeys, develop wireframes, shape responsive interface systems and refine prototypes using feedback. The design scope can support a website, mobile app or a focused set of customer flows.',
      benefits: ['Key tasks and user journeys clarified early', 'Consistent interface patterns across screens', 'Prototypes that help teams review direction before build'],
      faqs: [['What is included in UI/UX design?', 'Depending on project needs, work can include user journeys, wireframes, interface design, responsive patterns and prototype refinement.'], ['Can you work on both websites and mobile apps?', 'Yes. The scope can focus on a website, an app or connected digital journeys, based on your project requirements.']],
      related: ['web-development', 'app-development', 'brand-identity'], traditional: [['../services/printing-advertising.html', 'Consistent printed brand touchpoints']]
    },
    'brand-identity': {
      title: 'Brand Identity Design in UAE | EDENDAY', primary: 'brand identity design UAE', keywords: ['brand identity design UAE', 'branding agency Dubai', 'corporate identity design UAE', 'brand strategy services UAE', 'business branding company UAE'],
      description: 'Develop a consistent identity across logo, typography, colour and usage guidance. EDENDAY supports UAE businesses from Ajman.',
      overview: 'A useful identity system gives a business a recognizable and consistent way to communicate. EDENDAY develops visual direction, logo applications, typography, colour and graphic elements into a system that can work across digital pages, packaging and printed materials. The project begins with your audience, business context and the touchpoints that matter most.',
      benefits: ['A consistent visual language across channels', 'Clear guidance for everyday brand use', 'Identity choices considered for both print and digital applications'],
      faqs: [['What can a brand identity project include?', 'A scope may include visual direction, logo applications, colour and type choices, graphic elements and practical usage guidance.'], ['Can the identity be applied to print and packaging?', 'Yes. Print and packaging requirements can inform the identity system, with related production support available from EDENDAY.']],
      related: ['logo-design', 'poster-design', 'content-creation'], traditional: [['../services/printing-advertising.html', 'Corporate printing'], ['../services/packaging-solutions.html', 'Custom packaging']]
    },
    analytics: {
      title: 'Digital Marketing Analytics in UAE | EDENDAY', primary: 'digital marketing analytics UAE', keywords: ['digital marketing analytics UAE', 'website analytics services UAE', 'business analytics solutions UAE', 'marketing performance analytics', 'data analytics and reporting services UAE'],
      description: 'Plan measurement goals, event tracking and campaign reporting with EDENDAY in Ajman. Platform access and consent needs are scoped per project.',
      overview: 'Analytics is most useful when teams agree what decisions the data should support. EDENDAY can help define measurement goals, map relevant events and organize channel or campaign reporting into a review with practical next steps. Platform access, consent requirements and available data are checked before any tracking work is scoped.',
      benefits: ['Measurement linked to business questions', 'Clearer views of channel and campaign activity', 'Reporting that ends with prioritized next steps'],
      faqs: [['Can you set up website analytics tracking?', 'Tracking requirements depend on the site, analytics platform, account access and consent setup. These are reviewed before implementation is agreed.'], ['What can an analytics review show?', 'A review can summarize agreed events, channel activity and campaign performance, then identify questions or improvements for the next period.']],
      related: ['digital-marketing', 'seo', 'web-development'], traditional: [['../contact.html', 'Discuss project measurement']]
    },
    'logo-design': {
      title: 'Logo Design Company in UAE | EDENDAY', primary: 'logo design company UAE', keywords: ['logo design company UAE', 'professional logo designers Dubai', 'custom logo design UAE', 'corporate logo design UAE', 'business logo design services'],
      description: 'Custom logo design with practical variations and files for print and web. EDENDAY works with businesses in Ajman and across the UAE.',
      overview: 'A logo needs to remain recognizable in the places customers see it, from a small digital profile to packaging or a printed sign. EDENDAY takes a brief through concept development and refinement, then prepares suitable variations and production-ready files for agreed applications.',
      benefits: ['Concepts grounded in your business and audience', 'Logo variations suited to common applications', 'Files prepared for agreed print and digital uses'],
      faqs: [['What should I share before a logo project?', 'Share your business context, audience, preferred applications, existing brand materials and any visual references that help explain the direction.'], ['Can the logo be prepared for printing?', 'Yes. File delivery can include versions for agreed print and digital applications, with production requirements discussed during the project.']],
      related: ['brand-identity', 'poster-design', 'web-development'], traditional: [['../services/printing-advertising.html', 'Business cards and print applications']]
    },
    'poster-design': {
      title: 'Poster Design Services in UAE | EDENDAY', primary: 'poster design services UAE', keywords: ['poster design services UAE', 'advertising poster design Dubai', 'promotional poster design UAE', 'custom poster design company UAE', 'business advertising graphic design UAE'],
      description: 'Campaign and event poster design with clear hierarchy and artwork for print or digital use. EDENDAY serves UAE businesses from Ajman.',
      overview: 'A poster has a short time to communicate its message. EDENDAY helps organize the headline, supporting details and imagery into a clear visual hierarchy, then prepares artwork for the intended size and print or digital placement. Event dates, campaign content and brand guidelines can shape the design brief.',
      benefits: ['The key message is easy to scan', 'Artwork matches the intended format and placement', 'Visuals can align with related campaign materials'],
      faqs: [['Can a poster be designed for both print and social channels?', 'The brief can include multiple sizes or placements. Each output is prepared for its intended use and confirmed during scoping.'], ['What details should I provide?', 'Share the message, audience, dates, required information, brand assets, final sizes and where the poster will appear.']],
      related: ['brand-promotion', 'content-creation', 'brand-identity'], traditional: [['../services/printing-advertising.html', 'Poster and advertising printing'], ['../products/signage/index.html', 'Signage and displays']]
    },
    videography: {
      title: 'Corporate Videography in UAE | EDENDAY', primary: 'videography services UAE', keywords: ['videography services UAE', 'corporate videography Dubai', 'promotional video production UAE', 'business video production UAE', 'commercial video production UAE'],
      description: 'Plan brand, product and promotional videos with EDENDAY, from shoot brief to channel-ready edits for UAE businesses.',
      overview: 'A useful video begins with a clear audience, message and viewing context. EDENDAY can help shape a concept and shot plan, coordinate production and prepare edits for agreed channels and formats. Location, access, schedule, talent and final deliverables are discussed before a shoot is confirmed.',
      benefits: ['A focused brief and shot plan before production', 'Visual direction aligned with the brand and audience', 'Edits considered for agreed channels and aspect ratios'],
      faqs: [['What types of business video can you discuss?', 'Project ideas may include brand introductions, product stories, promotional content and event coverage, depending on the brief and production requirements.'], ['Can one shoot provide edits for different channels?', 'The intended channels and formats can be planned in advance so the scope accounts for the required versions.']],
      related: ['content-creation', 'social-media-handling', 'brand-promotion'], traditional: [['../services/event-coordination.html', 'Event coordination and branding']]
    },
    'brand-promotion': {
      title: 'Brand Promotion Company in UAE | EDENDAY', primary: 'brand promotion company UAE', keywords: ['brand promotion company UAE', 'brand advertising services Dubai', 'business promotion UAE', 'promotional advertising solutions UAE', 'corporate brand promotion services'],
      description: 'Connect promotional campaigns with a clear message, creative assets and brand touchpoints. EDENDAY supports UAE businesses from Ajman.',
      overview: 'Promotion works best when the message, audience and campaign touchpoints feel connected. EDENDAY can help develop campaign concepts and coordinate digital creative with printed materials, branded giveaways or event activity where they fit the brief. Goals, timing, channels and production needs are agreed before work begins.',
      benefits: ['Campaign elements planned around one central message', 'Digital and physical touchpoints considered together', 'Materials and timing scoped to the campaign needs'],
      faqs: [['What can a brand promotion brief cover?', 'A brief can define campaign goals, target audience, key message, timing, channels and any print, promotional product or event requirements.'], ['Can promotion include printed items or gifts?', 'Yes. Where useful, campaigns can connect to EDENDAY printing, packaging, corporate gifts and event services.']],
      related: ['poster-design', 'social-media-handling', 'digital-marketing'], traditional: [['../services/promotional-gifts.html', 'Promotional gifts'], ['../services/printing-advertising.html', 'Advertising materials']]
    },
    'social-media-handling': {
      title: 'Social Media Management in UAE | EDENDAY', primary: 'social media management UAE', keywords: ['social media management UAE', 'social media marketing agency Dubai', 'Instagram management UAE', 'social media advertising services UAE', 'business social media management UAE', 'social media content management UAE'],
      description: 'Plan social content, create on-brand posts and organize publishing. EDENDAY supports social media management for UAE businesses from Ajman.',
      overview: 'A steady social presence needs a workable plan and content that fits each channel. EDENDAY can organize a content calendar, shape post copy and creative, schedule agreed content and provide community or performance summaries. Channels, publishing frequency, approvals and response responsibilities are defined with each client.',
      benefits: ['A realistic publishing plan and approval rhythm', 'Channel-specific copy and creative', 'Clear summaries of activity and agreed performance measures'],
      faqs: [['Which social platforms can you support?', 'Platform selection depends on your audience, goals and available content. The team can discuss suitable channels and a manageable publishing scope.'], ['Does management include replying to every message?', 'Community response responsibilities and operating hours must be agreed during scoping; they are not assumed as part of every plan.']],
      related: ['content-creation', 'videography', 'digital-marketing'], traditional: [['../services/promotional-gifts.html', 'Branded promotional products']]
    }
  };
  const root = '../';
  const esc = (value) => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const href = item => `${item.id}.html`;
  const cards = () => items.map((item, index) => `<a class="ms-card" href="${href(item)}" aria-label="View ${esc(item.title)} details"><span class="ms-card-visual"><img src="https://images.unsplash.com/${item.image}?auto=format&amp;fit=crop&amp;w=1000&amp;q=86" alt="${esc(item.imageAlt)}" loading="lazy" decoding="async"><span class="ms-card-index">${String(index + 1).padStart(2, '0')} / BRAND &amp; DIGITAL</span><span class="ms-card-mark" aria-hidden="true">&#8599;</span></span><span class="ms-card-copy"><h3>${esc(item.title)}</h3><p>${esc(item.label)} ${esc(item.accent)}</p><span class="ms-card-cta">Explore service <b aria-hidden="true">&#8594;</b></span></span></a>`).join('');
  const homeGrid = document.querySelector('[data-more-services-grid]');
  if (homeGrid) homeGrid.innerHTML = items.map((item, index) => `<article class="home-category-card home-service-card"><img src="https://images.unsplash.com/${item.image}?auto=format&amp;fit=crop&amp;w=1200&amp;q=85" alt="${esc(item.imageAlt)}" loading="lazy" decoding="async"><span class="home-category-count">${String(index + 1).padStart(2, '0')} / BRAND &amp; DIGITAL</span><a class="home-service-card-link" href="more-services/${href(item)}" aria-label="View ${esc(item.title)} details"><div><h3>${esc(item.title)}</h3><p>${esc(item.label)} ${esc(item.accent)}</p><b aria-hidden="true">&#8599;</b></div></a></article>`).join('');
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
      <div class="nav-dropdown ms-nav-dropdown"><a href="${root}categories.html">Services <span class="nav-caret">&darr;</span></a><div class="nav-submenu ms-nav-menu"><a href="${root}products/books/index.html">Print &amp; publications</a><a href="${root}products/packaging/index.html">Packaging &amp; labels</a><a href="${root}products/invitations/index.html">Invitations &amp; gifts</a><strong>MORE SERVICES</strong><a href="${root}more-services/digital-marketing.html">Digital marketing</a><a href="${root}more-services/web-development.html">Web development</a><a href="${root}more-services/app-development.html">App development</a><a href="${root}more-services/content-creation.html">Content creation</a><a href="${root}more-services/seo.html">SEO services</a><a href="${root}more-services/ui-ux.html">UI/UX design</a><a href="${root}more-services/brand-identity.html">Brand identity</a><a href="${root}more-services/analytics.html">Analytics</a><a href="${root}more-services/logo-design.html">Logo design</a><a href="${root}more-services/poster-design.html">Poster design</a><a href="${root}more-services/videography.html">Videography</a><a href="${root}more-services/brand-promotion.html">Brand promotion</a><a href="${root}more-services/social-media-handling.html">Social media management</a><a class="ms-nav-all" href="${root}more-services/index.html">Explore all services <span>&#8599;</span></a></div></div>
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
          href="${root}contact.html">Delivery enquiries</a><a href="mailto:info@edendaybranding.com">Email our team</a>
      </div>
      <div>
        <h4>CONTACT</h4><a href="tel:+971568258470">+971 56 825 8470</a><a
          href="mailto:info@edendaybranding.com">info@edendaybranding.com,</a>
        <a href="mailto:sales@edendaybranding.com">sales@edendaybranding.com,</a>
        <a href="mailto:admin@edendaybranding.com">admin@edendaybranding.com</a>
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
    <div class="footer-bottom"><span>Â© 2026 EDENDAY BRANDING &amp; ADVERTISING. All Rights Reserved. <span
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
    const dropdown = link.closest('.ms-nav-dropdown');
    const submenu = dropdown?.querySelector('.ms-nav-menu');
    if (submenu) {
      if (!submenu.id) submenu.id = 'mobile-services-menu';
      link.setAttribute('aria-controls', submenu.id);
    }
    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');
    link.addEventListener('click', event => {
      if (!window.matchMedia('(max-width: 1180px)').matches) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      document.querySelectorAll('.ms-nav-dropdown.open').forEach(otherDropdown => {
        if (otherDropdown === dropdown) return;
        otherDropdown.classList.remove('open');
        otherDropdown.querySelector(':scope > a')?.setAttribute('aria-expanded', 'false');
      });
      const open = dropdown.classList.toggle('open');
      link.setAttribute('aria-expanded', String(open));
    }, true);
    link.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !dropdown.classList.contains('open')) return;
      event.preventDefault();
      dropdown.classList.remove('open');
      link.setAttribute('aria-expanded', 'false');
      link.focus();
    });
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
  const seo = serviceSeo[item.id];
  document.title = seo.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', seo.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', seo.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', seo.description);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', seo.title);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', seo.description);
  page.innerHTML = `<main class="ms-main"><nav class="ms-breadcrumb"><a href="${root}index.html">Home</a><span>/</span><a href="index.html">More services</a><span>/</span><span>${esc(item.title)}</span></nav><section class="ms-detail-hero"><div class="ms-detail-copy"><p class="ms-eyebrow">EDENDAY / MORE SERVICES / ${String(items.indexOf(item) + 1).padStart(2, '0')}</p><h1>${esc(item.title)}<br><em>${esc(item.accent)}</em></h1><p>${esc(item.intro)}</p><div class="ms-detail-actions"><a href="${root}contact.html?service=${encodeURIComponent(item.title)}" class="ms-primary">LET'S TALK ABOUT IT <span>&#8599;</span></a><a class="ms-secondary" href="#service-capabilities">EXPLORE THE DETAILS <span>&#8595;</span></a></div></div><figure class="ms-detail-art"><img src="https://images.unsplash.com/${item.image}?auto=format&amp;fit=crop&amp;w=1800&amp;q=88" alt="${esc(item.imageAlt)}" fetchpriority="high" decoding="async"><span class="ms-image-shade" aria-hidden="true"></span><span class="ms-orbit ms-orbit-one" aria-hidden="true"></span><span class="ms-orbit ms-orbit-two" aria-hidden="true"></span><span class="ms-art-label">EDENDAY<br><b>${esc(item.title.toUpperCase())}</b></span><span class="ms-art-word">${esc(item.label.split(' ')[0])}<br><em>${esc(item.label.split(' ').slice(1).join(' '))}</em></span><figcaption class="ms-art-index">${String(items.indexOf(item) + 1).padStart(2, '0')} / ${esc(item.title.toUpperCase())} / AJMAN</figcaption></figure></section><section class="ms-detail-services" id="service-capabilities"><div><p class="ms-eyebrow">THE WORK, IN FOCUS</p><h2>What we shape<br><em>with you.</em></h2><p class="ms-capability-intro">${esc(item.supporting)}</p></div><div class="ms-area-list">${item.areas.map((area, i) => `<article><span>0${i + 1}</span><h3>${esc(area)}</h3><i aria-hidden="true">&#8599;</i></article>`).join('')}</div></section><section class="ms-detail-gallery"><div class="ms-gallery-heading"><div><p class="ms-eyebrow">IDEAS, MADE VISIBLE</p><h2>A closer look at<br><em>${esc(item.title)}.</em></h2></div><p>Explore how ${esc(item.areas[1].toLowerCase())} gives ${esc(item.title.toLowerCase())} a clear, consistent direction.</p></div><div class="ms-gallery-grid">${item.gallery.map((image, i) => `<figure><img src="https://images.unsplash.com/${image}?auto=format&amp;fit=crop&amp;w=1200&amp;q=85" alt="${esc(item.title)} - ${esc(item.areas[i])}" loading="lazy" decoding="async"><figcaption><span>0${i + 1}</span><strong>${esc(item.areas[i])}</strong></figcaption></figure>`).join('')}</div></section></main>`;
  const relatedMarkup = seo.related.map(id => {
    const related = items.find(candidate => candidate.id === id);
    return related ? `<a href="${href(related)}">${esc(related.title)} <span aria-hidden="true">&#8599;</span></a>` : '';
  }).join('');
  const traditionalMarkup = seo.traditional.map(([url, label]) => `<a href="${url}">${esc(label)} <span aria-hidden="true">&#8599;</span></a>`).join('');
  const benefitsMarkup = seo.benefits.map((benefit, index) => `<li><span>0${index + 1}</span>${esc(benefit)}</li>`).join('');
  const faqMarkup = seo.faqs.map(([question, answer]) => `<details><summary>${esc(question)} <span aria-hidden="true">+</span></summary><p>${esc(answer)}</p></details>`).join('');
  page.querySelector('.ms-detail-gallery')?.insertAdjacentHTML('afterend', `<section class="ms-service-context"><div><p class="ms-eyebrow">${esc(item.title.toUpperCase())} / AJMAN &amp; UAE</p><h2>Service support shaped<br><em>around your brief.</em></h2><p>${esc(seo.overview)}</p><p>EDENDAY is based in Ajman and supports projects for businesses in Dubai, Sharjah and across the UAE.</p></div><div class="ms-service-benefits"><h3>What this can help you do</h3><ul>${benefitsMarkup}</ul></div></section><section class="ms-related-services"><div><p class="ms-eyebrow">CONNECTED BRAND SUPPORT</p><h2>Related services</h2></div><div class="ms-related-links">${relatedMarkup}${traditionalMarkup}</div></section><section class="ms-service-faq"><p class="ms-eyebrow">COMMON QUESTIONS</p><h2>Before you get started</h2><div>${faqMarkup}</div></section><section class="ms-service-cta"><p>Have a project in mind?</p><a href="${root}contact.html?service=${encodeURIComponent(item.title)}">Discuss ${esc(item.title.toLowerCase())} with EDENDAY <span aria-hidden="true">&#8599;</span></a></section>`);
})();



