import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-bold">Page not found</h1>
      <p className="mt-4 text-stone-600">
        That route does not exist. Head back to the site.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white"
      >
        Home
      </Link>
    </div>
  );
}