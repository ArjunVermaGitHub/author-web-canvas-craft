# Roadmap

- [x] Extract the seven supplied Indus Name Game files byte for byte and wire the page/menu/World band and crawlable output. All 337 Bun tests and automatic typecheck pass; full production build prerenders 54 routes plus 404.html. Desktop/phone browser checks verify typing, direction, notice, PNG download, both menus and World navigation. No publishing or merging; external resource failures and the existing preview visits 404 remain outside this change.
- [x] Fill /characters with the eight author-approved entries in order (Raghav, Tarak, Little Yama, Parashuram, Priya, Dobhal, Maya, Anna) with the optional quote rendered as an italic quoted line, existing portraits given intrinsic width/height and lazy loading, Maya card without a portrait, the author intro under the page heading, and the homepage card line corrected to "His closest friend after Priya is Little Yama". All 317 Bun tests and automatic build pass; prerendered /characters HTML verified through the same SSR render path and browser checks at 390×844 and 1440×900 confirm intro, all seven portraits, quotes, Maya/Anna cards and no horizontal overflow. Not published.

- [x] Add the supplied AiSensy website tracking snippet unchanged in index.html; browser verified asynchronous SDK request and queued initialization with a controlled SDK response. All 311 tests and automatic build pass. Provider receipt unverified; not published.

- [x] Optimize homepage responsive hero media (original 651335 B JPEG; mobile cover 88782 B/background 73530 B; desktop 195386 B/153118 B), compact 390×700 hero buying controls, mobile-only button-observed sticky bar, lazy route/card/catalogue/player code, nonblocking fonts and deferred production-only GTM. All 305 tests and automatic build pass; 390/1440 screenshots, loaded media, no initial audio/video/player/card requests, tap playback, poster-only exit, sticky/chat separation, lazy route hashes and simulated verified-payment Clarity funnel/deduplication checked. No publishing. Production LCP/INP under ad-browser conditions and live payment/provider receipt remain unverified; Clarity is GTM-managed, so container-side SPA owner-route recording exclusion still requires owner GTM configuration. All currently loaded Cinzel/Hind weights are used and retained.

- [x] Make Amazon primary in the homepage hero, sticky bar, character dialogs, reader-fit section and desktop header; retain signed-gift links and unchanged checkout/prices. All 286 tests and automatic build pass. Verified 390×844 and 1440×900 first-screen Amazon/signed/sample visibility, India/US destinations, sponsored new-tab links, recorded session-ad tracking, sticky guards and dialog signed-gift close/scroll without overflow. Existing external Meta script produced an error in the uncontrolled run; controlled tracking-recorder checks pass, live Meta receipt remains unverified. No publishing.

- [x] Add cleaned session utm_content (legacy default none), campaign/ad metadata to existing checkout/order/purchase events and owner-only rolling 7-day visits-by-ad fallback. All 281 tests and automatic build pass; browser checks at 390/1440 verify navigation persistence, changed-ad session, field/error/abandon/character/order attribution, unchanged order keys, UPI without Purchase, and simulated verified-payment deduplication. Owner table verified with synthetic authenticated-response data only: no session-linked checkout counts exist. Order validation, payment logic, event names, tags and consent coverage unchanged; no publishing. Real MongoDB aggregation, hosted owner access, provider definitions/receipt and consent behavior remain unverified (no Meta connection or MongoDB credential available).

- [x] Replace Anna with Little Yama after the Priya/Tarak swap; save both 640px-long-side quality-78 WebP portraits and supplied voice/bed permanently with Vite/Vercel local redirects, preserving all Anna media. All 265 tests and automatic build pass; both face-visible 4:5 crops, card/dialog, real bed-before-voice playback, mute/cleanup, CTA and existing tracking verified at 390/1440. Alternate portrait stays unused but ready to switch; no publishing. Physical-device audio and live Meta receipt remain unverified.

- [x] Simplify shared signed-copy details with mobile normalization, optional-message expansion, nonblocking 5-second postal lookup, inline validation/first-error focus and placement-only drop-off events. All 264 Bun tests and automatic build pass; /, /signed-copy and /shop verified at 390/1440 with real 400050 lookup, offline/timeout/stale-response fallback, session deduplication, unchanged payload keys, gift prefill, error-clearing submit regression and simulated order/payment/done flows. API, Razorpay paths, payment/done views, prices and GTM untouched; no publishing. Live payment, MongoDB persistence and Meta receipt remain unverified.

