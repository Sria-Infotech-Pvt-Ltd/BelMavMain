import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { footerNav, legalNav } from "@/lib/nav";
import { SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-belmav-white text-belmav-black border-t-2 border-belmav-black">
      <div className="h-1 w-full bg-arc-full" />
      <div className="container-xl py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3">
            <Link href="/" className="inline-block" aria-label="BelMav Info Tech — home">
              <Image
                src="/logo-t.png"
                alt="BelMav Info Tech — IT Consulting and Services"
                width={1647}
                height={955}
                className="h-16 w-auto"
              />
            </Link>
            <p className="mt-4 text-lg font-medium leading-relaxed max-w-sm text-belmav-black/80">
              Making SAP transformation <span className="text-belmav-black">simpler</span>,{" "}
              <span className="text-belmav-gold">smarter</span> and{" "}
              <span className="text-belmav-red">more predictable</span>.
            </p>
            <div className="mt-6 space-y-3 text-sm text-belmav-black/70">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-belmav-red">
                <Mail size={16} className="text-belmav-red shrink-0" /> {SITE.email}
              </a>
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-belmav-red">
                <Phone size={16} className="text-belmav-red shrink-0" /> {SITE.phone}
              </a>
              <p className="flex items-start gap-2">
                <MapPin size={16} className="text-belmav-red shrink-0 mt-0.5" /> {SITE.address}
              </p>
            </div>
          </div>
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-belmav-red mb-4">
                  {col.heading}
                </p>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-belmav-black/70 hover:text-belmav-black">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="h-[2px] w-full bg-gradient-to-r from-belmav-gold to-belmav-red" />
      <div className="container-xl py-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <p className="text-xs text-belmav-black/50">© 2026 BelMav Info Tech. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-7 gap-y-2">
          {legalNav.map((l) => (
            <Link key={l.href} href={l.href} className="text-xs text-belmav-black/60 hover:text-belmav-black">
              {l.label}
            </Link>
          ))}
        </div>
        <p className="text-xs tracking-[0.15em] uppercase text-belmav-black/50">
          BELGIUM — EUROPE — WORLDWIDE DELIVERY
        </p>
      </div>
    </footer>
  );
}
