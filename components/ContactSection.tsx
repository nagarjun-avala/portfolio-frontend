import { Social } from '@/lib/types';
import ContactForm from './ContactForm';

type Props = {
    email?: string
    phone?: string
    location?: string
    socials: Social[]
    /** h1 on the contact page, h2 on the home page */
    heading?: 'h1' | 'h2'
}

/** "https://github.com/jane" → "jane" */
function handleFor(social: Social) {
    try {
        return new URL(social.url).pathname.split("/").filter(Boolean).pop() ?? social.url;
    } catch {
        return social.url;
    }
}

/** What's set in the admin, next to the form. */
export default function ContactSection({ email, phone, location, socials, heading: Heading = 'h2' }: Props) {
    const rows: { label: string; value: string; href?: string; external?: boolean }[] = [
        ...(email ? [{ label: "Email", value: email, href: `mailto:${email}` }] : []),
        ...(phone ? [{ label: "Phone", value: phone, href: `tel:${phone.replace(/\s/g, "")}` }] : []),
        ...socials.map((s) => ({ label: s.platform, value: handleFor(s), href: s.url, external: true })),
        ...(location ? [{ label: "Location", value: location }] : []),
    ];
    return (
        <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-section">
            <div className="ui-container grid gap-12 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-18 lg:py-28">
                <div>
                    <Heading id="contact-title" className="ui-h1">Let&apos;s build something amazing <span className="text-brand">together.</span></Heading>
                    <p className="mt-6 max-w-[440px] text-lg leading-relaxed">Open to opportunities, interesting projects, and meaningful collaborations.</p>
                    {rows.length > 0 && (
                        <dl className="mt-8">
                            {rows.map((row) => (
                                <div key={row.label} className="grid min-h-13 grid-cols-[76px_minmax(0,1fr)] items-center border-t border-line">
                                    <dt className="text-dim">{row.label}</dt>
                                    <dd className="break-words text-strong">
                                        {row.href ? (
                                            <a href={row.href} {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-13 max-w-full items-center underline-offset-4 [overflow-wrap:anywhere] hover:underline">{row.value}</a>
                                        ) : row.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    )}
                </div>
                <ContactForm />
            </div>
        </section>
    );
}
