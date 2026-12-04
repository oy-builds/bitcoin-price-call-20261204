// Bitcoin Price Call: One Number, One Case
// Writes a single BTC/USD forecast for 21:00 WIB (14:00 UTC), 5 December 2026
// to /output/entry.txt. Deterministic, no network, no inputs.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORECAST =
  "BTC $51,750 at 21:00 WIB, 5 Dec 2026. The NSA quantum-warning crash cut BTC $59,600 to $50,900 on 3 Dec; the bounce stalls under $53,000 resistance and $2.64B of liquidations keep sellers in control, so price drifts to $51,000 support. Reclaiming $54,000 breaks the call.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORECAST, "utf8");
console.log(`Wrote ${FORECAST.length} chars to ${outPath}`);
