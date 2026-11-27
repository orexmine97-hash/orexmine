import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BUYER_CTA, CONTACT_EMAIL, SUPPLIER_CTA, mailto } from "@/lib/site";

// Gem mark used in the nav and footer.
export function Wordmark({ size = 22 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        style={{
          width: size,
          height: size,
          background: "linear-gradient(160deg, #f2b98f, #c86f3c)",
          clipPath: "polygon(50% 0, 100% 38%, 82% 100%, 18% 100%, 0 38%)",
        }}
      />
      <span className="font-heading text-base font-bold tracking-[0.16em]">OREXMINE</span>
    </span>
  );
}

const NAV = [
  ["How it works", "/#how"],
  ["For buyers", "/#buyers"],
  ["For suppliers", "/#suppliers"],
];

// Floating glass nav.
export function PublicHeader() {
  return (
    <header className="relative z-20 px-4 pt-3.5 sm:px-[clamp(16px,3vw,40px)]">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-white/95 py-2 pl-[18px] pr-2 backdrop-blur-xl"
        style={{
          background: "linear-gradient(135deg, rgba(251,252,250,0.88), rgba(251,252,250,0.66))",
          boxShadow: "inset 0 1px 0 #fff, 0 18px 40px -24px rgba(15,26,23,0.35)",
        }}
      >
        <Link href="/" aria-label="OREXMINE home" className="flex min-h-11 shrink-0 items-center">
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {NAV.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="inline-flex min-h-11 items-center whitespace-nowrap rounded-xl px-3 text-sm font-medium text-[#2c3a35] hover:bg-ink/5"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <a href={mailto("Enquiry")} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-bold">
            Contact
          </a>
          <Link
            href="/#start"
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-xl bg-accent px-[18px] text-sm font-bold text-[#fbfcfa] hover:opacity-90"
          >
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}

const FOOTER_NAV: [string, [string, string][]][] = [
  ["Trade", [["Apply as a buyer", BUYER_CTA], ["Register as a supplier", SUPPLIER_CTA], ["Request a quote", mailto("Quote request")]]],
  ["Company", [["How it works", "/#how"], ["For suppliers", "/#suppliers"], ["Compliance", "/#compliance"]]],
];

export function SiteFooter() {
  return (
    <footer className="border-t border-divider bg-soft">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-8 px-[clamp(16px,3vw,40px)] pb-8 pt-16">
        <div className="flex flex-col gap-3">
          <Link href="/" className="flex min-h-11 items-center"><Wordmark size={20} /></Link>
          <span className="text-sm text-muted">Nigeria&rsquo;s Mineral Gateway</span>
        </div>
        {FOOTER_NAV.map(([title, items]) => (
          <nav key={title} aria-label={title} className="flex flex-col text-[15px]">
            <span className="mb-1.5 font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">{title}</span>
            {items.map(([label, href]) => (
              <a key={label} href={href} className="flex min-h-11 items-center">{label}</a>
            ))}
          </nav>
        ))}
        <address className="flex flex-col gap-3 text-[15px] not-italic">
          <span className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">Contact</span>
          <span className="flex items-center gap-2.5"><MapPin size={16} className="shrink-0 text-muted" />12 Idowu Taylor Street, Victoria Island, Lagos</span>
          <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2.5"><Mail size={16} className="shrink-0 text-muted" />{CONTACT_EMAIL}</a>
          <span className="flex items-center gap-2.5"><Phone size={16} className="shrink-0 text-muted" />+234 201 700 4410</span>
        </address>
      </div>
      <div className="mx-auto max-w-[1280px] border-t border-divider px-[clamp(16px,3vw,40px)] py-3 text-[13px] text-muted">
        © 2026 Orexmine Limited · RC 1874562 · Illustrations and 3D models are presentation aids,
        not proof of a batch&rsquo;s grade, quantity, or provenance.
      </div>
    </footer>
  );
}
