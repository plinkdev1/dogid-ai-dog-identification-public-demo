/* eslint-disable @typescript-eslint/no-explicit-any */
// Canned data for the PUBLIC demo (no backend). Shapes mirror the real
// queries closely enough to populate the showcase screens; anything not
// fixtured falls back to a safe empty default in the mock client.
import breedsRaw from "./breeds.json";

const RAW: any[] = Array.isArray(breedsRaw)
  ? breedsRaw
  : (breedsRaw as any).breeds || Object.values(breedsRaw)[0];

const DOG_IMG = [
  "/images/golden-retriever-dog-face-close-up-portrait.jpg",
  "/images/husky-dog-standing-profile-view-beautiful.jpg",
  "/images/corgi-dog-eating-food-bowl-cute.jpg",
  "/images/labrador-puppy-vet-check-calendar.jpg",
];

// Breed docs (add the _id/_creationTime the UI expects).
export const BREEDS: any[] = RAW.map((b, i) => ({
  _id: `breed_${b.breedId}`,
  _creationTime: Date.now() - i * 1000,
  imageUrl: undefined,
  ...b,
}));

const breedById = (id: string) => BREEDS.find((b) => b.breedId === id) ?? BREEDS[0];

// A handful "collected" into the kennel.
const COLLECTED = ["english-setter", "golden-retriever", "siberian-husky", "labrador-retriever", "pembroke-welsh-corgi", "german-shepherd", "beagle", "poodle"]
  .map((id, i) => {
    const breed = breedById(id) ?? BREEDS[i];
    return { ...breed, scanCount: ((i * 7) % 5) + 1, firstScannedAt: Date.now() - i * 86400000, lastScannedAt: Date.now() - i * 3600000 };
  })
  .filter(Boolean);

const SCAN_RESULT = (breed: any, demo = true) => ({
  isDog: true,
  notDogReason: undefined,
  breed: {
    breedId: breed.breedId, name: breed.name, confidence: 0.91, group: breed.group,
    origin: breed.origin, isMixed: false,
    secondaryBreeds: [{ name: "Alaskan Malamute", confidence: 0.06 }],
  },
  physical: { size: breed.size, coatType: "Dense double coat", estimatedAge: "Young (1–3 yrs)", colors: ["Tan", "White"] },
  temperament: breed.temperament ?? ["Loyal", "Playful", "Alert"],
  careTips: ["Brush the double coat 2–3× a week", "60+ minutes of daily exercise", "Keep nails trimmed and ears dry"],
  health: demo ? { detected: false, concerns: [], recommendations: ["Looks healthy — keep up regular vet checks."] } : undefined,
  rarity: breed.rarity ?? 3,
});

const RECENT_SCANS = COLLECTED.slice(0, 4).map((b, i) => ({
  _id: `scan_${i}`,
  _creationTime: Date.now() - i * 7200000,
  status: "complete",
  demo: true,
  imageUrl: DOG_IMG[i % DOG_IMG.length],
  result: SCAN_RESULT(b),
}));

const MARKET = [
  { title: "Full Groom · 60 min", vendor: "Happy Paws Grooming", category: "grooming", price: "$48", priceAmount: 48, image: "/images/dog-grooming-brushing-fur-care.jpg", rating: 4.9, reviewCount: 128, bookable: true, fastResponder: true, address: "14 Garden Street", city: "Lisbon" },
  { title: "Puppy Training (5 wk)", vendor: "Good Dog Academy", category: "training", price: "$180", priceAmount: 180, image: "/images/dog-training-school-class.jpg", rating: 4.8, reviewCount: 64, bookable: true, address: "88 Park Avenue", city: "Lisbon" },
  { title: "Premium Kibble 12kg", vendor: "NutriBowl", category: "food", price: "$59", priceAmount: 59, image: "/images/dog-nutrition-healthy-food-diet.jpg", rating: 4.7, reviewCount: 210, bookable: false },
  { title: "Dog Walking · daily", vendor: "City Paws Walkers", category: "services", price: "$22", priceAmount: 22, image: "/images/dog-exercise-running-park-healthy.jpg", rating: 4.9, reviewCount: 95, bookable: true, fastResponder: true, address: "2 Riverside Walk", city: "Porto" },
].map((m, i) => ({ _id: `mk_${i}`, _creationTime: Date.now() - i * 1000, providerId: `pr_${i}`, active: true, ...m }));

