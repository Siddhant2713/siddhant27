// Admin (CMS) shell. Route protection happens in src/proxy.ts (session check)
// and, defensively, in server code via lib/supabase/server.ts. RLS is the
// final enforcement layer.
export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <main className="flex-1">{children}</main>;
}
