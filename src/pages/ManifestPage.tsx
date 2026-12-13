import { RouteManifestEntry } from '../content/routes';

export default function ManifestPage({ route }: { route: RouteManifestEntry }) {
  return (
    <main className="min-h-[75vh] px-[2.5%] pt-36 pb-24">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-8">
          <a href="/" className="hover:text-black">Home</a> / {route.name}
        </p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-[0.9] max-w-4xl">
          {route.name}
        </h1>
        <div className="mt-10 max-w-2xl border-t border-black/10 pt-8">
          <p className="font-mono text-base md:text-lg text-gray-600 leading-relaxed">
            This page is being prepared. Contact Websitter to discuss your requirements.
          </p>
          <a
            href="/contact-us/"
            className="mt-8 inline-flex rounded-full bg-black px-7 py-5 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#ccff00] hover:text-black"
          >
            Contact Us
          </a>
        </div>
      </div>
    </main>
  );
}
