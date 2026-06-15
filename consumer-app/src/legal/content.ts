import { BRANDING } from "@/lib/branding";

/**
 * ⚠ TEMPLATE LEGAL DOCUMENTS — English only, intentionally.
 *
 * These are professionally structured STARTING POINTS, not finished legal
 * documents. Whoever operates this app (you, or a white-label licensee) MUST:
 *   1. Replace every [bracketed placeholder] (company, jurisdiction, contact).
 *   2. Have local counsel adapt them per target market — privacy law differs
 *      materially by region (GDPR/EU, UK GDPR, CCPA/CPRA in California,
 *      LGPD in Brazil, PIPEDA in Canada, etc.).
 *   3. Re-review when features change (payments, UGC, push notifications).
 *
 * Translation of legal text is deliberately NOT part of the i18n system —
 * machine-translated legal language creates liability. Have counsel produce
 * per-language versions when targeting non-English markets.
 *
 * Section format: a `# ` line renders as a heading; everything else as
 * paragraphs. `{name}` is replaced with the configured brand name.
 */

type LegalDoc = { title: string; updated: string; body: string };

const name = BRANDING.name;

export const TERMS: LegalDoc = {
  title: "Terms of Service",
  updated: "[DATE]",
  body: `
# 1. Who we are & acceptance
These Terms govern your use of the ${name} application and related services (the "Service"), operated by [COMPANY LEGAL NAME], [ADDRESS] ("we", "us"). By creating an account or using the Service — including guest mode — you agree to these Terms. If you do not agree, do not use the Service.

# 2. What the Service is (and is not)
${name} uses artificial intelligence to identify dog breeds from photos and to provide general care information, including an optional visual health screening and an AI chat assistant. All AI output is probabilistic and informational only. THE SERVICE DOES NOT PROVIDE VETERINARY ADVICE, DIAGNOSIS OR TREATMENT, and is not a substitute for consultation with a licensed veterinarian. Always seek professional veterinary care for health concerns, and immediately in emergencies.

# 3. Accounts
You may use the Service as a guest (data tied to your device session) or with an account (email + password). You are responsible for safeguarding your credentials and for activity under your account. You must be at least [13/16 — set per jurisdiction] years old. We may suspend accounts that violate these Terms.

# 4. Your content
You retain ownership of photos and content you submit. You grant us a limited, worldwide, non-exclusive license to process, store and display that content solely to operate the Service (e.g. sending a photo to our AI provider for analysis, showing scans in your collection). You confirm you have the right to upload what you submit, and that you will not upload unlawful, infringing or harmful content.

# 5. Acceptable use
You agree not to: misuse or overload the Service; reverse-engineer it except where law permits; use it to harm animals or people; submit content depicting animal abuse; attempt to extract other users' data; or use automated means to access the Service beyond its intended interfaces.

# 6. Subscriptions & payments
Parts of the Service may require a paid subscription ("Premium"). Prices, billing periods and renewal terms are shown at purchase. Free-tier allowances (for example a number of AI scans per day, or a one-time allowance per account) are set by the operator, shown in the app, and may change prospectively. Purchases made through the Apple App Store or Google Play are processed and refunded under the respective store's terms; web purchases are processed by one of our third-party payment processors as shown at checkout — [PAYMENT PROVIDER / MERCHANT OF RECORD, e.g. Lemon Squeezy as merchant of record], and/or Stripe or PayPal where the operator has enabled them — under that processor's own terms and privacy policy. Where required by law you have withdrawal/refund rights; otherwise fees are non-refundable except as stated at purchase.

# 7. Marketplace, providers & events (platform role)

The marketplace, bookings, provider services, events and tickets connect you with INDEPENDENT third-party merchants and service providers ("Providers"). Providers are not our employees or agents. Any service, product or event you book or buy is a contract DIRECTLY between you and the Provider — the platform acts solely as an intermediary that facilitates discovery, communication and (when enabled) payment processing. We do not supervise, direct or control Providers' work and make no warranty as to its quality, safety, legality or fitness. To the maximum extent permitted by law, we are not liable for any loss, damage, injury (including to animals) or dispute arising from interactions, bookings, purchases, events or communications between users and Providers. We may — at our sole discretion and without obligation — review disputes raised in the app, request information from both parties (including the booking conversation), and apply remedies such as refunds (once payments are live), account measures or listing removal; doing so does not make us a party to the underlying contract. Providers additionally agree to the Merchant Code of Conduct.

# 8. Contests & championships

Monthly photo championships and provider-run contests are skill/popularity-based promotions, void where prohibited. ENTRIES: participation requires a registered (non-guest) account; the number of entries per account per month is limited as shown in the app; entries must be genuine, unmanipulated photographs of a real, living dog that you own or are authorized to photograph, submitted through the app's own scan pipeline. AI-GENERATED, AI-ALTERED OR COMPOSITED IMAGES ARE PROHIBITED. Entries may be screened automatically (including metadata/content-credential checks and AI-based authenticity analysis) and reviewed by moderators before or after publication; entries may be rejected, hidden or removed at the operator's discretion. VOTING: one vote per registered account per month; votes may be moved until the month ends (UTC); guest accounts cannot vote; incentivized, automated, traded or otherwise manipulated voting is prohibited. WINNER SELECTION: depending on the mode shown in the app for that month, the winner is either (a) the eligible entry with the most votes when the month closes, or (b) chosen from the top-voted finalists by a jury/ambassador panel whose members are named publicly in the app for transparency; in either case the operator's declared result is final. Prizes, when offered, are described in the app for that month; they are provided by the operator or a named sponsor, are not exchangeable for cash unless stated, and may require identity/eligibility verification before delivery. The operator may disqualify entries, entrants or voters for fraud or manipulation of any kind, may claw back prizes obtained through breach of this Section, and may modify or cancel a month's contest where necessary. Decisions are final. Where a contest is organized by a Provider, Section 7 applies to prize fulfilment.

# 9. Intellectual property
The Service, including software, design, breed library and editorial content, is owned by us or our licensors and protected by intellectual-property laws. These Terms grant you a personal, non-transferable, non-exclusive license to use the app for personal, non-commercial purposes. Breed reference data may include material derived from third-party sources credited in Section 14.

# 10. Disclaimers
THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE". TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING ACCURACY OF AI OUTPUT (BREED IDENTIFICATION AND ANY HEALTH OBSERVATIONS), MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT. Breed identification of mixed-breed dogs is inherently uncertain.

# 11. Limitation of liability
TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE WILL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR FOR DECISIONS MADE IN RELIANCE ON AI OUTPUT. OUR AGGREGATE LIABILITY FOR ALL CLAIMS RELATING TO THE SERVICE IS LIMITED TO THE GREATER OF THE AMOUNTS YOU PAID US IN THE 12 MONTHS BEFORE THE CLAIM OR [50] [CURRENCY]. Some jurisdictions do not allow certain limitations; in those, these limits apply to the extent permitted.

# 12. Termination
You may stop using the Service and delete your data at any time. We may suspend or terminate access for breach of these Terms, with notice where practicable. Sections that by their nature should survive (IP, disclaimers, liability) survive termination.

# 13. Changes
We may update the Service and these Terms. For material changes we will give reasonable notice in-app. Continued use after the effective date constitutes acceptance.

# 14. Third-party services & data credits
The Service relies on third-party processors (see the Privacy Policy), including a third-party AI provider and a cloud infrastructure provider. Breed reference data may include material from The Dog API (thedogapi.com), API Ninjas (api-ninjas.com), dogapi.dog and Wikidata (CC0). Their respective terms and attribution requirements are honored; this section provides that attribution.

# 15. Governing law & contact
These Terms are governed by the laws of [JURISDICTION], excluding conflict-of-law rules; mandatory consumer protections of your residence remain unaffected. Disputes: [VENUE / ARBITRATION CLAUSE — per counsel]. Contact: [SUPPORT EMAIL].
`,
};