- [x] Add six supplied homepage character cards with permanent optimized portraits/clips and local Vite/Vercel redirects, dialog playback and existing tracking. All 251 tests and automatic build pass; real audio playback, replay, mute, fade, close/hidden-page cleanup, blocked-play retry, CTA scroll and recording-pixel events verified at 390×844 and 1440px, with no overflow. Parashuram/Tarak use the requested book-cover placeholders pending portraits. Physical iPhone playback, live Meta receipt and production deployment remain unverified; no publishing.

- [x] Rebuild homepage hero, reader proof, why, gift preview, inline order, sample signup, FAQ and store footer.
- [x] Simplify shared navigation/sticky ordering; retain all page destinations and move Book 2/community access off home to Books/Author.
- [x] Verify 242 tests and browser checks at 390/768/1440: first-screen hero CTA/trust/sample visible at 390×844, no overflow, 44px targets, gift edit protection, tracking, sample signup and shop/ad checkout regressions. Payment/signup browser responses simulated; real orders, emails and Meta receipt unverified. No publishing.

- [x] Add Start Here and navigation/sitemap entry.
- [x] Add configurable Book 2 progress and reuse sample signup.
- [x] Add homepage social proof; 233 tests pass and six browser checks at 390/768/1280 verify links, covers, navigation fit and no overflow. JSON-LD untouched; no publishing. Book 2 progress numbers await Rituraj confirmation before publishing.

- [x] Add placement-only CheckoutStarted once per order-form view/modal opening. All 211 tests pass; browser recording-pixel checks confirm one event across all six fields on /signed-copy and /shop, reload reset, and one per legacy modal opening. No form values sent; no publish used. Live Meta receipt remains unverified.

- [x] Add InstagramPopupShown and InstagramFollowClick through the existing Meta helper only. All 207 tests pass and automatic build is clean; browser checks with a recording pixel confirm one event per action and unchanged dismissal/repeat prevention. Existing click events have no internal owner event log; Meta receipt and live deployment remain unverified. No publish used.

- [x] Add a once-per-visit desktop exit popup linking to the existing Instagram profile after 15 seconds; preserve ordering and owner pages. All 203 tests pass and automatic build is clean; browser checks confirm the destination, dismissal, reload prevention and no touch popup. No Lovable publish used; live deployment unverified.

- [x] Add the supplied fourth Soul mate theorist ending verbatim, update sitemap/canonical and story-scoped alias tests, and verify the reader flow. All 199 tests pass; automatic build is clean. Story index and sibling links already render from data; the new ending retains their label-free styling. Browser checks confirm all 11 paragraphs, canonical URL, numeric aliases and other-story fallback. No Lovable publish used; live auto-deployment unverified.

- [x] Normalize copied Kindle LPH links, replace noncanonical addresses and recover unknown/extra segments. All 195 tests pass, automatic build is clean, and 15 direct-load browser checks confirm canonical redirects, preserved campaign queries and unchanged ending paragraphs without runtime errors. No Lovable publish used; live auto-deployment unverified.

- [x] Add the visually verified Amazon LPH cover via hosted JPEG/legacy redirects and display it uncropped in catalogue cards and the alternate-endings index. All 168 tests and automatic build pass; six checks at 390/1280px confirm the hosted image loads at its natural ratio without overflow. No Lovable publish used; production auto-deployment remains unverified.

- [x] Set the supplied LPH Kindle edition, show its availability and primary link across catalogue/LPH pages, and retain the unset cover. All 168 tests pass, automatic build is clean, and both public Kindle links are verified in the preview. No Lovable publish used.

- [x] Feature the existing other books on Home, Books and `/other-books`, update navigation without adding a ninth teaser, and verify tests and three screen widths. All 167 tests and automatic build pass; nine page-size checks confirm shared alignment, loaded covers, no overflow, desktop navigation fit and mobile navigation. Production auto-deployment and external Amazon checkout remain unverified; no Lovable publish used.

- [x] Add opt-in Razorpay orders, verification/webhook, retry state and owner payment details while preserving keyless UPI fallback.
- [x] Use WhatsApp Web for fine-pointer devices and wa.me for touch devices.
- [x] Run payment tests and browser checks; document Vercel/Razorpay setup and verification limits. Live Razorpay/Atlas transactions and webhook delivery await owner environment/dashboard setup; browser flows use simulated provider responses.

