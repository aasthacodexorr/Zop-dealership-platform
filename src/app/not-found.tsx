import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      className="min-h-[65vh] grid place-items-center bg-[#060b12] text-white py-20 px-6"
    >
      <div className="max-w-[540px] text-center">
        <div className="text-[0.78rem] font-bold tracking-[0.127em] uppercase text-[#ff755b] mb-4">
          404
        </div>
        <h1 className="text-[clamp(2.4rem,4.5vw,3.8rem)] font-bold mb-4">
          Page not found<span>.</span>
        </h1>
        <p className="text-[#cad1db] text-[1.1rem] mb-8">
          The page you are looking for is not available. Return to the ZOP Dealer homepage to explore the platform.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center font-bold tracking-[-0.02em] text-white bg-[#f64c33] hover:bg-[#e03f27] rounded-[9px] min-h-[50px] px-[27px] transition-colors"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
