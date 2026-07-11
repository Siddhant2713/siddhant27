// Placeholder login — the proxy redirects unauthenticated /admin traffic here.
// Real form wires up Supabase Auth (email/password for a single owner account).
export default function AdminLoginPage() {
  return (
    <section className="mx-auto max-w-(--content-max) px-6 py-24">
      <h1 className="font-serif text-4xl font-semibold tracking-(--tracking-heading)">
        sign in
      </h1>
      <p className="mt-4 text-ink-secondary">
        supabase auth login form goes here.
      </p>
    </section>
  );
}
