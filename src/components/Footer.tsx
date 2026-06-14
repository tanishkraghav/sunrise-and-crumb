import { bakery } from '../data/bakery';

export default function Footer() {
  return (
    <footer className="border-t border-cocoa/10 bg-cream">
      <div className="max-w-6xl mx-auto px-6 py-10 grid gap-6 md:grid-cols-3 text-sm">
        <div>
          <h3 className="font-display text-lg text-cocoa">{bakery.name}</h3>
          <p className="text-cocoa/70 mt-2">{bakery.tagline}</p>
        </div>
        <div>
          <p className="text-cocoa/80">{bakery.address}</p>
          <p className="text-cocoa/80">{bakery.phone}</p>
          <p className="text-cocoa/80">{bakery.hours}</p>
        </div>
        <div className="flex gap-4 md:justify-end items-start">
          <a href={bakery.socials.instagram} aria-label="Instagram" className="hover:text-crust">Instagram</a>
          <a href={bakery.socials.facebook} aria-label="Facebook" className="hover:text-crust">Facebook</a>
          <a href={bakery.socials.tiktok} aria-label="TikTok" className="hover:text-crust">TikTok</a>
        </div>
      </div>
      <div className="text-center text-xs text-cocoa/50 pb-6">© {new Date().getFullYear()} {bakery.name}. Demo site — all data fictional.</div>
    </footer>
  );
}
