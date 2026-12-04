import Link from "next/link";

export default function NotFound() {
  return (
    <main className="leaf-texture grid min-h-screen place-items-center bg-forest px-6 text-center text-ivory">
      <div>
        <p className="eyebrow text-sage">404</p>
        <h1 className="si-display mt-4 text-4xl font-bold">පිටුව හමු නොවීය</h1>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-sage px-7 py-3 font-semibold text-forest">
          මුල් පිටුවට
        </Link>
      </div>
    </main>
  );
}
