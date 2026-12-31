export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl sm:p-12">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-800 bg-emerald-950/60 px-3 py-1 text-sm text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          System Status: Ready
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          AI Kubernetes Agent
        </h1>
        <p className="mt-4 text-lg text-slate-300">
          Troubleshoot Kubernetes with AI
        </p>
        <button
          className="mt-8 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          type="button"
        >
          Investigate Cluster
        </button>
      </section>
    </main>
  );
}
