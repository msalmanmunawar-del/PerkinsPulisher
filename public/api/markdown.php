<?php
header('Content-Type: text/markdown; charset=utf-8');
header('Vary: Accept');
header('X-Content-Type-Options: nosniff');
header('Link: </llms.txt>; rel="alternate"; type="text/plain"; title="LLMs.txt Guide", </>; rel="alternate"; type="text/markdown"; title="Markdown Version", </.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"; title="MCP Server Card"');

$requestUri = $_SERVER['REQUEST_URI'] ?? '/';
$path = parse_url($requestUri, PHP_URL_PATH) ?: '/';
$cleanPath = rtrim($path, '/');
if ($cleanPath === '') {
    $cleanPath = '/';
}

$pages = [
    '/' => <<<'MD'
# Perkins Publisher — Professional Book Publishing & Global Distribution

> Headquartered in Għajnsielem, Gozo, Malta (EU), Perkins Publisher helps authors worldwide publish hardcover, paperback, eBook, and audiobook editions while retaining 100% of their copyrights and royalties.

## Key Company Facts

- **Headquarters**: Għajnsielem, Gozo, GSM 1010, Malta (European Union)
- **Email**: info@perkinspublisher.com
- **International Direct Line / WhatsApp**: +1 (803) 346-3495
- **Malta / EU Desk**: +356 9944 4044
- **Flagship Offer**: €499 Complete Publishing Package (Custom 3D cover design, professional line editing, eBook + Paperback + Hardcover formatting, official EU ISBN, and distribution across 100+ platforms with 100% author royalties)

## Core Publishing Services

- [Turnkey Book Publishing & Distribution](https://www.perkinspublisher.com/services/publishing) — Global retail and wholesale distribution across 40,000+ bookstores and libraries.
- [Professional Ghostwriting](https://www.perkinspublisher.com/services/ghostwriting) — Veteran interview-driven manuscript creation under strict NDA.
- [Developmental Editing & Proofreading](https://www.perkinspublisher.com/services/editing) — Multi-pass editorial refinement following Chicago Manual of Style (17th Ed.).
- [Custom Book Cover Design & Typesetting](https://www.perkinspublisher.com/services/cover-design) — Print-ready CMYK jackets, spine calculation, and interior typography.
- [Amazon KDP Setup](https://www.perkinspublisher.com/services/kdp) — End-to-end Kindle Direct Publishing setup and keyword optimization.
- [Audiobook Production](https://www.perkinspublisher.com/services/audiobook) — Voice casting and studio mastering compliant with Audible and ACX.
- [Strategic Book Marketing](https://www.perkinspublisher.com/services/marketing) — Targeted Amazon PPC, category placement, and launch PR.

## About, Contact & Legal

- [About Perkins Publisher](https://www.perkinspublisher.com/about)
- [Contact Us](https://www.perkinspublisher.com/contact)
- [Terms of Service](https://www.perkinspublisher.com/terms)
- [Privacy Policy](https://www.perkinspublisher.com/privacy)
- [Author Knowledge Hub](https://www.perkinspublisher.com/knowledge-hub)
- [LLMs.txt Directory](https://www.perkinspublisher.com/llms.txt)
- [MCP Server Card](https://www.perkinspublisher.com/.well-known/mcp/server-card.json)
MD
    ,
    '/about' => <<<'MD'
# About Perkins Publisher

> Perkins Publisher is a European professional book publishing company headquartered in Għajnsielem, Gozo, Malta, dedicated to 100% author ownership and transparent flat-fee publishing.

## Our Publishing Model

Unlike traditional publishers that claim long-term rights and 85%+ of net royalties, Perkins Publisher operates on a transparent flat-fee-for-service structure. Every author keeps:

- **100% of copyrights and world publishing rights**
- **100% of net book sales royalties** paid in EUR (€), GBP (£), or USD ($)
- **Official EU/UK/International ISBN registration** and legal deposit compliance
- **Multi-format print and digital distribution** across 40,000+ bookstores, libraries, and online retailers via IngramSpark and Amazon KDP

## Headquarters & Verification

- **Location**: Għajnsielem, Gozo, GSM 1010, Malta (European Union)
- **Email**: info@perkinspublisher.com
- **International Desk**: +1 (803) 346-3495
- **Malta Desk**: +356 9944 4044

## Related Pages

- [Contact Us](https://www.perkinspublisher.com/contact)
- [Terms of Service](https://www.perkinspublisher.com/terms)
- [Privacy Policy](https://www.perkinspublisher.com/privacy)
MD
    ,
    '/contact' => <<<'MD'
# Contact Perkins Publisher

> Direct author inquiry desk for book publishing, ghostwriting, editing, cover design, and global distribution consultations.

- **Email**: info@perkinspublisher.com
- **International Direct Line / WhatsApp**: +1 (803) 346-3495
- **Malta / EU Local Desk**: +356 9944 4044
- **Office**: Għajnsielem, Gozo, GSM 1010, Malta
- **Hours**: Monday–Friday 08:00–19:00 CET, Saturday 09:00–14:00 CET

## Legal & Company Links

- [About Perkins Publisher](https://www.perkinspublisher.com/about)
- [Privacy Policy](https://www.perkinspublisher.com/privacy)
- [Terms of Service](https://www.perkinspublisher.com/terms)
MD
    ,
    '/privacy' => <<<'MD'
# Privacy Policy — Perkins Publisher

> Perkins Publisher enforces strict manuscript confidentiality, TLS encryption, and EU GDPR standards for all author inquiries.

1. **Information Transmission & Security**: Form inquiries (name, email, phone, project notes) are encrypted via TLS and transmitted directly to our editorial team. Author details are never sold or rented.
2. **100% Non-Disclosure**: Every manuscript concept, outline, and draft is held under strict confidentiality.
3. **Cookies & Local Preferences**: Only minimal browser storage for interactive calculator and UI preferences is used.
4. **Opt-Out & Data Deletion**: Contact `info@perkinspublisher.com` to request data deletion at any time.
MD
    ,
    '/terms' => <<<'MD'
# Terms of Service — Perkins Publisher

> Transparent flat-rate publishing agreements governed by the laws of Malta (European Union) with 100% author royalty retention.

1. **100% Royalties & Rights**: Perkins Publisher works under a flat-fee service-for-hire model. Authors retain 100% of copyrights, publishing rights, and retailer royalty payouts.
2. **Flat-Rate Quotes**: Cost estimates in our calculator are transparent; binding proposals are confirmed directly with our editorial coordinators.
3. **Production Timelines**: Formatting and cover design typically take 2–3 weeks; ghostwriting projects typically run 12–16 weeks with revision rounds.
4. **Governing Jurisdiction**: Governed by the laws of Malta (Għajnsielem Headquarters).
MD
    ,
    '/knowledge-hub' => <<<'MD'
# Author Knowledge Hub — Perkins Publisher

> Practical European and international publishing guides covering Amazon KDP, IngramSpark, ISBN registration, royalties, and manuscript preparation.

- [Homepage](https://www.perkinspublisher.com/)
- [Turnkey Publishing](https://www.perkinspublisher.com/services/publishing)
- [Contact Editorial Desk](https://www.perkinspublisher.com/contact)
MD
];

$serviceSlugs = [
    'ghostwriting' => ['Professional Ghostwriting Services', 'Collaborate with veteran ghostwriters under strict blind NDA with 100% author copyrights and royalties.'],
    'editing' => ['Elite Developmental Editing & Proofreading', 'Multi-pass manuscript editing adhering to Chicago Manual of Style (17th Ed.) standards.'],
    'cover-design' => ['Custom Book Cover Design & Interior Typesetting', 'Bespoke print wrap covers, spine calibration, and interior typography for print and digital editions.'],
    'book-design' => ['Custom Book Cover Design & Interior Typesetting', 'Bespoke print wrap covers, spine calibration, and interior typography for print and digital editions.'],
    'publishing' => ['Turnkey Book Publishing & Global Distribution', 'Publish eBook, paperback, and hardcover editions across 40,000+ bookstores with 100% royalties.'],
    'distribution' => ['Global Book Distribution Services', 'Wholesale catalog placement across Ingram Content Group, Waterstones, Barnes & Noble, and libraries.'],
    'book-distribution' => ['Global Book Distribution Services', 'Wholesale catalog placement across Ingram Content Group, Waterstones, Barnes & Noble, and libraries.'],
    'kdp' => ['Amazon KDP Self-Publishing Setup', 'Complete Kindle Direct Publishing configuration, trim calculation, and metadata optimization.'],
    'business' => ['Business Book Publishing for Executives', 'Authority books and white-glove ghostwriting for founders, CEOs, and consultants.'],
    'memoirs' => ['Memoir & Biography Publishing', 'Interview-driven biography writing and archival hardcover production.'],
    'children' => ["Children's Book Publishing & Illustration", 'Custom character design, full-bleed color spreads, and full copyright ownership.'],
    'audiobook' => ['Audiobook Production (Audible / ACX)', 'Voice casting, studio narration, and mastering meeting Audible and Apple Books specs.'],
    'marketing' => ['Strategic Book Marketing & Launch Campaigns', 'Amazon PPC management, category optimization, and media outreach.'],
    'pr-branding' => ['Author Personal Branding & Executive PR', 'Media one-sheets, press rooms, and executive visibility around your book launch.'],
    'linkedin' => ['LinkedIn Thought Leadership Strategy', 'B2B authority content and executive newsletter repurposing from your book.'],
    'podcast-speaking' => ['Author Podcast Tour & Keynote Booking', 'Featured guest bookings on business and culture podcasts plus speaking outreach.'],
];

$industrySlugs = [
    'coaches' => ['Book Publishing for Coaches & Mentors', 'Turn your coaching framework into a high-trust client acquisition book.'],
    'consultants' => ['Executive Publishing for Consultants', 'Command corporate retainers with a custom-bound hardcover authority book.'],
    'doctors' => ['Medical & Healthcare Book Publishing', 'Clinical accuracy and patient-accessible medical literature and memoirs.'],
    'lawyers' => ['Book Publishing for Attorneys & Law Firms', 'Authoritative legal handbooks published under your firm or sole name.'],
    'entrepreneurs' => ['Book Publishing for Founders & Entrepreneurs', 'Capture your company thesis and leadership playbook in print and digital.'],
    'ceos' => ['Book Publishing for Tech Founders & CEOs', 'Executive ghostwriting and global distribution with 100% IP retention.'],
];

$locationSlugs = [
    'uk-london' => ['Book Publishing Services London & UK', 'GBP (£) royalties, British Library legal deposit, and Waterstones/Ingram UK distribution.'],
    'germany-berlin' => ['Book Publishing Germany & DACH', 'EUR/CHF royalties, VLB cataloging, Thalia distribution, and local German POD printing.'],
    'switzerland-zurich' => ['Executive Book Publishing Zurich & Geneva', 'Prestige hardcovers for Swiss wealth managers and corporate leaders.'],
    'australia' => ['Book Publishing Services Australia', 'AUD royalties, Dymocks & Booktopia distribution, Thorpe-Bowker ISBNs, and NED deposit.'],
    'new-zealand' => ['Book Publishing Services New Zealand', 'NZD royalties, Whitcoulls & Paper Plus distribution, and National Library of NZ deposit.'],
    'ireland' => ['Book Publishing Services Ireland & Dublin', 'EUR royalties, Easons & Dubray distribution, and Irish legal deposit compliance.'],
    'france' => ['Book Publishing Services France & Paris', 'EUR royalties, Fnac & Amazon.fr distribution, AFNIL ISBN, and BnF dépôt légal.'],
    'paris' => ['Book Publishing Services France & Paris', 'EUR royalties, Fnac & Amazon.fr distribution, AFNIL ISBN, and BnF dépôt légal.'],
    'greece' => ['Book Publishing Services Greece & Athens', 'EUR royalties, Public.gr & Ianos distribution, and National Library of Greece (EBE) ISBN.'],
    'athens' => ['Book Publishing Services Greece & Athens', 'EUR royalties, Public.gr & Ianos distribution, and National Library of Greece (EBE) ISBN.'],
    'malta' => ['Perkins Publisher Headquarters — Għajnsielem, Malta', 'Registered European Union headquarters serving authors across Malta, Europe, and worldwide.'],
];

$markdown = null;

if (isset($pages[$cleanPath])) {
    $markdown = $pages[$cleanPath];
} elseif (in_array($cleanPath, ['/services', '/industries', '/locations', '/calculator', '/reviews', '/seo-scorecard'], true)) {
    $markdown = $pages['/'];
} elseif (preg_match('#^/services/([a-z0-9-]+)$#', $cleanPath, $m) && isset($serviceSlugs[$m[1]])) {
    [$title, $summary] = $serviceSlugs[$m[1]];
    $markdown = "# {$title}\n\n> {$summary}\n\n- **Package Option**: Eligible for the €499 Complete Promotional Package or custom project scope.\n- **Ownership**: 100% author royalties & copyrights retained.\n\n## Next Steps\n\n- [Request a Proposal](https://www.perkinspublisher.com/contact)\n- [About Perkins Publisher](https://www.perkinspublisher.com/about)\n- [Terms of Service](https://www.perkinspublisher.com/terms)\n";
} elseif (preg_match('#^/industries/([a-z0-9-]+)$#', $cleanPath, $m) && isset($industrySlugs[$m[1]])) {
    [$title, $summary] = $industrySlugs[$m[1]];
    $markdown = "# {$title}\n\n> {$summary}\n\n- **Ownership**: 100% author royalties & copyrights retained.\n- **Contact**: [Book a Consultation](https://www.perkinspublisher.com/contact)\n";
} elseif (preg_match('#^/locations/([a-z0-9-]+)$#', $cleanPath, $m) && isset($locationSlugs[$m[1]])) {
    [$title, $summary] = $locationSlugs[$m[1]];
    $markdown = "# {$title}\n\n> {$summary}\n\n- **Headquarters**: Għajnsielem, Gozo, Malta (EU)\n- **Email**: info@perkinspublisher.com\n- [Contact Regional Desk](https://www.perkinspublisher.com/contact)\n";
}

if ($markdown === null) {
    http_response_code(404);
    echo "# 404 — Page Not Found\n\nThe requested resource (`{$cleanPath}`) does not exist on Perkins Publisher.\n\n- [Homepage](https://www.perkinspublisher.com/)\n- [About](https://www.perkinspublisher.com/about)\n- [Contact](https://www.perkinspublisher.com/contact)\n- [LLMs.txt](https://www.perkinspublisher.com/llms.txt)\n";
    exit;
}

echo $markdown;
