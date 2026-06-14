import Section from '../components/Section';
import { bakery } from '../data/bakery';

export default function Contact() {
  return (
    <Section eyebrow="Visit us" title="Come find us in Denver">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="rounded-2xl overflow-hidden h-56">
            <img
              src="/images/contact.jpg"
              alt="Our storefront"
              className="w-full h-full object-cover"
            />
          </div>
          <iframe
            title="Map"
            className="w-full h-64 rounded-2xl border border-cocoa/10"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-105.005%2C39.735%2C-104.985%2C39.755&layer=mapnik"
            loading="lazy"
          />
        </div>
        <div className="space-y-6">
          <div className="bg-white/70 backdrop-blur rounded-2xl p-6 border border-cocoa/5">
            <h3 className="font-display text-xl text-cocoa">Address</h3>
            <p className="text-cocoa/80 mt-2">{bakery.address}</p>
            <p className="text-cocoa/80">{bakery.phone}</p>
            <p className="text-cocoa/80">{bakery.email}</p>
            <p className="text-cocoa/80 mt-2">{bakery.hours}</p>
          </div>
          <form className="bg-white/70 backdrop-blur rounded-2xl p-6 border border-cocoa/5 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <h3 className="font-display text-xl text-cocoa">Send us a note</h3>
            <input className="w-full px-4 py-2 rounded-full border border-cocoa/15 bg-cream focus:outline-none focus:ring-2 focus:ring-crust/40" placeholder="Your name" />
            <input type="email" className="w-full px-4 py-2 rounded-full border border-cocoa/15 bg-cream focus:outline-none focus:ring-2 focus:ring-crust/40" placeholder="Email" />
            <textarea rows={4} className="w-full px-4 py-2 rounded-2xl border border-cocoa/15 bg-cream focus:outline-none focus:ring-2 focus:ring-crust/40" placeholder="How can we help?" />
            <button type="submit" className="px-5 py-2 rounded-full bg-cocoa text-cream hover:bg-crust transition">Send</button>
            <p className="text-xs text-cocoa/50">Demo form — does not submit anywhere.</p>
          </form>
        </div>
      </div>
    </Section>
  );
}