const TIPS = [
  { slug: "grooming-basics", title: "Essential Grooming Tips", category: "grooming", excerpt: "Keep your dog's coat healthy and shiny.", readMinutes: 5, image: "/images/dog-grooming-brushing-fur-care.jpg", likes: 42 },
  { slug: "exercise-needs", title: "How Much Exercise Does Your Dog Need?", category: "health", excerpt: "Different breeds, different needs.", readMinutes: 4, image: "/images/dog-exercise-running-park-healthy.jpg", likes: 31 },
  { slug: "nutrition-guide", title: "Best Nutrition Guide for Every Breed", category: "nutrition", excerpt: "Feed by life stage and body condition.", readMinutes: 7, image: "/images/dog-nutrition-healthy-food-diet.jpg", likes: 58 },
].map((t, i) => ({ _id: `tip_${i}`, _creationTime: Date.now() - i * 1000, content: ["This is a demo article body.", "Replace with your real content via the admin CMS."], liked: i === 0, ...t }));

const DOGS = [
  { _id: "dog_1", _creationTime: Date.now() - 9e8, name: "Rex", breedName: "Siberian Husky", breedId: "siberian-husky", sex: "male", birthDate: "2022-04-01", photoUrl: DOG_IMG[1] },
  { _id: "dog_2", _creationTime: Date.now() - 5e8, name: "Maya", breedName: "Golden Retriever", breedId: "golden-retriever", sex: "female", birthDate: "2021-09-15", photoUrl: DOG_IMG[0] },
];

const PROFILE_ME = {
  userId: "u_demo", isAnonymous: false, isPremium: true, email: "demo@dogid.app",
  profile: { _id: "p_demo", userId: "u_demo", displayName: "Alex (demo)", isPremium: true, language: "en", healthAnalysisDefault: true, onboardingComplete: true, avatarColor: "#16a34a" },
};

// Exact-name fixtures.
export const FIXTURES: Record<string, any> = {
  "profiles.me": PROFILE_ME,
  "legal.status": { accepted: true, currentVersion: "1.0", acceptedVersion: "1.0", needsAcceptance: false },
  // Pre-screen OFF in the demo: the sample scan always proceeds straight to the
  // canned result, so the showcase needs no network.
  "scans.quota": { used: 1, limit: null, mode: "daily", isPremium: true, guest: false, preClassifier: { enabled: false, minConfidence: 0.6 } },
  "scans.listRecent": RECENT_SCANS,
  "scans.get": { _id: "scan_live", _creationTime: Date.now(), status: "complete", demo: true, imageUrl: DOG_IMG[0], result: SCAN_RESULT(COLLECTED[0]) },
  "breeds.list": BREEDS,
  "breeds.get": BREEDS[0],
  "kennel.list": COLLECTED,
  "kennel.stats": { collected: COLLECTED.length, total: BREEDS.length, totalScans: 34, rareCount: 3 },
  "community.marketplace": MARKET,
  "community.adoptions": [],
  "community.events": [],
  "community.places": [],
  "places.list": [
    { _id: "pl_1", _creationTime: Date.now(), category: "beach", name: "Sunset Dog Beach", address: "Marina Promenade", city: "Lisbon", rating: 4.8, note: "Off-leash zone, water bowls at the kiosk", image: "/images/dog-friendly-beach-sunset.jpg" },
    { _id: "pl_2", _creationTime: Date.now(), category: "park", name: "Riverside Dog Park", address: "Riverside Walk", city: "Porto", rating: 4.7, note: "Agility equipment + shaded benches", image: "/images/dog-park-agility-equipment.jpg" },
    { _id: "pl_3", _creationTime: Date.now(), category: "restaurant", name: "The Patio Café", address: "12 Garden Street", city: "Lisbon", rating: 4.6, note: "Dog-friendly patio, leash required indoors", image: "/images/outdoor-cafe-dog-patio.jpg" },
    { _id: "pl_4", _creationTime: Date.now(), category: "hotel", name: "Pawsome Stay Hotel", address: "5 Coastal Road", city: "Cascais", rating: 4.9, note: "Pet beds + welcome treats", image: "/images/luxury-pet-hotel-lobby.jpg" },
  ],
  "vet.get": { clinicName: "Riverside Vet Clinic", phone: "+1 555 0184", address: "245 River Road, Lisbon", notes: "" },
  "tips.list": TIPS,
  "tips.get": TIPS[0],
  "dogs.list": DOGS,
  "tasks.list": [
    { _id: "task_1", _creationTime: Date.now(), title: "Brush Rex's coat", category: "grooming", dueAt: Date.now() + 864e5, done: false, dogId: "dog_1" },
    { _id: "task_2", _creationTime: Date.now(), title: "Heartworm preventive", category: "health", dueAt: Date.now() - 864e5, done: false, dogId: "dog_2" },
  ],
  "weights.listByDog": [
    { _id: "w1", _creationTime: Date.now() - 3e9, dogId: "dog_1", weightKg: 21.2, recordedAt: Date.now() - 3e9 },
    { _id: "w2", _creationTime: Date.now() - 2e9, dogId: "dog_1", weightKg: 22.8, recordedAt: Date.now() - 2e9 },
    { _id: "w3", _creationTime: Date.now() - 1e9, dogId: "dog_1", weightKg: 24.1, recordedAt: Date.now() - 1e9 },
  ],
  "community.championship": {
    month: new Date().toISOString().slice(0, 7),
    prize: { title: "$200 Pet Store Voucher", sponsor: "NutriBowl" },
    votedEntryId: null,
    isGuest: false,
    jury: [],
    myPending: [],
    entries: COLLECTED.slice(0, 6).map((b, i) => ({
      _id: `ce_${i}`,
      _creationTime: Date.now() - i * 1e6,
      image: DOG_IMG[i % DOG_IMG.length],
      dogName: ["Rex", "Maya", "Bolt", "Luna", "Cooper", "Bella"][i],
      breedName: b.name,
      authorName: ["Alex", "Sam", "Jo", "Kim", "Lee", "Max"][i],
      votes: 50 - i * 6,
      isFinalist: i < 2,
    })),
  },
  "community.myEntryCandidates": [],
  "chat.listConversations": [{ _id: "conv_1", _creationTime: Date.now(), title: "Is my Husky a healthy weight?", lastMessageAt: Date.now() }],
  "chat.listMessages": [
    { _id: "m1", _creationTime: Date.now() - 60000, role: "user", content: "Is my Husky a healthy weight at 24 kg?", pending: false },
    { _id: "m2", _creationTime: Date.now() - 30000, role: "assistant", content: "For an adult male Siberian Husky, 20–27 kg is the typical healthy range, so 24 kg sits right in the middle — great! Keep an eye on body condition: you should feel the ribs easily but not see them. (Demo response.)", pending: false, demo: true },
  ],
  "support.myTickets": [],
  "reviews.forItem": [
    { _id: "rv1", _creationTime: Date.now(), rating: 5, text: "Fantastic groom, my dog loved it!", hidden: false },
    { _id: "rv2", _creationTime: Date.now(), rating: 5, text: "Booked again — super friendly.", hidden: false },
  ],
};

