import Link from "next/link";
import { ArrowRight, CalendarDays, Coffee, Newspaper, Search, Store, Tag } from "lucide-react";

const links = [
  { href: "/perks", label: "Squab Perks", body: "Exclusive offers from local businesses", icon: Tag },
  { href: "/businesses", label: "The Network", body: "Meet the businesses around you", icon: Store },
  { href: "/news", label: "News", body: "What’s happening at Squab", icon: Newspaper },
  { href: "/events", label: "Events", body: "Networking and community events", icon: CalendarDays },
  { href: "/the-hide", label: "The Hide", body: "Coffee and food at Squab Hall Farm", icon: Coffee },
];

export function NotFoundContent() {
  return (
    <div className="container-page max-w-3xl py-20 sm:py-24">
      <div className="text-center">
        <p className="font-display text-8xl font-extrabold leading-none text-squab-500">404</p>
        <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">We couldn&rsquo;t find that page</h1>
        <p className="mt-3 text-lg text-stone-muted">It may have moved, or an offer or event may have ended. Try a search, or head somewhere below.</p>
        <form action="/search" className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-card ring-1 ring-line focus-within:ring-squab-500">
          <Search aria-hidden className="size-5 shrink-0 text-stone-muted" />
          <label htmlFor="nf-search" className="sr-only">Search Squab Connect</label>
          <input id="nf-search" name="q" type="search" placeholder="Search perks, businesses, news…" className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-stone-muted" />
          <button type="submit" className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-white hover:bg-ink-soft">Search</button>
        </form>
      </div>
      <ul className="mt-12 grid gap-3 sm:grid-cols-2">
        {links.map(({ href, label, body, icon: Icon }) => (
          <li key={href}>
            <Link href={href} className="group flex h-full items-center gap-4 rounded-[var(--radius-card)] bg-white p-4 ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-lift">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-squab-50 text-squab-700"><Icon aria-hidden className="size-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold group-hover:text-squab-700">{label}</span>
                <span className="block text-sm text-stone-muted">{body}</span>
              </span>
              <ArrowRight aria-hidden className="size-4 text-stone-muted transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
        <li>
          <Link href="/" className="flex h-full items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink p-4 font-bold text-white hover:bg-ink-soft">
            Back to the homepage <ArrowRight aria-hidden className="size-4" />
          </Link>
        </li>
      </ul>
    </div>
  );
}
