import { beforeEach, describe, expect, it, vi } from "vitest";

// AGENTS.md invariant: "RLS is the real write barrier — never rely on the
// proxy alone." Belt-and-braces, every admin mutation ALSO re-checks the
// session server-side via ownerClient() before touching the DB. These tests
// assert that with no session, no mutation reaches Supabase — it fails closed
// with "not signed in". We mock the server client so `getUser()` returns no
// user, and spy on `from()` to prove the DB is never queried.

const getUser = vi.fn();
const from = vi.fn(() => {
  throw new Error("DB must not be reached without a session");
});
const storageRemove = vi.fn(() => {
  throw new Error("storage must not be reached without a session");
});

vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({
    auth: { getUser },
    from,
    storage: { from: () => ({ remove: storageRemove }) },
  }),
}));

// Actions import these Next helpers at module load; stub them so importing the
// module doesn't require a Next runtime.
// unstable_cache runs at module load (lib/data.ts wraps the public readers in
// it), so the stub has to return a pass-through rather than undefined.
vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
  updateTag: vi.fn(),
  revalidateTag: vi.fn(),
  unstable_cache: <A extends unknown[], R>(fn: (...args: A) => R) => fn,
}));
vi.mock("next/navigation", () => ({
  redirect: vi.fn(() => {
    throw new Error("redirect called");
  }),
}));

import * as actions from "@/app/(admin)/admin/actions";

beforeEach(() => {
  getUser.mockReset();
  from.mockClear();
  storageRemove.mockClear();
  // No authenticated user.
  getUser.mockResolvedValue({ data: { user: null } });
});

// Each entry invokes a mutation with throwaway arguments. None should reach
// the DB, so the argument shapes only need to type-check.
const mutations: Array<[string, () => Promise<unknown>]> = [
  ["savePost", () => actions.savePost({ title: "t", slug: "s", description: "", type: "article", body: "" })],
  ["publishPost", () => actions.publishPost("id", true)],
  ["deletePost", () => actions.deletePost("id")],
  ["duplicatePost", () => actions.duplicatePost("id")],
  ["saveProject", () => actions.saveProject({ title: "t", slug: "s", summary: "" })],
  ["deleteProject", () => actions.deleteProject("id")],
  ["saveMilestone", () => actions.saveMilestone({ date: "2026-01-01", title: "t", category: "project" })],
  ["deleteMilestone", () => actions.deleteMilestone("id")],
  ["createTag", () => actions.createTag("tag")],
  ["deleteTag", () => actions.deleteTag("id")],
  ["createCategory", () => actions.createCategory("cat")],
  ["deleteCategory", () => actions.deleteCategory("id")],
  ["saveSingleton", () => actions.saveSingleton("site_settings", { site_name: "x" })],
  ["renderPreview", () => actions.renderPreview("# hi")],
  ["deleteMedia", () => actions.deleteMedia("covers", "path.png")],
];

describe("admin mutations fail closed without a session", () => {
  it.each(mutations)("%s refuses when unauthenticated", async (_name, run) => {
    const result = (await run()) as { ok: boolean; error?: string };
    expect(result.ok).toBe(false);
    expect(result.error).toBe("not signed in");
    // The DB / storage were never touched.
    expect(from).not.toHaveBeenCalled();
    expect(storageRemove).not.toHaveBeenCalled();
  });
});
