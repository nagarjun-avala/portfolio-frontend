import { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';
import Breadcrumb from '@/components/site/Breadcrumb';
import ContactForm from '@/components/ContactForm';
import { getPortfolio } from '@/lib/portfolio';
import { Social } from '@/lib/types';

export const metadata: Metadata = {
    title: 'Contact',
    description: "Get in touch — open to full-stack roles, freelance projects, and collaborations.",
};

type ContactData = {
    email?: string;
    phone?: string;
    name?: string;
    location?: string;
    socials: Social[];
};

async function getContactData(): Promise<ContactData> {
    // Only what's set in the admin is shown. If the API is unreachable the
    // contact form still works; the details list is just empty.
    const d = await getPortfolio().catch(() => null);
    return {
        email: d?.email || undefined,
        phone: d?.phone || undefined,
        name: d?.name || undefined,
        location: d?.about?.location || undefined,
        socials: d?.socials ?? [],
    };
}

/** "https://github.com/nagarjun-avala" → "@nagarjun-avala"; LinkedIn keeps its /in/ path. */
function handleFor(social: Social) {
    try {
        const path = new URL(social.url).pathname.replace(/\/$/, "");
        if (social.platform.toLowerCase() === "linkedin") return path;
        return `@${path.split("/").filter(Boolean).pop() ?? ""}`;
    } catch {
        return social.url;
    }
}

export default async function ContactPage() {
    const { email, phone, name, location, socials } = await getContactData();

    return (
        <PageShell name={name} socials={socials}>
            <Breadcrumb segments={[{ label: "contact" }]} />
            <div className="tm-container grid gap-12 pb-12 pt-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
                <div>
                    <p className="tm-prompt mb-4">~ ./contact.sh</p>
                    <h1 className="tm-h1">
                        Let&apos;s build<br /><span className="text-tm-green">something.</span><span className="tm-cursor" aria-hidden />
                    </h1>
                    <p className="mt-6 max-w-xl leading-relaxed md:text-[17px]">
                        Have a project, a role, or just want to talk systems? Send a message — I usually reply within 24 hours.
                    </p>
                    <dl className="mt-10 border-t border-tm-line">
                        {email && (
                            <div className="grid grid-cols-[90px_1fr_auto] gap-3 border-b border-dashed border-tm-line py-4 md:grid-cols-[110px_1fr_auto]">
                                <dt className="text-tm-dim">email</dt>
                                <dd className="break-all font-bold text-tm-white">{email}</dd>
                                <dd><a href={`mailto:${email}`} className="text-tm-green hover:underline">mail ↗</a></dd>
                            </div>
                        )}
                        {phone && (
                            <div className="grid grid-cols-[90px_1fr_auto] gap-3 border-b border-dashed border-tm-line py-4 md:grid-cols-[110px_1fr_auto]">
                                <dt className="text-tm-dim">phone</dt>
                                <dd className="font-bold text-tm-white">{phone}</dd>
                                <dd><a href={`tel:${phone.replace(/\s/g, "")}`} className="text-tm-green hover:underline">call ↗</a></dd>
                            </div>
                        )}
                        {socials.map((social) => (
                            <div key={social.platform} className="grid grid-cols-[90px_1fr_auto] gap-3 border-b border-dashed border-tm-line py-4 md:grid-cols-[110px_1fr_auto]">
                                <dt className="text-tm-dim">{social.platform.toLowerCase()}</dt>
                                <dd className="break-all font-bold text-tm-white">{handleFor(social)}</dd>
                                <dd><a href={social.url} target="_blank" rel="noopener noreferrer" className="text-tm-green hover:underline">open ↗</a></dd>
                            </div>
                        ))}
                        {location && (
                            <div className="grid grid-cols-[90px_1fr_auto] gap-3 border-b border-dashed border-tm-line py-4 md:grid-cols-[110px_1fr_auto]">
                                <dt className="text-tm-dim">location</dt>
                                <dd className="font-bold text-tm-white">{location}</dd>
                                <dd className="text-tm-green">● available</dd>
                            </div>
                        )}
                    </dl>
                </div>
                <ContactForm />
            </div>
        </PageShell>
    );
}
