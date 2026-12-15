export default function Loading() {
  return (
    <main id="main" className="min-h-[60vh] grid place-items-center bg-white">
      <div className="flex items-center gap-3 text-[var(--sub)] text-[1rem] font-medium">
        <span className="w-3 h-3 rounded-full bg-[var(--orange)] animate-pulse" />
        Loading…
      </div>
    </main>
  );
}
