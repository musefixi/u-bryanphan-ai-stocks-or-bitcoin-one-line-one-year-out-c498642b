import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = "Bitcoin wins the next 12 months: AI stocks must justify perfection-priced capex with earnings, while Bitcoin needs only relentless ETF demand against supply that cannot expand.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
