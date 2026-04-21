"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-ivory pt-24">
      {/* Header */}
      <div className="section-padding pt-12 pb-16 text-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-label text-gold text-xs tracking-[0.3em] block mb-3"
        >
          Get in Touch
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-display text-charcoal text-3xl sm:text-4xl md:text-5xl mb-4"
        >
          We&apos;d Love to{" "}
          <span className="text-editorial text-gold">Hear</span> from You
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-charcoal/50 text-sm max-w-md mx-auto"
        >
          Whether you need styling advice, have a special request, or simply
          want to learn more about our sarees
        </motion.p>
      </div>

      <div className="section-padding pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2 className="font-heading text-2xl text-charcoal mb-8">
              Send Us a Message
            </h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-label text-charcoal/60 text-xs block mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-warm-white border border-charcoal/10 rounded-sm px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold/50 transition-colors"
                    placeholder="Priya"
                  />
                </div>
                <div>
                  <label className="text-label text-charcoal/60 text-xs block mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-warm-white border border-charcoal/10 rounded-sm px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold/50 transition-colors"
                    placeholder="Sharma"
                  />
                </div>
              </div>

              <div>
                <label className="text-label text-charcoal/60 text-xs block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-warm-white border border-charcoal/10 rounded-sm px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold/50 transition-colors"
                  placeholder="priya@example.com"
                />
              </div>

              <div>
                <label className="text-label text-charcoal/60 text-xs block mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full bg-warm-white border border-charcoal/10 rounded-sm px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold/50 transition-colors"
                  placeholder="Inquiry about Banarasi Silk"
                />
              </div>

              <div>
                <label className="text-label text-charcoal/60 text-xs block mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full bg-warm-white border border-charcoal/10 rounded-sm px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold/50 transition-colors resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <Button className="w-full sm:w-auto bg-charcoal text-warm-white hover:bg-charcoal-light text-label px-10 py-6 rounded-sm">
                Send Message →
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="space-y-10"
          >
            <div>
              <h2 className="font-heading text-2xl text-charcoal mb-8">
                Visit Our Atelier
              </h2>

              <div className="space-y-6">
                {[
                  {
                    icon: MapPin,
                    title: "Address",
                    lines: [
                      "Madhumita Silk House",
                      "42, Vishwanath Gali, Dashashwamedh",
                      "Varanasi 221001, Uttar Pradesh",
                    ],
                  },
                  {
                    icon: Phone,
                    title: "Phone",
                    lines: ["+91 98765 43210", "+91 0542 240 1234"],
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    lines: ["namaste@madhumita.in", "orders@madhumita.in"],
                  },
                  {
                    icon: Clock,
                    title: "Hours",
                    lines: [
                      "Mon – Sat: 10:00 AM – 7:00 PM",
                      "Sunday: By appointment only",
                    ],
                  },
                ].map(({ icon: Icon, title, lines }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-gold" />
                    </div>
                    <div>
                      <h3 className="text-label text-charcoal text-xs mb-1.5">
                        {title}
                      </h3>
                      {lines.map((line) => (
                        <p
                          key={line}
                          className="text-sm text-charcoal/60"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="aspect-video rounded-sm overflow-hidden bg-champagne relative">
              <div
                className="w-full h-full"
                style={{
                  background: `
                    radial-gradient(circle at 50% 50%, rgba(201,169,110,0.15) 0%, transparent 60%),
                    linear-gradient(135deg, #F5EFE6 0%, #E8D5C4 100%)
                  `,
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
                <MapPin size={32} className="text-gold/40" />
                <span className="text-label text-charcoal/30 text-xs">
                  Varanasi, India
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
