import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MapPin, Mail, Send } from "lucide-react";

const labelClass = "block mb-2 text-sm font-semibold text-[var(--color-charcoal)]";
const fieldClass = "bg-white h-11 w-full";

export function Contact({ initialTopic = "General business inquiry" }: { initialTopic?: string }) {
  return (
    <section aria-label="Contact form and office information" className="bg-[var(--color-surface)] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
        <div className="bg-white border border-border rounded-2xl p-6 sm:p-9 shadow-sm">
          <h2 className="text-2xl lg:text-3xl xl:text-4xl lg:leading-tight font-bold text-[var(--color-charcoal)] mb-2">Send us a message</h2>
          <p className="mb-7 text-[var(--color-body-text)]">Tell us about your business and how we can help.</p>
          <form action="https://formsubmit.co/Barryvs@bitcorpinc.com" method="POST" className="space-y-5">
            <input type="hidden" name="_subject" value="New BitCorp website inquiry" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_url" value="https://www.bitcorpinc.com/contact" />
            <input type="hidden" name="_next" value="https://www.bitcorpinc.com/contact/thank-you" />
            <div hidden aria-hidden="true">
              <label htmlFor="contact-honey">Leave this blank</label>
              <input id="contact-honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className={labelClass}>Full name <span aria-hidden="true">*</span></label>
                <Input id="contact-name" name="name" required maxLength={120} autoComplete="name" placeholder="Your name" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="contact-company" className={labelClass}>Company</label>
                <Input id="contact-company" name="company" maxLength={160} autoComplete="organization" placeholder="Company name" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClass}>Email address <span aria-hidden="true">*</span></label>
                <Input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="contact-phone" className={labelClass}>Phone number</label>
                <Input id="contact-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="Your phone number" className={fieldClass} />
              </div>
            </div>
            <div>
              <label htmlFor="contact-topic" className={labelClass}>I&apos;m interested in</label>
              <select id="contact-topic" name="inquiry_topic" defaultValue={initialTopic} className="w-full h-11 rounded-md border border-input bg-white px-3 text-sm text-[var(--color-charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
                <option>General business inquiry</option>
                <option>Business acceleration services</option>
                <option>PointsKash</option>
                <option>Champion Health</option>
                <option>SignaConnect</option>
                <option>Strategic partnership</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact-message" className={labelClass}>Message <span aria-hidden="true">*</span></label>
              <Textarea id="contact-message" name="message" required minLength={3} maxLength={4000} rows={6} placeholder="How can BitCorp help accelerate your business?" className="bg-white min-h-36 resize-y" />
            </div>
            <p className="text-xs leading-relaxed text-[var(--color-body-text)]">
              * Required fields. Form submissions are processed by{" "}
              <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--color-gold-ink)]">FormSubmit</a>{" "}
              to deliver your inquiry to BitCorp. Please do not include confidential or sensitive information.
            </p>
            <Button type="submit" size="lg" className="w-full sm:w-auto bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-charcoal)] font-semibold py-6 px-7">
              <Send className="size-4" aria-hidden="true" />
              Send Message
            </Button>
          </form>
        </div>
        <aside className="rounded-2xl border border-border p-6 sm:p-8 bg-white">
          <h2 className="text-xl lg:text-3xl lg:leading-tight font-bold text-[var(--color-charcoal)] mb-7">Get in touch</h2>
          <div className="space-y-7">
            <div className="flex items-start gap-4">
              <div className="size-11 rounded-lg bg-[var(--color-gold-ink)]/10 flex items-center justify-center shrink-0"><Mail className="size-5 text-[var(--color-gold-ink)]" aria-hidden="true" /></div>
              <div className="min-w-0">
                <h3 className="lg:text-lg font-semibold text-[var(--color-charcoal)]">Email</h3>
                <a className="text-[var(--color-gold-ink)] break-words hover:underline" href="mailto:Barryvs@bitcorpinc.com">Barryvs@bitcorpinc.com</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="size-11 rounded-lg bg-[var(--color-gold-ink)]/10 flex items-center justify-center shrink-0"><Phone className="size-5 text-[var(--color-gold-ink)]" aria-hidden="true" /></div>
              <div><h3 className="lg:text-lg font-semibold text-[var(--color-charcoal)]">Phone</h3><a href="tel:7179255611" className="text-[var(--color-body-text)] hover:text-[var(--color-gold-ink)]">717-925-5611</a></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="size-11 rounded-lg bg-[var(--color-gold-ink)]/10 flex items-center justify-center shrink-0"><MapPin className="size-5 text-[var(--color-gold-ink)]" aria-hidden="true" /></div>
              <div><h3 className="lg:text-lg font-semibold text-[var(--color-charcoal)]">Office</h3><address className="not-italic text-[var(--color-body-text)]">6 S. Broad Street<br />Lititz, PA 17543</address></div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
