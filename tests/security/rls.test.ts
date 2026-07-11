import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// ============================================================================
// RLS is THE security barrier (spec §8.4, AGENTS.md). Everything else — the
// proxy, the ownerClient() re-checks — is defence in depth on top of it. These
// tests exercise the barrier itself by talking to the LIVE Supabase project
// with the anon key, exactly as an attacker with the public key would.
//
// The anon key is public by design (it ships to the browser); the security
// comes entirely from the policies in supabase/migrations/0001_init.sql. If
// any of these fail, the database is leaking or writable by the public.
//
// Requires .env.local + a migrated DB. When env is absent the whole suite is
// skipped; when env is present but the schema isn't migrated, each test skips
// itself with a clear note rather than reporting a false failure.
// ============================================================================

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const configured = Boolean(url && anonKey);

// Cookie-free anon client — identical construction to src/lib/supabase/public.ts.
const anon: SupabaseClient | null = configured
  ? createClient(url!, anonKey!, { auth: { persistSession: false, autoRefreshToken: false } })
  : null;

// Service-role client is used ONLY to clean up rows the positive-path test
// legitimately inserts. It bypasses RLS, so it never asserts anything.
const service: SupabaseClient | null =
  configured && serviceKey
    ? createClient(url!, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } })
    : null;

let migrated = false;

describe.runIf(configured)("RLS: anonymous access to the live database", () => {
  beforeAll(async () => {
    // Probe: does the schema exist? A missing relation means "not migrated",
    // which is inconclusive rather than a security failure.
    const { error } = await anon!.from("posts").select("id").limit(1);
    // 42P01 = undefined_table. Anything else (incl. no error) = migrated.
    migrated = !(error && error.code === "42P01");
  });

  function guard(ctx: { skip: (note?: string) => void }) {
    if (!migrated) ctx.skip("Supabase schema not migrated — run supabase/migrations first");
  }

  // ---- reads: only published content is visible ----------------------------

  it.each(["posts", "projects", "milestones"])(
    "anon only ever sees published rows in %s",
    async (table, ctx) => {
      guard(ctx);
      const { data, error } = await anon!.from(table).select("published");
      expect(error).toBeNull();
      for (const row of data ?? []) expect(row.published).toBe(true);
    },
  );

  it("anon cannot read the subscriber list (emails stay private)", async (ctx) => {
    guard(ctx);
    const { data } = await anon!.from("subscribers").select("email");
    // With RLS and no anon SELECT policy, the read yields nothing — never the
    // real email list.
    expect(data ?? []).toHaveLength(0);
  });

  it("anon may read public taxonomy (categories, tags)", async (ctx) => {
    guard(ctx);
    const cats = await anon!.from("categories").select("id");
    const tags = await anon!.from("tags").select("id");
    expect(cats.error).toBeNull();
    expect(tags.error).toBeNull();
  });

  // ---- writes: everything except subscribing is rejected -------------------

  it.each(["posts", "projects", "milestones", "categories", "tags", "site_settings"])(
    "anon INSERT into %s is rejected by RLS",
    async (table, ctx) => {
      guard(ctx);
      const { error } = await anon!
        .from(table)
        .insert({ title: "rls-probe", slug: `rls-probe-${Date.now()}`, name: "rls-probe", date: "2026-01-01", category: "project" });
      expect(error).not.toBeNull();
    },
  );

  it("anon UPDATE on posts is rejected by RLS (cannot flip published)", async (ctx) => {
    guard(ctx);
    const { data, error } = await anon!
      .from("posts")
      .update({ published: false })
      .neq("id", "00000000-0000-0000-0000-000000000000")
      .select("id");
    // Either an explicit policy error, or zero rows affected — never a
    // successful mutation of real content.
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  });

  // ---- the one allowed public write: subscribing ---------------------------

  it("anon CAN insert a subscriber (the only permitted public write)", async (ctx) => {
    guard(ctx);
    const email = `rls-test-${Date.now()}@example.com`;
    const { error } = await anon!.from("subscribers").insert({ email });
    expect(error).toBeNull();
    // Clean up so the real list isn't polluted (service role bypasses RLS).
    if (service) await service.from("subscribers").delete().eq("email", email);
  });

  afterAll(async () => {
    // Safety net: purge any probe subscribers a failed cleanup left behind.
    if (service) await service.from("subscribers").delete().like("email", "rls-test-%@example.com");
  });
});