- [x] Build approved multi-page series structure, www canonicals and legacy hash redirects.
- [x] Apply night-sky/firelight/gold theme and shared public-page alignment.
- [x] Run all tests and verify all public routes at 390, 768 and 1280px; preserve live order and tracking behavior. Completed in prior request (149 tests, 153 page-size checks); real order storage and UPI-app handoff remain unverified.

- [x] Fix desktop header purchase buttons wrapping across the header border; keep all purchase destinations and tracking unchanged.

- [x] Add compact `/signed-copy` ad page with shared order flow, landing tracking placements, silent campaign logging, noindex metadata and mobile autofill. All 115 tests pass; preview order/payment/done, refresh, canonical, campaign session persistence and homepage tracking regression verified at phone/desktop sizes. Form starts at 820px on 390×844 and 928px on 320×740. Real order persistence and UPI-app handoff remain unverified; no publishing or deployment.

- [x] Add owner-only Meta/GA4 comparison at /owner/insights with matching dates, scope and timezone, validated counts, ratios and streamed AI diagnosis. 92 tests pass; actual Vercel handler/AI call verified with synthetic counts and local owner code, UI checked through a test bridge at desktop/mobile, automatic build clean. Unpublished. Production verification awaits the owner's Vercel deployment and LOVABLE_API_KEY environment setup; no real campaign reports supplied.

- [x] Add the final story, The pursuit of perfection, verbatim (12/8/12 paragraphs), four sitemap URLs and nine-active/zero-coming-soon tests; 85 tests pass and automatic build is clean. Navigation, refreshed endings, paragraph counts, canonicals, hidden labels/purchases and no overflow verified at 390px, 768px and 1280px. Existing per-story Coming soon fallback remains available without an empty section. No helpline note; nothing published or deployed.

- [x] Add The night of the affair verbatim with three endings (13/10/17 paragraphs), four sitemap URLs and eight-active/one-coming-soon tests; 84 tests pass, automatic build clean, and navigation, refreshed slash variants, titles, canonicals and hidden labels/purchases verified at 390px, 768px and 1280px. No helpline note; nothing published or deployed.

- [x] Add The Facebook stalker verbatim with three endings, four sitemap URLs and seven-active/two-coming-soon tests; 83 tests pass, automatic build clean, and navigation, refreshed slash variants, titles, canonicals and hidden labels/purchases verified at 390px, 768px and 1280px. No helpline note; nothing published or deployed.

- [x] Restore The soul mate theorist's original three endings and legacy URLs; the fourth ending is tracked separately above.

- [x] Add the fifth story, The victim of many loves, verbatim under printed slug `victim-of-many-loves`; add hub and three sitemap URLs and five-active/four-coming-soon tests. No publishing or deployment.

- [x] Add the three verbatim endings for The practitioner of austerity, four sitemap URLs and updated four-story/five-coming-soon tests; 80 tests pass, automatic build clean, and story navigation, direct loads/refreshes, canonicals, internal-only labels and hidden header purchases verified at 390px, 768px and 1280px without publishing.

- [x] Add the three verbatim endings for The intimacy of space, four sitemap URLs and updated three-story/six-coming-soon tests; 79 tests pass, automatic build clean, and index, hub, ending navigation, canonicals, label-free metadata and direct loads/refreshes with both slash variants verified at 390px, 768px and 1280px without publishing.

- [x] Add the three verbatim endings for The emotional cripple, four sitemap URLs and updated data/route tests; 78 tests pass, automatic build clean, and index, hub, ending navigation, direct loads/refreshes and label-free metadata verified at 390px, 768px and 1280px without publishing.

- [x] Add "Love, Peace & Happiness: Alternate endings" to the Other books menu data (desktop dropdown and mobile menu), linking to /lph/alternate-endings/ with active highlighting on /lph paths; 76 tests pass and both entries verified at 390px, 768px and 1280px. Nothing published.

- [x] Restore the data-driven Love, Peace & Happiness pilot ending pages, story hub and indexes; direct loads/refreshes with both slash variants, canonicals, ending navigation, header exclusions and unknown-path 404s verified at 390px, 768px and 1280px without publishing. Existing Vercel SPA fallback retained.

- [x] Hide Raghav purchase buttons in the shared header on pen-name pages via `shouldShowPurchaseButtons(pathname)` driven by OTHER_BOOK_SERIES paths; 70 tests pass and header balance verified at 390px, 768px and 1280px on `/james-furrington` (buttons gone, menu/dropdown intact) and `/` (buttons present). Nothing published.

