import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  Check,
  Coffee,
  Footprints,
  Mail,
  MonitorPlay,
  PartyPopper,
  Phone,
  Presentation,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { Section, SectionHeader } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Meet at Squab: meeting rooms, venue hire and catering near Leamington Spa",
  description:
    "Hire the conference room or The Hideaway at Squab Hall Farm near Leamington Spa, with catering from The Hide. Meetings, training, interviews and private events for up to 40 people.",
  alternates: { canonical: "/meet" },
};

/**
 * Rooms, prices and catering from The Hide's website (hidecafe.co.uk/venue-hire
 * and /catering, December 2026). Layout photos and extra facilities from the
 * Squab venue brochure. Bookings are handled by The Hide.
 */
const EMAIL = "thehide@squab.co.uk";
const PHONE = "07939 411269";
const VENUE_URL = "https://www.hidecafe.co.uk/venue-hire";
const CATERING_URL = "https://www.hidecafe.co.uk/catering";
const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const rooms = [
  {
    id: "conference-room",
    name: "Conference Room",
    strap: "For meetings, training and away days",
    body: "A quiet, well-equipped room for board meetings, offsite strategy days, training and workshops, supported by catering from The Hide.",
    image: "/images/meet/conference-boardroom.webp",
    alt: "The conference room with a long boardroom table and black chairs",
    capacity: ["Boardroom layout: up to 20", "Theatre layout: up to 40"],
    features: ["Wi-Fi", "Projector", "Whiteboard", "Pens and paper included", "Tea and coffee included", "Free parking on site"],
    prices: [
      ["Half day", "up to 4 hours", "£168"],
      ["Full day", "up to 8 hours", "£270"],
    ],
    subject: "Conference room enquiry",
  },
  {
    id: "the-hideaway",
    name: "The Hideaway",
    strap: "For parties and get-togethers",
    body: "Tucked behind the café and built from reclaimed materials, The Hideaway is a relaxed room for birthdays, christenings, club meetings, workshops, coffee mornings and small events.",
    image: "/images/meet/hideaway-room.webp",
    alt: "The Hideaway, with wooden tables, a long cushioned bench and foliage and festoon lights on the ceiling",
    capacity: ["Up to 25 people"],
    features: ["Wi-Fi", "Food and drink from The Hide", "Free parking on site"],
    prices: [
      ["2 hours", "", "£50"],
      ["3 hours", "", "£70"],
      ["Extra hour", "", "£20"],
    ],
    subject: "The Hideaway enquiry",
  },
] as const;

const layouts = [
  { name: "Boardroom", capacity: "Up to 20", body: "Board meetings, panel interviews and round-table discussions.", image: "/images/meet/meet-boardroom.webp" },
  { name: "Theatre", capacity: "Up to 40", body: "Presentations, talks, launches and audience-led events.", image: "/images/meet/meet-theatre.webp" },
  { name: "Classroom", capacity: "Up to 16", body: "Structured training and courses, with everyone facing the screen.", image: "/images/meet/meet-classroom.webp" },
  { name: "U-shape", capacity: "Up to 38", body: "Interactive workshops where everyone can see each other.", image: "/images/meet/meet-u-shape.webp" },
] as const;

const uses = [
  { icon: Presentation, title: "Conferences & presentations", body: "Talks, product launches, client briefings and networking events for up to 40 guests, with a projector ready to go." },
  { icon: Users, title: "Meetings & away days", body: "Board meetings, planning days and workshops away from the usual desk, with tea and coffee included." },
  { icon: Footprints, title: "Interviews & assessment days", body: "A calm, professional setting for panel interviews and recruitment days. Candidates can wait over a coffee at The Hide." },
  { icon: PartyPopper, title: "Parties & community events", body: "Birthdays, christenings, club meetings and coffee mornings in The Hideaway, with food and drink from the café." },
] as const;

const catering = [
  {
    name: "Little extra",
    price: "£7.00",
    body: "A breakfast pastry or bacon roll with tea or coffee and biscuits, or afternoon tea or coffee with fruit and cake. Whatever the time of day, it keeps your meeting going.",
  },
  {
    name: "Working lunch",
    price: "£12.50",
    body: "A generous selection of sandwiches and light bites for meetings, training days and teams who want a proper lunch without losing the afternoon.",
    featured: true,
  },
  {
    name: "Full spread",
    price: "£16.50",
    body: "For events where food is part of the occasion: a broader selection of sandwiches, fruit, savoury items and sweet treats.",
  },
] as const;

