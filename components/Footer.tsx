import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-silver/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-silver-dim sm:flex-row">
        <p>
          © {new Date().getFullYear()} Caleb&apos;s Career Consulting. All
          rights reserved.
        </p>
        <Link
          href="/dashboard"
          className="transition hover:text-emerald"
        >
          Log In To The Portal →
        </Link>
      </div>
    </footer>
  );
}