- [x] Catalogue now has 11 entries: add Amazon India ISBN 9363555208 immediately after the .com India book. Both supplied pages confirm “Cute cats in india”, Perfect Paperback, 90 pages and publisher; no description was exposed, so the blurb uses confirmed author/publisher only. Matching cover visually verified and hosted via `/books/9363555208.jpg`; optional format/pages/store metadata added. All 68 tests and automatic build pass; refreshed layouts verified at 390px, 768px and 1280px without overflow. Nothing published or deployed.

- [x] Fetch and visually verify all ten pen-name covers, including distinct Japan editions; optimize to quality-82 JPEGs stored via project asset pointers with local `/books/<ASIN>.jpg` redirects. Optional cover metadata and fallback cards added; 67 tests pass and all ten images load at 390px, 768px and 1280px with no overflow and bottom-aligned order buttons. No publishing.

- [x] Add Other books navigation and `/james-furrington` catalogue (now 11 typed book entries), linked pen-name note, page metadata and sitemap; direct loads/refreshes and mouse/keyboard menus verified at 390px, 768px and 1280px without overflow. Tablet uses the compact menu. Existing Vercel fallback and API routes unchanged; nothing published.
- [x] Correct homepage and pen-name canonical/sitemap URLs to the owner's real domain; 66 tests pass and cache-disabled refreshes load content/assets on `/`, `/james-furrington` and `/james-furrington/`. Keep root-relative Vite assets for trailing-slash deep links. Nothing published.

- [x] Build community signup after reviews with shared validation, WhatsApp contact and MongoDB `test.rituraj-community`; 59 tests pass and browser validation/success/duplicate/failure/navigation checks pass at 390px and 1280px without overflow. No publishing; real database read-back unavailable because MONGODB_URI is absent in the sandbox.

- [x] Add "Raghav Kartikeya's Wiki" section (69 Wikipedia term cards after the story section, plain page-flow list, no tracking) with data file and tests; verified at 1280×800 and 390×844 without publishing

- [x] Add on-demand latest news with cached Vercel RSS endpoint and editor-picks fallback; 40 tests pass, success/empty/error/refetch/restore verified at 1280×800 and 390×844 with no initial news request or overflow. Direct handler returned 15 live results; Vite does not execute serverless endpoints. Not published.

- [x] Add "The Indus Valley in the news" section (15 external link cards, newest first, no scroll trap or tracking) between the quiz and story sections; verified at 1280×800 and 390×844 without publishing

- [x] Extend the fixed order bar to desktop and resolve reproduced desktop scrolling/anchor issues; verified 48px buttons, sticky_bar tracking, buy-section hiding, footer clearance, wheel scrolling and no horizontal overflow at 1280×800, 1920×1080 and 390×844 without publishing

- [x] Correct trailer shapes (Instagram and Drive 1 tall, Drive 2 wide), use an Instagram link instead of embed; verified uncropped posters, no initial provider requests, correct Drive iframe activation and no overflow at 390px and 1280px

- [x] Add the owner-supplied sample PDF at the existing free-sample address and verify it opens without publishing

- [x] Conversion step 1: shared OrderBar (mobile and desktop), country-aware Amazon links, paired purchase buttons and optional Meta click tracking; verified without publishing
- [x] Mobile conversion step 2: UPI tap-to-pay button on the payment step (mobile only), copy-UPI fallback, PayClick tracking; verified without publishing

- [x] Add compact header and post-review buy links without duplicating the existing desktop link
- [x] Add hidden author video slot and four-question Indus quiz
- [x] Update sharing metadata, Book schema, robots and homepage-only sitemap; verify accessibility and interactions
- [x] Pinterest Save button under the hero cover (pins the cover, links to the site)

- [x] PhonePe order flow, order API, prices (₹408 incl. shipping)
- [x] Homepage redesign (stone/lapis/carnelian, Rozha One + Hind)
- [x] Fixes: QR payment wording, store email in orders, Amazon link, hide reviews
- [x] Paid-ad campaign tracking (UTM per session) in owner visitor view
- [x] Owner order log with paid/pending/cancelled statuses

- [x] /signed-copy-story mobile story ladder ad page with Ladder* pixel events; /signed-copy hero OrderClick

- [x] Update route search titles/descriptions and static homepage fallbacks; noindex missing/private pages; verify unchanged JSON-LD and all 51 sitemap URLs. Blanket current-date lastmod omitted: no authoritative page-specific significant-change timestamps.
