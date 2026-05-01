import { Button } from "@/components/ui/button";
import { ChevronRight, MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";
import { content } from "../../../content";

/**
 * DESIGN PHILOSOPHY: Cinematic Film/Music Director's Pitch Deck
 * - Full-bleed cinematic photography as background
 * - Text overlaid directly on photos with no solid boxes
 * - Asymmetric composition: large text left-bottom, visual weight right-top
 * - Ultra-bold condensed headlines (ALL CAPS)
 * - Clean sans-serif body text
 * - Warm amber, caramel brown, off-white color palette
 * - Thin horizontal white lines as section dividers
 * - "PROJECT NAME | PAGE 00" labels at bottom-left
 */

export default function Home() {
  return (
    <div className="w-full overflow-hidden bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-amber-100">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold uppercase tracking-tighter text-amber-900">
              {content.header.logo}
            </div>
            <div className="text-xs uppercase tracking-widest text-amber-700/70">
              {content.header.tagline}
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {content.header.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm uppercase tracking-wider font-semibold text-amber-900 hover:text-amber-700 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-end justify-start pt-20 overflow-hidden">
        <img
          src={content.hero.backgroundImage}
          alt="Cafe Wonosobo"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="hero-overlay" />
        <div className="relative z-10 container pb-16 md:pb-24">
          <div className="max-w-2xl">
            <div className="section-label mb-4">KLOPAK | PAGE 01</div>
            <h1 className="text-7xl md:text-8xl font-bold uppercase leading-none mb-6 text-white drop-shadow-2xl">
              {content.hero.mainTitle}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
              {content.hero.description}
            </p>
            <a href={content.hero.ctaLink}>
              <Button
                className="uppercase font-bold tracking-wider bg-amber-700 hover:bg-amber-800 text-white"
                size="lg"
              >
                {content.hero.cta}
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent" />

      {/* About Section */}
      <section className="relative w-full py-20 md:py-32 bg-gradient-to-b from-white to-amber-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <div className="relative h-96 md:h-full min-h-96 rounded-sm overflow-hidden shadow-2xl">
              <img
                src={content.about.backgroundImage}
                alt="About Klopak"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 text-xs uppercase tracking-widest text-white/80 font-semibold drop-shadow-lg">
                KLOPAK | PAGE 02
              </div>
            </div>

            {/* Right: Content */}
            <div>
              <div className="section-label mb-4">{content.about.tagline}</div>
              <h2 className="text-5xl md:text-6xl font-bold uppercase mb-8 text-amber-900 leading-tight">
                {content.about.title}
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed font-light">
                {content.about.description}
              </p>
              <ul className="space-y-4 mb-8">
                {content.about.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-amber-700 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-700 font-light">{highlight}</span>
                  </li>
                ))}
              </ul>
              <a href={content.about.backgroundImage}>
                <Button
                  variant="outline"
                  className="uppercase font-bold tracking-wider border-amber-700 text-amber-900 hover:bg-amber-50"
                >
                  Pelajari Lebih Lanjut
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent" />

      {/* Menu Section */}
      <section className="w-full py-20 md:py-32 bg-white">
        <div className="container">
          <div className="mb-16">
            <div className="section-label mb-4">{content.menu.tagline}</div>
            <h2 className="text-5xl md:text-6xl font-bold uppercase mb-4 text-amber-900">
              {content.menu.title}
            </h2>
            <div className="w-24 h-1 bg-amber-700" />
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {content.menu.items.map((item, idx) => (
              <div
                key={idx}
                className="group cursor-pointer"
              >
                <div className="relative h-64 md:h-80 rounded-sm overflow-hidden mb-6 shadow-lg hover:shadow-2xl transition-shadow">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-2xl font-bold uppercase text-amber-900 mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-600 mb-4 font-light">
                  {item.description}
                </p>
                <div className="text-lg font-bold text-amber-700">
                  {item.price}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <a href={content.menu.ctaLink}>
              <Button
                className="uppercase font-bold tracking-wider bg-amber-700 hover:bg-amber-800 text-white"
                size="lg"
              >
                Lihat Menu Lengkap
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent" />

      {/* Gallery Section */}
      <section className="w-full py-20 md:py-32 bg-gradient-to-b from-white to-amber-50">
        <div className="container">
          <div className="mb-16">
            <div className="section-label mb-4">{content.gallery.tagline}</div>
            <h2 className="text-5xl md:text-6xl font-bold uppercase mb-4 text-amber-900">
              {content.gallery.title}
            </h2>
            <div className="w-24 h-1 bg-amber-700" />
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {content.gallery.images.map((image, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-sm shadow-lg">
                <div className="relative h-64 md:h-80">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-bold uppercase tracking-wider text-lg">
                    {image.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent" />

      {/* Contact Section */}
      <section className="relative w-full py-20 md:py-32 flex items-center overflow-hidden">
        <img
          src={content.contact.backgroundImage}
          alt="Contact"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-transparent" />

        <div className="relative z-10 container">
          <div className="max-w-2xl">
            <div className="section-label mb-4 text-white/80">KLOPAK | PAGE 05</div>
            <h2 className="text-5xl md:text-6xl font-bold uppercase mb-8 text-white leading-tight">
              {content.contact.title}
            </h2>
            <p className="text-xl text-white/90 mb-12 font-light">
              {content.contact.description}
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold mb-1">Lokasi</p>
                  <p className="text-white/80">{content.contact.details.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold mb-1">Telepon</p>
                  <a href={`tel:${content.contact.details.phone}`} className="text-white/80 hover:text-amber-400 transition-colors">
                    {content.contact.details.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold mb-1">Email</p>
                  <a href={`mailto:${content.contact.details.email}`} className="text-white/80 hover:text-amber-400 transition-colors">
                    {content.contact.details.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold mb-1">Jam Operasional</p>
                  <p className="text-white/80">{content.contact.details.hours}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6 mb-12">
              {content.contact.socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  className="text-white/70 hover:text-amber-400 transition-colors"
                  title={link.platform}
                >
                  {link.platform === "Instagram" && <Instagram className="w-6 h-6" />}
                  {link.platform === "Facebook" && <Facebook className="w-6 h-6" />}
                  {link.platform === "TikTok" && <span className="text-sm font-bold">TikTok</span>}
                </a>
              ))}
            </div>

            <a href={content.contact.ctaLink}>
              <Button
                className="uppercase font-bold tracking-wider bg-amber-600 hover:bg-amber-700 text-white"
                size="lg"
              >
                {content.contact.cta}
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-amber-950 text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-amber-900">
            <div>
              <h3 className="text-lg font-bold uppercase mb-4">{content.header.logo}</h3>
              <p className="text-sm text-white/70">{content.metadata.description}</p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase mb-4 text-amber-300">Navigasi</h4>
              <ul className="space-y-2">
                {content.header.navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 hover:text-amber-300 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase mb-4 text-amber-300">Legal</h4>
              <ul className="space-y-2">
                {content.footer.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 hover:text-amber-300 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="text-center text-sm text-white/60">
            {content.footer.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
}
