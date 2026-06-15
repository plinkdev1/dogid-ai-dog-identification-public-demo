# Setup

`npm install && npm run dev` → http://localhost:5220. That's all — fully
client-side, no env, no backend.

**Tuning**: business-model defaults → `branding.config.ts` (keep equal to
the client's admin → Settings); breeds/listings column sets →
`src/tools/ListingsConverter.tsx` (must match the admin importer / seed
shapes); handbook template → `src/tools/HandbookGenerator.tsx`.

**Import paths**: breeds CSV → admin → Breeds → Import (≤200 rows/run);
listings JSON → marketplace seed or admin → Content → Marketplace.