export default function MeetPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src="/images/meet/conference-u-shape.webp"
          alt="The conference room at Squab Hall Farm set up in a U-shape"
          fill
          priority
          sizes="100vw"
          className="parallax -z-20 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/65 to-black/30 lg:bg-gradient-to-r lg:from-black/90 lg:via-black/65 lg:to-black/10" />
        <div className="container-page flex min-h-[32rem] flex-col justify-end py-14 lg:min-h-[36rem] lg:justify-center lg:py-20">
          <div className="max-w-2xl">
            <span aria-hidden className="mb-4 block h-1 w-12 rounded-full bg-squab-500" />
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-squab-300">Meet at Squab • Squab Hall Farm</p>
            <h1 className="text-display font-extrabold">
              Meet. Present. <span className="text-squab-400">Connect.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Two rooms to hire at Squab Hall Farm, just outside Leamington Spa: the conference room for meetings and training, and The Hideaway for parties and get-togethers. The Hide café is on hand for food and drink.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#enquire" size="lg">
                Enquire about your event <ArrowRight aria-hidden />
              </ButtonLink>
              <ButtonLink href="#rooms" size="lg" variant="onDark">
                See the rooms
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Key numbers */}
      <section aria-label="At a glance" className="bg-squab-500 text-ink">
        <dl className="container-page grid grid-cols-2 gap-4 py-6 sm:grid-cols-4">
          {[
            ["2 rooms", "conference room & The Hideaway"],
            ["Up to 40", "guests, theatre-style"],
            ["From £50", "for 2 hours"],
            ["From £7", "per person catering"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-2xl font-extrabold sm:text-3xl">{value}</dd>
              <dd className="text-sm font-semibold text-ink/75">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Rooms */}
      <Section id="rooms" aria-labelledby="rooms-heading">
        <SectionHeader
          id="rooms-heading"
          eyebrow="Rooms to hire"
          title="Two rooms, one friendly team"
          description="All prices include VAT. Catering from The Hide can be added to either room."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {rooms.map((r) => (
            <article key={r.id} id={r.id} className="flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--radius-panel)] bg-white ring-1 ring-line">
              <Media src={r.image} alt={r.alt} ratio="3/2" rounded={false} sizes="(min-width: 1024px) 50vw, 100vw" />
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-squab-700">{r.strap}</p>
                <h3 className="mt-2 text-2xl font-extrabold">{r.name}</h3>
                <p className="mt-3 leading-relaxed text-stone-muted">{r.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {r.capacity.map((c) => (
                    <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-sm font-bold text-white">
                      <Users aria-hidden className="size-3.5" /> {c}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
                  {r.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-squab-700" /> {f}
                    </li>
                  ))}
                </ul>
                <dl className={cn("mt-6 grid gap-3 border-t border-line pt-6", r.prices.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
                  {r.prices.map(([label, sub, price]) => (
                    <div key={label} className="rounded-[var(--radius-control)] bg-paper p-3">
                      <dt className="text-sm font-bold">{label}</dt>
                      {sub && <dd className="text-xs text-stone-muted">{sub}</dd>}
                      <dd className="mt-1 font-display text-2xl font-extrabold">{price}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-xs text-stone-muted">Prices include VAT.</p>
                <div className="mt-6 flex flex-wrap gap-3 pt-0 sm:mt-auto sm:pt-6">
                  <ButtonLink href={mailto(r.subject)} size="md">
                    Enquire about {r.name} <ArrowRight aria-hidden />
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Conference room layouts */}
      <Section id="layouts" aria-labelledby="layouts-heading" className="bg-white">
        <SectionHeader
          id="layouts-heading"
          eyebrow="Conference room layouts"
          title="Set up the way your day needs it"
          description="Tell us your numbers and the feel you're after, and we'll have the room ready for you."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {layouts.map((l) => (
            <figure key={l.name} className="min-w-0">
              <div className="relative">
                <Media src={l.image} alt={`The conference room set up ${l.name.toLowerCase()}-style`} ratio="4/3" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-sm font-bold text-white">{l.capacity}</span>
              </div>
              <figcaption className="mt-3">
                <h3 className="text-lg font-extrabold">{l.name}</h3>
                <p className="mt-1 text-sm text-stone-muted">{l.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-muted">
          {["Projector with HDMI and ClickShare", "Videoconferencing equipment", "Whiteboard", "Refreshment station", "On-site and overflow parking"].map((f) => (
            <li key={f} className="inline-flex items-center gap-1.5">
              <MonitorPlay aria-hidden className="size-4 text-squab-700" /> {f}
            </li>
          ))}
        </ul>
      </Section>

      {/* Uses */}
      <Section aria-labelledby="uses">
        <SectionHeader id="uses" eyebrow="What's it for?" title="Conferences, meetings, interviews and celebrations" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {uses.map(({ icon: Icon, title, body }) => (
            <article key={title} className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-line">
              <span className="grid size-11 place-items-center rounded-xl bg-squab-50 text-squab-700"><Icon aria-hidden className="size-5" /></span>
              <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
              <p className="mt-2 leading-relaxed text-stone-muted">{body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Catering */}
      <section aria-labelledby="catering" className="bg-hide-black py-14 text-white sm:py-20">
        <div className="container-page reveal">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <span aria-hidden className="mb-4 block h-1 w-10 rounded-full bg-hide-orange" />
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-hide-orange">
                <UtensilsCrossed aria-hidden className="mr-1.5 inline size-3.5" /> Catering from The Hide
              </p>
              <h2 id="catering" className="text-headline font-extrabold">Good food, wherever you&rsquo;re gathering</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/75">
                Freshly prepared catering for work meetings, training days, club functions and community events, delivered to your room on site. Salads, fruit, vegetarian and vegan options are available: just let the team know what you need.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                ["/images/meet/catering-sandwiches.webp", "A platter of sandwiches and wraps"],
                ["/images/meet/catering-platter.webp", "A sharing board of cheese, charcuterie and crackers"],
                ["/images/meet/catering-cakes.webp", "Carrot cake and chocolate mint bars with strawberries"],
              ].map(([src, alt]) => (
                <div key={src} className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)]">
                  <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 15vw, 33vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {catering.map((c) => (
              <article
                key={c.name}
                className={cn(
                  "flex flex-col rounded-[var(--radius-card)] p-6",
                  "featured" in c ? "bg-hide-orange text-black" : "bg-white/[0.06] ring-1 ring-white/15",
                )}
              >
                <h3 className="text-xl font-extrabold">{c.name}</h3>
                <p className="mt-3">
                  <span className="font-display text-4xl font-extrabold">{c.price}</span>
                  <span className={cn("ml-1 text-sm font-semibold", "featured" in c ? "text-black/70" : "text-white/60")}>per person</span>
                </p>
                <p className={cn("mt-3 flex-1 leading-relaxed", "featured" in c ? "text-black/80" : "text-white/75")}>{c.body}</p>
                <p className={cn("mt-4 text-xs font-semibold uppercase tracking-wide", "featured" in c ? "text-black/60" : "text-white/50")}>Minimum four people</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={mailto("Catering enquiry")} size="lg" className="bg-hide-orange text-black hover:bg-[#f7a443]">
              <Coffee aria-hidden /> Get a catering quote
            </ButtonLink>
            <a href={CATERING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">
              Catering details on The Hide&rsquo;s website <ArrowUpRight aria-hidden className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-4 text-sm text-white/55">Also available to collect for businesses off site.</p>
        </div>
      </section>

      {/* Visit */}
      <Section aria-labelledby="visit" className="bg-cream">
        <SectionHeader id="visit" eyebrow="Planning your visit" title="Getting here" />
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-[var(--radius-card)] bg-white p-6">
            <h3 className="font-extrabold">Where</h3>
            <p className="mt-2 text-stone-muted">Squab Hall Farm, Harbury Lane, Bishops Tachbrook, Leamington Spa CV33 9QB.</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-6">
            <h3 className="inline-flex items-center gap-2 font-extrabold"><Car aria-hidden className="size-4 text-squab-700" /> Parking</h3>
            <p className="mt-2 text-stone-muted">Free parking on site. Please park only in the designated customer spaces or the overflow car park. The property beside reception is a private residence, so please don&rsquo;t park there.</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-6">
            <h3 className="font-extrabold">On site</h3>
            <p className="mt-2 text-stone-muted">Squab is a working site. Follow the marked pedestrian routes and look out for vehicles.</p>
          </div>
        </div>
      </Section>

      {/* Enquire */}
      <Section id="enquire" aria-labelledby="enquire-heading">
        <div className="overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white lg:grid lg:grid-cols-2">
          <div className="p-8 sm:p-10 lg:p-12">
            <span aria-hidden className="mb-4 block h-1 w-12 rounded-full bg-squab-500" />
            <h2 id="enquire-heading" className="text-headline font-extrabold">Enquire about your event</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/80">
              Tell the team which room you&rsquo;d like, the date, how many people and whether you need catering, and they&rsquo;ll come back to you with availability and a price.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={mailto("Venue enquiry")} size="lg">
                <Mail aria-hidden /> Email The Hide
              </ButtonLink>
              <ButtonLink href={`tel:${PHONE.replace(/\s/g, "")}`} size="lg" variant="onDark">
                <Phone aria-hidden /> {PHONE}
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-white/65">
              Or use the{" "}
              <a className="font-semibold text-white underline underline-offset-4" href={VENUE_URL} target="_blank" rel="noopener noreferrer">
                venue enquiry form on The Hide&rsquo;s website
              </a>
              .
            </p>
          </div>
          <div className="relative hidden min-h-[20rem] lg:block">
            <Image src="/images/meet/hideaway-booths.webp" alt="" fill sizes="50vw" className="object-cover" />
          </div>
        </div>
      </Section>
    </>
  );
}