export const PRIVACY: LegalDoc = {
  title: "Privacy Policy",
  updated: "[DATE]",
  body: `
# 1. Controller
[COMPANY LEGAL NAME], [ADDRESS] ("we") is the data controller for personal data processed via ${name}. Contact: [PRIVACY EMAIL]. [If required: our EU/UK representative and/or Data Protection Officer is [NAME, CONTACT].]

# 2. What we collect
Account data: email address and a hashed password (account users only; guest mode requires neither). Profile data: display name, language, settings. Content you provide: dog photos you scan, dog profiles (name, breed, birth date, weight entries), care tasks, vet contact details you save, and chat messages with the AI assistant. Technical data: basic logs needed to operate and secure the Service. We do NOT collect precise location, contacts, or advertising identifiers, and we show no third-party ads.

# 3. How we use data (and legal bases where GDPR applies)
To provide the Service — analyze photos for breed identification, maintain your collection, power care features (performance of contract). Optional visual health screening runs ONLY when you actively opt in for that scan (consent, withdrawable per scan). To improve and secure the Service (legitimate interests). To communicate service messages (performance of contract). We do not sell personal data and do not use it for third-party advertising.

# 4. AI processing
Photos you scan and messages you send to the assistant are processed by our third-party AI provider to generate results. AI output is probabilistic and informational only — never veterinary advice. [Confirm and state your API data-retention configuration with the provider, e.g. "API inputs/outputs are not used to train models" per the provider's current API terms.]

# 5. Processors & hosting
We use service providers under data-processing agreements: [AI PROVIDER] (AI processing), [INFRASTRUCTURE PROVIDER] (database, file storage, hosting), [HOSTING/CDN PROVIDER for the web app], and payment processors as enabled by the operator — [PAYMENT PROCESSORS] — which receive the data needed to process your purchase under their own policies; app-store purchases are processed by Apple/Google. If you sign in with a social provider (e.g. Google, Facebook, Apple, X/Twitter, GitHub), that provider shares your basic profile (name, email) with us and processes the sign-in under its own policy. International transfers, where they occur, rely on appropriate safeguards (e.g. EU Standard Contractual Clauses). [List storage regions if committed.]

# 6. Retention
Account data and content are kept while your account exists. You can delete individual scans, dogs, tasks and conversations in-app at any time; deletion removes associated stored photos. Guest-session data persists until the device session is cleared or [RETENTION PERIOD]. Backups expire on a rolling [PERIOD] schedule. [Align with your actual configuration.]

# 7. Your rights
Depending on your residence you may have rights to access, rectify, delete, port, restrict or object to processing, withdraw consent, and lodge a complaint with a supervisory authority (GDPR/UK GDPR), or rights to know/delete/correct and to non-discrimination (CCPA/CPRA — we do not "sell" or "share" personal information as defined there). Exercise rights via [PRIVACY EMAIL]. [In-app account deletion: state availability — required by Apple for App Store distribution.]

# 8. Children
The Service is not directed to children under [13/16 — per jurisdiction]. We do not knowingly collect their data; if you believe a child provided data, contact us for deletion.

# 9. Security
We apply appropriate technical and organizational measures: encrypted transport (TLS), scoped per-user data access enforced server-side, hashed credentials, and least-privilege secrets handling. No system is perfectly secure; we will notify you and authorities of breaches where legally required.

# 10. Changes & contact
We will announce material changes in-app before they take effect. Questions and requests: [PRIVACY EMAIL], [POSTAL ADDRESS].
`,
};
