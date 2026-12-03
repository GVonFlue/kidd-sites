// Cornerstone Management — brand config
// Build Standard §4. Every field here is a VERIFIED fact or null.

export const brand = {
  // ── Identity ────────────────────────────────────
  key: 'cornerstone',
  name: 'Cornerstone Management',
  legalName: 'Cornerstone Management LLC',
  personName: 'Justus Kidd',
  // Header mark. Falls back to the wordmark when null, which is what Agent Kidd
  // ships with — the client has no logo for that brand.
  logo: '/cornerstone/CornerstoneLogo.png',
  shortName: 'Cornerstone',           // used in the nav pill, where space is tight
  tagline: null,                     // written in Phase 2
  domain: 'cornerstonemgmt.co',
  // Google Search Console HTML-tag verification. Paste ONLY the content="…"
  // value from Search Console (URL-prefix property, HTML tag method). null = no tag.
  // A DNS TXT record (Domain property) is the better method and needs no code.
  googleSiteVerification: null,

  // ── Contact ─────────────────────────────────────
  // Two lines, deliberately routed. Leasing is the default; sales carries the
  // HOA, commercial and real estate pages.
  phone: { display: '(316) 390-1009', href: '+13163901009', label: 'Leasing' },
  altPhone: { display: '(316) 390-2120', href: '+13163902120', label: 'Sales & HOA' },
  email: 'justus@agentkidd.com',     // only confirmed address; a @cornerstonemgmt.co alias is worth setting up
  address: {
    street: '309 S Laura',
    city: 'Wichita',
    state: 'KS',
    zip: '67211',
  },

  // ── Compliance (Build Standard §10) ─────────────
  // Kansas does not require a broker's license for residential property management
  // or for HOA/condo association management. It IS required for commercial
  // management and leasing, which Cornerstone offers — conducted under Real Broker.
  compliance: {
    brokerage: 'Real Broker, LLC',
    licenseName: 'Justus Kidd',
    licenseId: '251163',
    licenseState: 'KS',
    equalHousing: true,
    realtorLogo: true,
    // Client decision 2026-08-01: no IDX feed on V1, so no disclaimer is required.
    idxDisclaimer: false,             // not required unless MLS data is displayed
    mlsName: 'SCK MLS',              // Tier A. Only matters if MLS data is ever displayed.
    pmLicense: null,                 // not required in KS for residential/HOA management
  },

  // ── Social ──────────────────────────────────────
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100008046796707',
    instagram: 'https://www.instagram.com/jtkidd99',
    linkedin: 'https://www.linkedin.com/in/justuskidd',
    x: 'https://x.com/JustusAMDG',
    google: null,                    // GBP URL still needed. THIS domain carries the profile (client decision 2026-07-27).
  },

  // ── External systems ────────────────────────────
  external: {
    crm: 'lofty',
    pmSoftware: 'appfolio',
    leadSourceTag: 'ProyTech Site — Cornerstone',
    // AppFolio's public listings page for this account. VERIFIED LIVE — it was
    // serving four current listings when this was wired. Every "See available
    // rentals" button on the build reads from here.
    searchHandoffUrl: 'https://cornerstonemanagementks.appfolio.com/listings',

    // The AppFolio listings WIDGET, embedded in the page rather than linked.
    //
    // Paste the snippet AppFolio generates, verbatim, as a template string.
    // In AppFolio it is under the website / listings settings and looks roughly
    // like a <div> plus a <script src="https://cornerstonemanagementks.appfolio
    // .com/javascripts/listing.js">. Do not retype it or reconstruct it from
    // memory: the attributes carry the account's listing context and differ
    // between accounts.
    //
    // There is no public feed to build this natively — AppFolio's robots.txt
    // disallows /listings.json and /listings.rss — so the widget is the only
    // supported way to put live vacancies on a non-AppFolio site.
    //
    // Left null, the page shows a branded panel that sends people to the
    // listings page instead. Nothing is ever blank.
    listingEmbed: null,

    // FASTEST PATH TO LIVE LISTINGS, if AppFolio permits framing.
    // Flip to true, load /availability in a real browser, and look:
    //   listings visible  -> leave it on, done
    //   empty or refused  -> AppFolio sends X-Frame-Options, set it back to
    //                        false and use listingEmbed instead
    // It could not be verified from the build environment, which has no direct
    // outbound browser access, so it ships OFF rather than shipping a maybe.
    // The handoff button renders either way, so neither setting can leave the
    // page without a route to the vacancies.
    listingIframe: false,

    // Owner, resident and HOA portals are HOSTED BY APPFOLIO. Nothing is built
    // here and nothing should be: an owner's statements and a resident's ledger
    // live in AppFolio, and a second set of credentials on this site would be a
    // liability with no upside.
    //
    // THE URLS ARE THE CLEAN ENTRY POINTS, not the raw links the client sent.
    // What he pasted were fully-formed OAuth authorize URLs with an embedded
    // client_id and an EMPTY `state` parameter — the address bar contents of a
    // login he happened to be part-way through. Those are generated per attempt,
    // and pinning one into the site risks the day AppFolio rotates the client or
    // starts rejecting a blank state. Linking the portal root lets AppFolio build
    // its own authorize request, which is what it does when anyone types the
    // address. The subdomain below is taken straight out of his redirect_uri.
    //
    // RESIDENT AND HOA ARE THE SAME LOGIN. The two links he sent are byte for
    // byte identical. AppFolio serves homeowners and tenants through one portal,
    // so both labels point at the same place on purpose — a homeowner looking
    // for "HOA" should not have to know it is called the resident portal.
    portals: [
      { key: 'resident', label: 'Resident portal', url: 'https://cornerstonemanagementks.appfolio.com/connect/users/sign_in', primary: true },
      { key: 'hoa',      label: 'HOA homeowner portal', url: 'https://cornerstonemanagementks.appfolio.com/connect/users/sign_in' },
      { key: 'owner',    label: 'Owner portal', url: 'https://cornerstonemanagementks.appfolio.com/oportal/users/log_in', primary: true },
    ],
    booking: null,
    // The full AppFolio API, which is a separate gated request and is NOT
    // needed for listings. Kept null deliberately.
    listingFeed: null,
  },

  // ── Design tokens ───────────────────────────────
  // Sampled from the live site 2026-07-27. See Checkpoint 0 §5.
  theme: {
    colors: {
      ink: '#1A1D1F',
      surface: '#FFFFFF',
      surfaceDeep: '#16191B',        // Cornerstone leads dark — existing brand equity
      wash: '#F2F3F3',
      line: '#DCDEDF',
      accent: '#C2832A',             // brass, measured off the live buttons. FILLS ONLY (3.2:1 on white)
      accentInk: '#8A5C13',          // AA-safe as text on light grounds
      accentLift: '#D9A648',         // AA-safe on dark grounds
    },
    fonts: { display: 'Archivo', body: 'IBM Plex Sans', mono: 'IBM Plex Mono' },
  },

  // ── Chatbot (Build Standard §9) ─────────────────
  // On this brand the bot is also the maintenance intake and triage surface.
  bot: {
    name: 'Mason',
    greeting: null,                  // Phase 2
    chips: [],                       // Phase 2
    enabled: true,
    // Screening questions before a maintenance issue escalates to a tech.
    // Third question was never stated in the discovery call — client to supply.
    maintenanceScreening: [
      'Are there batteries in the thermostat?',
      'Have you changed the filter recently?',
      null,
    ],
    dispatchChannel: 'imessage',     // confirmed in discovery, not WhatsApp
  },

  // ── Verified stats ──────────────────────────────
  stats: {
    // Door, home and unit counts removed at the client's request (2026-12-01).
    // Do not add them back: this block is fed to the chatbot as verified facts.
    apartmentBuildings: 2,           // live site homepage
    hoas: 7,
    residents: '1,000+',
    yearsInBusiness: 4,
  },

  photos: {
    // Studio shot, on the site's own wash ground. `square` is what goes into the
    // JSON-LD Person node, so it is the image Google may show next to him.
    portrait: '/cornerstone/justus-studio-portrait.jpg',
    square: '/cornerstone/justus-studio-square.jpg',
    alt: 'Justus Kidd',
  },

  services: [
    'Single-family management',
    'Multifamily management',
    'HOA management',
    'Commercial leasing',
    'Tenant placement only',
    'Maintenance coordination',
    'Rent collection',
    'Owner reporting',
  ],

  // Distinctive and verified from the live site. Describe programs administered,
  // never who lives in the housing — Build Standard §11.
  subsidizedPrograms: ['Section 8', 'HOPE VI', 'RAD', 'LIHTC'],

  serviceArea: {
    primary: 'Wichita metro',
    secondary: 'South-central Kansas',
    statewide: 'Kansas',
    minimumNote: null,               // "new locations require a minimum" — a minimum of what?
  },

  // ── Section toggles ─────────────────────────────
  sections: {
    reviews: true,
    crossPromo: true,                // committed scope: agent block with his face and story
    listings: false,                 // pending AppFolio API access
  },
};

export default brand;
