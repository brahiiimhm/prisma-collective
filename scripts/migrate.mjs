// Applies every SQL file in supabase/migrations/ to the Postgres database in
// the environment. Vercel's Supabase integration provides the connection
// string (POSTGRES_URL*); locally those variables are usually absent, so the
// step is skipped and `npm run build` still works (the form falls back to demo
// mode). Statements are idempotent, so running this on every Production build
// keeps the schema in sync with the repository.

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const migrationsDir = path.join(root, "supabase", "migrations");

// Supabase's pooler presents a certificate chain Node does not trust by
// default, so we connect with `rejectUnauthorized: false`. A `sslmode` query
// parameter would override that explicit `ssl` option, hence strip it.
function withoutSslMode(rawUrl) {
  try {
    const parsed = new URL(rawUrl.trim());
    parsed.searchParams.delete("sslmode");
    parsed.searchParams.delete("ssl");
    return parsed.toString();
  } catch {
    return rawUrl.trim();
  }
}

const candidates = [
  ["POSTGRES_URL_NON_POOLING", process.env.POSTGRES_URL_NON_POOLING],
  ["POSTGRES_URL", process.env.POSTGRES_URL],
  ["POSTGRES_PRISMA_URL", process.env.POSTGRES_PRISMA_URL],
  ["DATABASE_URL", process.env.DATABASE_URL],
]
  .filter(([, value]) => typeof value === "string" && /^postgres(?:ql)?:\/\//.test(value.trim()))
  .map(([name, value]) => [name, withoutSslMode(value)]);

if (candidates.length === 0) {
  console.log("[migrate] No Postgres connection string in the environment; skipping migrations.");
  process.exit(0);
}

const files = (await readdir(migrationsDir)).filter((name) => name.endsWith(".sql")).sort();
if (files.length === 0) {
  console.log("[migrate] No migration files found; nothing to apply.");
  process.exit(0);
}

for (const [envName, rawUrl] of candidates) {
  const client = new pg.Client({
    connectionString: rawUrl.trim(),
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 10_000,
    query_timeout: 60_000,
  });

  try {
    await client.connect();
  } catch (error) {
    console.warn(`[migrate] Could not connect via ${envName}: ${error.message}`);
    await client.end().catch(() => {});
    continue;
  }

  try {
    for (const file of files) {
      const sql = await readFile(path.join(migrationsDir, file), "utf8");
      console.log(`[migrate] Applying ${file}`);
      await client.query(sql);
    }
    console.log(`[migrate] Applied ${files.length} migration file(s) via ${envName}.`);
    await client.end();
    process.exit(0);
  } catch (error) {
    console.error(`[migrate] Migration failed via ${envName}: ${error.message}`);
    await client.end().catch(() => {});
    process.exit(1);
  }
}

console.error("[migrate] Could not connect to the database with any available connection string.");
process.exit(1);
