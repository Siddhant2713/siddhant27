import { Signature } from "@/components/ui/Signature";
import { signIn } from "@/app/(admin)/admin/actions";

// Login — centered raised card over a soft ember glow, email + password,
// ember primary, mono error line (Admin.dc.html §login).
export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          top: "-10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 640,
          height: 520,
          background: "radial-gradient(circle at 50% 40%, var(--accent-soft), transparent 62%)",
          filter: "blur(28px)",
          opacity: 0.7,
        }}
      />
      <div className="relative z-10 w-full max-w-[400px] rounded-lg border border-line bg-surface-raised px-8 py-[34px] shadow-e3">
        <div className="mb-1.5 flex justify-center">
          <Signature nameSize={34} markSize={17} />
        </div>
        <div className="mb-[26px] text-center font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
          admin · sign in
        </div>

        {!configured && (
          <div className="mb-4 rounded-md border p-3 font-mono text-[0.72rem] leading-relaxed" style={{ borderColor: "var(--warning)", background: "color-mix(in oklab, var(--warning) 10%, var(--bg))", color: "var(--text-secondary)" }}>
            supabase isn&apos;t configured — copy .env.example to .env.local and fill in the keys,
            then run the migration in supabase/migrations.
          </div>
        )}
        <form action={signIn} className="flex flex-col gap-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-[0.82rem] font-semibold text-ink">
              email
            </label>
            <input id="email" name="email" type="email" required autoComplete="email" className="adm-in w-full" />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-[0.82rem] font-semibold text-ink">
              password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="adm-in w-full"
              style={error ? { borderColor: "var(--danger)" } : undefined}
            />
            {error && (
              <div className="mt-1.5 font-mono text-[0.75rem]" style={{ color: "var(--danger)" }}>
                that didn&apos;t match — try again.
              </div>
            )}
          </div>
          <button type="submit" className="btn btn-primary btn-lg mt-1 w-full justify-center">
            sign in
          </button>
        </form>
      </div>
    </div>
  );
}
