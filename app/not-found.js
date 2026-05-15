export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-8xl mb-6">🔬</div>
      <h1 className="text-4xl font-bold mb-3">404 — Experiment Not Found</h1>
      <p className="text-lg mb-8" style={{ color: '#94a3b8' }}>
        This page doesn&apos;t exist in the lab manual. Maybe it was never extracted?
      </p>
      <a href="/" className="btn-primary no-underline">← Back to Lab</a>
    </div>
  );
}
