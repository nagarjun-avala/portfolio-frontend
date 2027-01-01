import { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';
import Breadcrumb from '@/components/site/Breadcrumb';
import ContactSection from '@/components/ContactSection';
import { getPortfolio } from '@/lib/portfolio';

export const metadata: Metadata = {
    title: 'Contact',
    description: "Get in touch — open to full-stack roles, freelance projects, and collaborations.",
};

export default async function ContactPage() {
    // Only what's set in the admin is shown. If the API is unreachable the
    // contact form still works; the details list is just empty.
    const data = await getPortfolio().catch(() => null);

    return (
        <PageShell>
            <div className="bg-section pb-4">
                <Breadcrumb segments={[{ label: "Contact" }]} />
            </div>
            <div className="-mt-px [&>section]:border-t-0 [&>section>div]:lg:pt-14">
                <ContactSection
                    heading="h1"
                    email={data?.email || undefined}
                    phone={data?.phone || undefined}
                    location={data?.about?.location || undefined}
                    socials={data?.socials ?? []}
                />
            </div>
        </PageShell>
    );
}
