import { afterEach, describe, expect, it, vi } from "vitest";

// The public `subscribe()` action is the ONLY write anon users can perform.
// It must (a) validate/normalise the email before ever touching the DB, and
// (b) never surface DB internals. We mock the Supabase public client so these
// are pure logic tests with no network.

const insert = vi.fn();

vi.mock("@/lib/supabase/public", () => ({
  publicClient: () => ({ from: () => ({ insert }) }),
}));

import { subscribe } from "@/app/actions";

afterEach(() => {
  insert.mockReset();
});

describe("subscribe() input validation", () => {
  it.each([
    "",
    "   ",
    "not-an-email",
    "missing@tld",
    "@no-local.com",
    "spaces in@email.com",
    "two@@at.com",
    "trailing@dot.",
  ])("rejects malformed address %j without hitting the DB", async (bad) => {
    const result = await subscribe(bad);
    expect(result).toEqual({ ok: false });
    expect(insert).not.toHaveBeenCalled();
  });

  it("normalises case and whitespace before insert", async () => {
    insert.mockResolvedValue({ error: null });
    const result = await subscribe("  Reader@Example.COM  ");
    expect(result).toEqual({ ok: true });
    expect(insert).toHaveBeenCalledWith({ email: "reader@example.com" });
  });

  it("treats a duplicate email as success (idempotent subscribe)", async () => {
    insert.mockResolvedValue({ error: { message: "duplicate key value violates unique constraint" } });
    const result = await subscribe("dupe@example.com");
    expect(result).toEqual({ ok: true });
  });

  it("fails closed on any other DB error", async () => {
    insert.mockResolvedValue({ error: { message: "permission denied for table subscribers" } });
    const result = await subscribe("blocked@example.com");
    expect(result).toEqual({ ok: false });
  });
});
