import { useEffect, useRef } from "react";
import { contact, navItems, products } from "../data/site";
import { Logo } from "./Logo";

export function Footer() {
  const location = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.location.hash === "#location") {
      location.current?.scrollIntoView();
    }
  }, []);

  return (
    <footer className="bg-black">
      <section id="location" ref={location} aria-labelledby="location-heading" className="surface-strata scroll-mt-24 border-y border-accent/20 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-accent">Location</p>
            <h2 id="location-heading" className="mt-3 font-display text-4xl text-bone">{contact.locationName}</h2>
            <p className="mt-4 leading-8 text-mist">{contact.addressLines.join(", ")}</p>
            <p className="mt-3 text-mist">GSTIN: {contact.gstin}</p>
            <a href={`mailto:${contact.email}`} className="mt-3 block w-fit text-mist hover:text-accent">Email our team</a>
            <a
              href={contact.mapShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-light"
            >
              Open Google listing
            </a>
          </div>
          <div className="premium-panel min-h-[300px] overflow-hidden border border-accent/25">
            <iframe
              title={contact.locationName + " map"}
              src={contact.mapEmbedUrl}
              className="h-full min-h-[300px] w-full border-0 grayscale-[20%]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
      <div className="px-4 pb-24 pt-16 sm:px-6 md:pb-10 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 border-t border-accent/20 pt-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-6 max-w-md leading-8 text-mist">
              Premium doors, windows, glass and architectural solutions for modern residential and commercial spaces.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-accent">Quick links</h3>
            <div className="mt-5 grid gap-3">
              {navItems.map(([label, id]) => (
                <a key={id} href={`#${id}`} className="text-mist transition hover:text-accent">{label}</a>
              ))}
              <a href="#location" className="text-mist transition hover:text-accent">Location</a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-accent">Products</h3>
            <div className="mt-5 grid gap-3">
              {products.map((product) => (
                <a key={product.title} href="#products" className="text-mist transition hover:text-accent">{product.title}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-bone/10 pt-6 text-sm text-mist md:flex-row md:items-center md:justify-between">
          <p>© 2026 {contact.company}. All Rights Reserved.</p>
          <a href={`tel:${contact.phone}`} className="hover:text-accent">{contact.displayPhone}</a>
        </div>
      </div>
    </footer>
  );
}
