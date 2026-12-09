// Minimal root page for the repository shell prior to archive unpack.
export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center p-6">
      <div className="max-w-lg w-full border border-neutral-800 rounded-lg bg-neutral-900/60 p-6 space-y-3">
        <h1 className="text-xl font-semibold tracking-tight">Workspace Shell</h1>
        <p className="text-sm text-neutral-400 leading-relaxed">
          Repository shell is initialized with <code className="text-neutral-200">README.md</code> and ready to push to GitHub.
          Add <code className="text-neutral-200">grok-workspace-5-fixed.zip</code> to proceed with unpacking and verification.
        </p>
      </div>
    </main>
  );
}
