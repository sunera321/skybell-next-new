"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Mail } from "lucide-react";
import { site } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

const services = [
  "Managed WiFi Solutions",
  "Networking & Structured Cabling",
  "CCTV & Security",
  "PABX & Telecom",
  "Smart Home Automation",
  "Cloud & IT Solutions",
  "Custom Software & Apps",
  "AI & Automation",
  "Solar & Power Solutions",
  "Other",
];

export default function ContactForm() {
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const phone = data.get("phone") as string;
    const service = data.get("service") as string;
    const message = data.get("message") as string;
    const channel =
      (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email" ? "email" : "whatsapp";

    const text = `Hello SkyBell, my name is ${name}.${
      service ? ` I am interested in: ${service}.` : ""
    }${message ? ` ${message}` : ""}${phone ? ` You can reach me on ${phone}.` : ""}`;

    if (channel === "email") {
      const subject = `Quote request${service ? ` – ${service}` : ""} (${name})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
    }
    setSent(channel);
    form.reset();
    setTimeout(() => setSent(null), 4000);
  }

  const inputCls =
    "w-full rounded-xl border-[1.5px] border-grey-200 bg-grey-50 px-4 py-3.5 text-[0.95rem] text-ink transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100";

  return (
    <div className="relative rounded-3xl border border-grey-200 bg-white p-8 shadow-sm sm:p-10">
      <h3 className="text-xl font-bold text-navy-900">Request a Free Quote</h3>
      <p className="mt-1.5 mb-6 text-sm text-ink-muted">Fill in your details and we&apos;ll get back to you shortly.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-semibold text-navy-800">Full Name</label>
            <input id="name" name="name" type="text" required placeholder="Your name" className={inputCls} />
          </div>
          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-navy-800">Phone Number</label>
            <input id="phone" name="phone" type="tel" required placeholder="07X XXX XXXX" className={inputCls} />
          </div>
        </div>
        <div>
          <label htmlFor="service" className="mb-2 block text-sm font-semibold text-navy-800">Service Interested In</label>
          <select id="service" name="service" defaultValue="" className={inputCls}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-semibold text-navy-800">Message</label>
          <textarea id="message" name="message" rows={4} placeholder="Tell us a little about your requirement..." className={inputCls} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1.4fr_1fr]">
          <button
            type="submit"
            value="whatsapp"
            className="flex w-full items-center justify-center gap-2 rounded-full grad-brand px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Send via WhatsApp
          </button>
          <button
            type="submit"
            value="email"
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-grey-300 px-6 py-4 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white"
          >
            <Mail className="h-4 w-4" />
            Send by Email
          </button>
        </div>

        <p className="text-xs text-ink-muted">
          Your message is pre-filled in WhatsApp or your email app — or write to us directly at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-blue-600">{site.email}</a>.
        </p>
      </form>

      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="absolute inset-x-6 bottom-6 flex items-center gap-2 rounded-xl bg-green-500/10 px-4 py-3 text-sm font-medium text-green-700"
          >
            <CheckCircle2 className="h-4 w-4" />
            {sent === "email" ? "Opening your email app..." : "Opening WhatsApp with your message..."}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
