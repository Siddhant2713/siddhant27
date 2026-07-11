import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

// The Next 16 proxy (src/proxy.ts → updateSession) is the UX auth boundary for
// /admin/*. It is NOT the security barrier (RLS is), but it must reliably:
//   - bounce unauthenticated visitors from /admin/* to /admin/login
//   - let the login page itself through when unauthenticated
//   - bounce an already-signed-in user away from /admin/login
//   - fall back to the login page when Supabase env is absent (fresh clone)
// We mock @supabase/ssr so getUser() returns whatever the test wants.

let mockUser: { id: string } | null = null;

vi.mock("@supabase/ssr", () => ({
  createServerClient: () => ({
    auth: { getUser: async () => ({ data: { user: mockUser } }) },
  }),
}));

import { updateSession } from "@/lib/supabase/proxy";

const ENV = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL,
  key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};

function req(path: string) {
  return new NextRequest(new URL(`http://localhost${path}`));
}

function locationOf(res: Response) {
  const loc = res.headers.get("location");
  return loc ? new URL(loc).pathname : null;
}

beforeEach(() => {
  mockUser = null;
  process.env.NEXT_PUBLIC_SUPABASE_URL = ENV.url ?? "http://stub.supabase.co";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = ENV.key ?? "stub-anon-key";
});

afterEach(() => {
  process.env.NEXT_PUBLIC_SUPABASE_URL = ENV.url;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = ENV.key;
});

describe("admin proxy auth gate", () => {
  it("redirects an unauthenticated visitor from /admin to the login page", async () => {
    mockUser = null;
    const res = await updateSession(req("/admin"));
    expect(locationOf(res)).toBe("/admin/login");
  });

  it("redirects an unauthenticated visitor from a deep /admin route", async () => {
    mockUser = null;
    const res = await updateSession(req("/admin/posts/123"));
    expect(locationOf(res)).toBe("/admin/login");
  });

  it("lets an unauthenticated visitor reach /admin/login", async () => {
    mockUser = null;
    const res = await updateSession(req("/admin/login"));
    expect(locationOf(res)).toBeNull();
  });

  it("redirects an authenticated user away from /admin/login to the dashboard", async () => {
    mockUser = { id: "owner" };
    const res = await updateSession(req("/admin/login"));
    expect(locationOf(res)).toBe("/admin");
  });

  it("lets an authenticated user reach a protected /admin route", async () => {
    mockUser = { id: "owner" };
    const res = await updateSession(req("/admin/posts"));
    expect(locationOf(res)).toBeNull();
  });

  it("falls back to the login page when Supabase env is missing", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const res = await updateSession(req("/admin/posts"));
    expect(locationOf(res)).toBe("/admin/login");
  });

  it("shows the login page (no redirect loop) when env is missing", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const res = await updateSession(req("/admin/login"));
    expect(locationOf(res)).toBeNull();
  });
});
