param(
  [string]$SiteUrl = ''
)

$ErrorActionPreference = 'Stop'
$seoConfig = Get-Content -LiteralPath 'seo-config.json' -Raw | ConvertFrom-Json
if (-not $SiteUrl) { $SiteUrl = $seoConfig.siteUrl }
$SiteUrl = $SiteUrl.TrimEnd('/')
$today = (Get-Date -Format 'yyyy-MM-dd')
$staticDirs = @('products', 'services', 'more-services')
$business = $seoConfig.business
$serviceAreas = @($business.serviceAreas) | ForEach-Object { @{ '@type'='AdministrativeArea'; name=$_ } }
$pages = @(Get-ChildItem -LiteralPath . -File -Filter '*.html')
foreach ($dir in $staticDirs) {
  if (Test-Path -LiteralPath $dir) { $pages += Get-ChildItem -LiteralPath $dir -Recurse -File -Filter '*.html' }
}

function Get-PageName([string]$relativePath) {
  $path = $relativePath.Replace('\', '/')
  $stem = [IO.Path]::GetFileNameWithoutExtension($path)
  if ($stem -eq 'detail') { $stem = Split-Path -Leaf (Split-Path -Parent $path) }
  if ($path -match '^products/([^/]+)/index\.html$') {
    $categoryNames = @{'books'='Books & Documents'; 'business'='Business & Marketing'; 'gifts'='Promotional & Corporate Gifts'; 'invitations'='Invitations & Cards'; 'packaging'='Packaging Solutions'; 'signage'='Printing & Advertising'}
    if ($categoryNames.ContainsKey($Matches[1])) { return $categoryNames[$Matches[1]] }
  }
  if ($path -eq 'products/business/catalogues.html') { return 'Business Catalogues' }
  if ($path -eq 'services/event-coordination.html') { return 'Event Coordination Services' }
  if ($path -eq 'services/signage.html') { return 'Signage Production and Printing' }
  if ($path -eq 'services/packaging-solutions.html') { return 'Custom Packaging Services' }
  if ($stem -eq 'index') {
    $parentPath = Split-Path -Parent $path
    $parent = if ($parentPath) { Split-Path -Leaf $parentPath } else { '' }
    if ($parent -and $parent -ne '.') { $stem = $parent }
    else { return 'Branding, Printing & Corporate Gifts' }
  }
  $overrides = @{
    'about'='About EDENDAY'; 'contact'='Contact EDENDAY'; 'categories'='Products and Printing Categories'
    'catalogues'='Product Catalogues'; 'faqs'='Printing and Project FAQs'; 'work'='Selected Branding and Print Projects'
    'process'='How EDENDAY Projects Work'; 'event-coordination'='Event Coordination and Branding'
    'privacy-policy'='Privacy Policy'; 'terms-and-conditions'='Terms and Conditions'
    '3d-signage'='3D Signage'; 't-shirts'='Custom T-Shirts'; 'note-pads'='Custom Note Pads'
    'business-cards'='Custom Business Cards'; 'hard-case-boxes'='Custom Rigid Boxes'; 'soft-case-boxes'='Custom Printed Boxes'
    'paper-bags'='Custom Paper Bags'; 'roll-up-banner'='Roll-Up Banners'; 'ramadan-products'='Ramadan Gifts and Products'
    'food-beverage-packaging'='Food and Beverage Packaging'; 'office-hospitality-details'='Office and Hospitality Printing'
    'signage-specialist-production'='Signage Production'; 'specialty-carry-bags'='Custom Carry Bags'
    'printing-advertising'='Printing and Advertising'; 'digital-offset-printing'='Digital and Offset Printing'
    'stationery-printing'='Corporate Stationery Printing'; 'corporate-gifts-desks'='Corporate Gifts'
    'promotional-gifts'='Promotional and Corporate Gifts'; 'brand-identity'='Brand Identity Design'
    'brand-promotion'='Brand Promotion'; 'digital-marketing'='Digital Marketing'; 'content-creation'='Content Creation'
    'social-media-handling'='Social Media Management'; 'logo-design'='Logo Design'; 'web-development'='Web Development'
    'ui-ux'='UI and UX Design'; 'app-development'='App Development'; 'seo'='SEO Services'
  }
  if ($overrides.ContainsKey($stem)) { return $overrides[$stem] }
  $words = ($stem -replace '[-_]', ' ').ToLowerInvariant()
  return [Globalization.CultureInfo]::InvariantCulture.TextInfo.ToTitleCase($words)
}

function Get-Description([string]$relativePath, [string]$name) {
  if ($relativePath -eq 'index.html') { return 'Edenday Branding is a creative branding and advertising agency offering professional brand identity design, graphic design, digital marketing, and creative advertising solutions to help businesses build a strong and memorable brand presence.' }
  switch ($relativePath) {
    'about.html' { return 'Meet EDENDAY, an Ajman-based print and branding partner helping businesses across the UAE with considered production, packaging and promotional materials.' }
    'contact.html' { return 'Contact EDENDAY in Ajman to discuss business printing, packaging, branding or corporate gifts. Call, email or send a project enquiry for a quotation.' }
    'categories.html' { return 'Browse EDENDAY product categories, from business cards and publications to custom packaging, corporate gifts, invitations and signage, produced in Ajman for UAE businesses.' }
    'catalogues.html' { return 'View EDENDAY product catalogues for corporate gifts and print ideas. Contact our Ajman team to discuss available options and request a project quotation.' }
    'faqs.html' { return 'Find answers about print options, artwork, project enquiries and delivery from EDENDAY, serving businesses in Ajman and across the UAE.' }
    'work.html' { return 'Explore selected branding, packaging and print projects by EDENDAY. See ideas for business materials, gifts and visual communication across the UAE.' }
    'process.html' { return 'Learn how EDENDAY takes a project from enquiry and artwork planning through print production and delivery across the UAE.' }
    default {
      if ($relativePath.StartsWith('products/')) { return "Explore $($name.ToLower()) in Ajman, UAE, with print, material and finishing options to suit your project. Ask EDENDAY about specifications and a quotation." }
      if ($relativePath.StartsWith('services/')) { return "Explore EDENDAY $($name.ToLower()) for businesses in Ajman and across the UAE. Discuss project requirements, production options and a tailored quotation." }
      if ($relativePath.StartsWith('more-services/')) { return "Explore EDENDAY $($name.ToLower()) and related brand support for UAE businesses. Contact our Ajman team to discuss your project requirements." }
      if ($relativePath -eq 'wishlist.html') { return 'Your saved EDENDAY product selections.' }
      if ($relativePath -eq 'privacy-policy.html') { return 'Read how EDENDAY handles information shared through this website and its project enquiry channels.' }
      if ($relativePath -eq 'terms-and-conditions.html') { return 'Read the terms that apply to using the EDENDAY website and its published information.' }
      return "Learn about $($name.ToLower()) from EDENDAY Branding & Advertising in Ajman, United Arab Emirates."
    }
  }
}

function Escape-Html([string]$value) { return [Net.WebUtility]::HtmlEncode($value) }

$moreServiceSeo = @{
  'more-services/digital-marketing.html'=@{title='Digital Marketing Agency in UAE | EDENDAY'; description='Digital marketing for UAE businesses with campaign planning, channel selection, creative assets and performance review. EDENDAY serves clients from Ajman.'; primary='digital marketing agency UAE'}
  'more-services/web-development.html'=@{title='Web Development Company in UAE | EDENDAY'; description='Responsive business website development with clear page structure and enquiry paths. EDENDAY supports UAE businesses from its Ajman base.'; primary='web development company UAE'}
  'more-services/app-development.html'=@{title='Mobile App Development Company in UAE | EDENDAY'; description='Plan mobile app requirements, user flows and mobile-first screens with EDENDAY in Ajman, serving businesses across the UAE.'; primary='mobile app development UAE'}
  'more-services/content-creation.html'=@{title='Content Creation Agency in UAE | EDENDAY'; description='On-brand website, campaign and social content planning for UAE businesses. EDENDAY supports content production from its Ajman base.'; primary='content creation agency UAE'}
  'more-services/seo.html'=@{title='SEO Company in UAE | EDENDAY'; description='SEO services for UAE businesses, covering on-page structure, useful content and local search foundations. EDENDAY is based in Ajman.'; primary='SEO company UAE'}
  'more-services/ui-ux.html'=@{title='UI/UX Design Agency in UAE | EDENDAY'; description='Plan user journeys, wireframes and responsive website or app interfaces with EDENDAY, serving UAE businesses from Ajman.'; primary='UI UX design agency UAE'}
  'more-services/brand-identity.html'=@{title='Brand Identity Design in UAE | EDENDAY'; description='Develop a consistent identity across logo, typography, colour and usage guidance. EDENDAY supports UAE businesses from Ajman.'; primary='brand identity design UAE'}
  'more-services/analytics.html'=@{title='Digital Marketing Analytics in UAE | EDENDAY'; description='Plan measurement goals, event tracking and campaign reporting with EDENDAY in Ajman. Platform access and consent needs are scoped per project.'; primary='digital marketing analytics UAE'}
  'more-services/logo-design.html'=@{title='Logo Design Company in UAE | EDENDAY'; description='Custom logo design with practical variations and files for print and web. EDENDAY works with businesses in Ajman and across the UAE.'; primary='logo design company UAE'}
  'more-services/poster-design.html'=@{title='Poster Design Services in UAE | EDENDAY'; description='Campaign and event poster design with clear hierarchy and artwork for print or digital use. EDENDAY serves UAE businesses from Ajman.'; primary='poster design services UAE'}
  'more-services/videography.html'=@{title='Corporate Videography in UAE | EDENDAY'; description='Plan brand, product and promotional videos with EDENDAY, from shoot brief to channel-ready edits for UAE businesses.'; primary='videography services UAE'}
  'more-services/brand-promotion.html'=@{title='Brand Promotion Company in UAE | EDENDAY'; description='Connect promotional campaigns with a clear message, creative assets and brand touchpoints. EDENDAY supports UAE businesses from Ajman.'; primary='brand promotion company UAE'}
  'more-services/social-media-handling.html'=@{title='Social Media Management in UAE | EDENDAY'; description='Plan social content, create on-brand posts and organize publishing. EDENDAY supports social media management for UAE businesses from Ajman.'; primary='social media management UAE'}
}

$sitemapEntries = [Collections.Generic.List[string]]::new()
foreach ($file in $pages) {
  $relative = $file.FullName.Substring((Get-Location).Path.Length + 1).Replace('\', '/')
  if ($relative -match '^tmp/') { continue }
  $isPrivate = $relative -eq 'wishlist.html'
  $name = Get-PageName $relative
  $description = Get-Description $relative $name
  if ($moreServiceSeo.ContainsKey($relative)) { $description = $moreServiceSeo[$relative].description }
  if ($relative -match '/detail\.html$') { $description = "See custom $($name.ToLower()) specifications, personalization and finishing options from EDENDAY in Ajman, UAE. Ask our team about a suitable print solution and quotation." }
  $detailName = $name -replace '^Custom ', ''
  $title = if ($relative -eq 'index.html') { 'Edenday Branding | Branding & Advertising Agency' } elseif ($relative -match '/detail\.html$') { "$detailName printing in Ajman, UAE | EDENDAY" } elseif ($moreServiceSeo.ContainsKey($relative)) { $moreServiceSeo[$relative].title } else { "$name in UAE | EDENDAY" }
  $canonicalPath = if ($relative -eq 'index.html') { '/' } else { "/$relative" }
  $canonical = "$SiteUrl$canonicalPath"
  $robots = if ($isPrivate) { 'noindex,follow' } else { 'index,follow,max-image-preview:large' }
  $pageJson = @{
    '@context'='https://schema.org'; '@graph'=@(
    @{'@type'='Organization'; '@id'="$SiteUrl/#organization"; name=$seoConfig.siteName; url="$SiteUrl/"; logo="$SiteUrl/img/Logo.png"; email=$business.email; telephone=$business.telephone; description='Branding, printing, packaging and corporate gifts based in Ajman, United Arab Emirates.'; address=@{'@type'='PostalAddress'; addressLocality=$business.addressLocality; addressCountry=$business.addressCountry}; areaServed=@(@{ '@type'='Country'; name='United Arab Emirates' }) + $serviceAreas},
    @{'@type'='WebSite'; '@id'="$SiteUrl/#website"; url="$SiteUrl/"; name=$seoConfig.siteName; publisher=@{'@id'="$SiteUrl/#organization"}; inLanguage='en-AE'},
      @{'@type'='WebPage'; '@id'="$canonical#webpage"; url=$canonical; name=$title; description=$description; isPartOf=@{'@id'="$SiteUrl/#website"}; about=@{'@id'="$SiteUrl/#organization"}; inLanguage='en-AE'}
    )
  } | ConvertTo-Json -Depth 12 -Compress
  $jsonSafe = $pageJson.Replace('</', '<\/')
  $serviceMarkup = ''
  if ($relative.StartsWith('services/') -or $relative.StartsWith('more-services/')) {
    $serviceType = if ($moreServiceSeo.ContainsKey($relative)) { $moreServiceSeo[$relative].primary } else { $name }
    $serviceJson = @{'@context'='https://schema.org'; '@type'='Service'; name=$name; serviceType=$serviceType; description=$description; provider=@{'@id'="$SiteUrl/#organization"}; areaServed=@(@{'@type'='Country'; name='United Arab Emirates'}) + $serviceAreas; url=$canonical} | ConvertTo-Json -Depth 8 -Compress
    $serviceMarkup = "`r`n  <script type=`"application/ld+json`">$($serviceJson.Replace('</', '<\/'))</script>"
  }
  $breadcrumbMarkup = ''
  if ($relative.StartsWith('more-services/')) {
    $crumbs = @(
      @{'@type'='ListItem'; position=1; name='Home'; item="$SiteUrl/"},
      @{'@type'='ListItem'; position=2; name='More services'; item="$SiteUrl/more-services/index.html"}
    )
    if ($relative -ne 'more-services/index.html') { $crumbs += @{'@type'='ListItem'; position=3; name=$name; item=$canonical} }
    $breadcrumbJson = @{'@context'='https://schema.org'; '@type'='BreadcrumbList'; itemListElement=$crumbs} | ConvertTo-Json -Depth 8 -Compress
    $breadcrumbMarkup = "`r`n  <script type=`"application/ld+json`">$($breadcrumbJson.Replace('</', '<\/'))</script>"
  }
  $verificationMarkup = ''
  if ($seoConfig.analytics.googleSiteVerification) { $verificationMarkup += "`r`n  <meta name=`"google-site-verification`" content=`"$($seoConfig.analytics.googleSiteVerification)`">" }
  if ($seoConfig.analytics.bingSiteVerification) { $verificationMarkup += "`r`n  <meta name=`"msvalidate.01`" content=`"$($seoConfig.analytics.bingSiteVerification)`">" }
  $headTags = @"
  <meta name="description" content="$(Escape-Html $description)">
  <link rel="icon" type="image/png" sizes="512x512" href="$SiteUrl/img/Favicon.png">
  <meta name="robots" content="$robots">
  <link rel="canonical" href="$canonical">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="EDENDAY Branding &amp; Advertising">
  <meta property="og:title" content="$(Escape-Html $title)">
  <meta property="og:description" content="$(Escape-Html $description)">
  <meta property="og:url" content="$canonical">
  <meta property="og:image" content="$SiteUrl/img/share.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="$(Escape-Html $title)">
  <meta name="twitter:description" content="$(Escape-Html $description)">
  <meta name="twitter:image" content="$SiteUrl/img/share.jpg">
  <script type="application/ld+json">$jsonSafe</script>
  $serviceMarkup
  $breadcrumbMarkup
  $verificationMarkup
"@
  $html = Get-Content -LiteralPath $file.FullName -Raw
  $html = [regex]::Replace($html, '<meta\s+name=["'']description["''][^>]*>', '')
  $html = [regex]::Replace($html, '<link\b(?=[^>]*\brel=["''](?:shortcut\s+)?icon["''])[^>]*>', '')
  $html = [regex]::Replace($html, '<meta\s+name=["'']robots["''][^>]*>', '')
  $html = [regex]::Replace($html, '<link\s+rel=["'']canonical["''][^>]*>', '')
  $html = [regex]::Replace($html, '<meta\s+property=["'']og:[^>]*>', '')
  $html = [regex]::Replace($html, '<meta\s+name=["'']twitter:[^>]*>', '')
  $html = [regex]::Replace($html, '<script\s+type=["'']application/ld\+json["'']>.*?</script>', '', 'Singleline')
  $html = [regex]::Replace($html, '<title>.*?</title>', "<title>$(Escape-Html $title)</title>", 'Singleline')
  $html = [regex]::Replace($html, '(?i)</head>', "$headTags`r`n</head>", 1)
  Set-Content -LiteralPath $file.FullName -Value $html -Encoding utf8
  if (-not $isPrivate) { $sitemapEntries.Add("  <url><loc>$canonical</loc><lastmod>$today</lastmod></url>") }
}

$sitemap = "<?xml version=`"1.0`" encoding=`"UTF-8`"?>`n<urlset xmlns=`"http://www.sitemaps.org/schemas/sitemap/0.9`">`n$($sitemapEntries -join "`n")`n</urlset>`n"
Set-Content -LiteralPath 'sitemap.xml' -Value $sitemap -Encoding utf8

$robots = @"
User-agent: *
Allow: /
Disallow: /tmp/

Sitemap: $SiteUrl/sitemap.xml
"@
Set-Content -LiteralPath 'robots.txt' -Value $robots -Encoding utf8

$llms = @"
# EDENDAY Branding & Advertising

> EDENDAY is a branding, printing, packaging and corporate gifts business based in Ajman, United Arab Emirates, serving customers across the UAE.

EDENDAY helps businesses prepare printed brand materials, packaging, promotional gifts, signage and event collateral. Customers can contact the team for project guidance and quotations.

## Main pages
- [Home]($SiteUrl/)
- [About EDENDAY]($SiteUrl/about.html)
- [Products and categories]($SiteUrl/categories.html)
- [Printing and advertising services]($SiteUrl/services/printing-advertising.html)
- [Catalogues]($SiteUrl/catalogues.html)
- [Frequently asked questions]($SiteUrl/faqs.html)
- [Contact and quotations]($SiteUrl/contact.html)

## Business contact
- $($business.addressLocality), United Arab Emirates
- Phone / WhatsApp: $($business.telephone)
- Email: $($business.email)

Service-area references describe areas served and do not imply separate offices in each emirate.
"@
Set-Content -LiteralPath 'llms.txt' -Value $llms -Encoding utf8