// Arg-aware resolvers — make the detail screens show the item you tapped
// (not always the first), and complete the live scan flow.
const RECENT_BY_ID: Record<string, any> = Object.fromEntries(
  RECENT_SCANS.map((s) => [s._id, s]),
);
const LIVE_SCAN = FIXTURES["scans.get"];
const BY_ARG: Record<string, (args: any) => any> = {
  "breeds.get": (a) =>
    BREEDS.find((b) => b.breedId === (a?.breedId ?? a?.slug ?? a?.id)) ?? BREEDS[0],
  "breeds.bySlug": (a) => BREEDS.find((b) => b.breedId === a?.slug) ?? BREEDS[0],
  "tips.get": (a) => TIPS.find((t) => t.slug === (a?.slug ?? a?.id)) ?? TIPS[0],
  "tips.bySlug": (a) => TIPS.find((t) => t.slug === a?.slug) ?? TIPS[0],
  "dogs.get": (a) => DOGS.find((d) => d._id === (a?.dogId ?? a?.id)) ?? DOGS[0],
  // The freshly-created scan (id "scan_live") and any tapped recent scan.
  "scans.get": (a) => RECENT_BY_ID[a?.scanId ?? a?.id] ?? LIVE_SCAN,
};

// A single shared empty array so list queries keep a STABLE reference across
// renders (a fresh [] every call would retrigger effects/memos endlessly).
const EMPTY: readonly any[] = Object.freeze([]);

// List-y query names that should default to [] (never null) when not fixtured.
const LIST_HINTS = ["list", "recent", "forItem", "tickets", "messages", "conversations", "entries", "byDog", "marketplace", "adoptions", "events", "places", "all", "available", "feed", "search"];

export function resolveFixture(name: string, args?: any): any {
  if (args === "skip") return undefined;
  if (name in BY_ARG) return BY_ARG[name](args);
  if (name in FIXTURES) return FIXTURES[name];
  const leaf = name.split(".").pop() ?? "";
  if (LIST_HINTS.some((h) => leaf.toLowerCase().includes(h.toLowerCase()))) return EMPTY;
  // Unfixtured object query → `undefined` (the natural "loading" value),
  // so a page's `data === undefined ? <Loader/> : …` guard stays graceful and
  // never dereferences null. Anything user-visible is fixtured above.
  return undefined;
}
