import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  collections: [
    { href: "/collections/banarasi", label: "Banarasi" },
    { href: "/collections/kanjivaram", label: "Kanjivaram" },
    { href: "/collections/chanderi", label: "Chanderi" },
    { href: "/collections/bridal", label: "Bridal Edit" },
  ],
  company: [
    { href: "/about", label: "Our Story" },
    { href: "/about#craftsmanship", label: "Craftsmanship" },
    { href: "/contact", label: "Contact Us" },
    { href: "/shop", label: "Shop All" },
  ],
  help: [
    { href: "/shipping", label: "Shipping & Returns" },
    { href: "/care", label: "Saree Care Guide" },
    { href: "/faq", label: "FAQ" },
    { href: "/privacy", label: "Privacy Policy" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-charcoal text-warm-white/70">
      {/* Main Footer */}
      <div className="section-padding py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/">
              <h2 className="text-2xl font-heading tracking-[0.15em] text-warm-white uppercase mb-4">
                <span className="text-gold-gradient">Madhumita</span>
              </h2>
            </Link>
            <p className="text-editorial text-gold/60 text-sm mb-6">
              Where Silk Meets Soul
            </p>
            <p className="text-sm leading-relaxed text-warm-white/50 max-w-xs">
              Curating India&apos;s finest handcrafted sarees — each piece a
              living testament to centuries of weaving artistry.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-label text-gold mb-6">Collections</h3>
            <ul className="space-y-3">
              {footerLinks.collections.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-label text-gold mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Newsletter */}
          <div>
            <h3 className="text-label text-gold mb-6">Help</h3>
            <ul className="space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div className="mt-8">
              <h3 className="text-label text-gold mb-3">Stay Connected</h3>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-warm-white/5 border border-warm-white/10 rounded-sm px-3 py-2 text-sm text-warm-white placeholder:text-warm-white/30 focus:outline-none focus:border-gold/50 transition-colors"
                />
                <button className="bg-gold hover:bg-gold-bright text-charcoal text-label px-4 py-2 rounded-sm transition-colors duration-300">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-warm-white/10" />

      {/* Bottom Bar */}
      <div className="section-padding py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-warm-white/40">
          © {new Date().getFullYear()} Madhumita. All rights reserved.
        </p>
        <p className="text-xs text-warm-white/40">
          Handcrafted in India with{" "}
          <span className="text-gold">♥</span>
        </p>
      </div>
    </footer>
  );
}
