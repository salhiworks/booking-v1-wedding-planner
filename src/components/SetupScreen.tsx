// Production build without Supabase config: never show demo data or a
// simulated dashboard. Tell the site owner what to add instead.
export default function SetupScreen() {
  return (
    <div className="min-h-screen bg-ivory-50 grid place-items-center px-6">
      <div className="card-soft max-w-lg w-full p-8 md:p-10 text-center">
        <h1 className="font-display text-3xl leading-tight text-ink-900">
          This website isn't connected to its database yet.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-700/80">
          Site owner: add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your hosting environment
          variables, then redeploy.
        </p>
      </div>
    </div>
  );
}
