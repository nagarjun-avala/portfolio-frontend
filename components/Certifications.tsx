import { Certification } from '@/lib/types'
import SectionHeading from './site/SectionHeading';

type Props = {
    certifications: Certification[]
}

const monthOf = (date?: string | Date) => {
    if (!date) return "";
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

const CertificationsSection = ({ certifications }: Props) => {
    if (!certifications || certifications.length === 0) return null;
    return (
        <section id="certifications" aria-labelledby="certs-title">
            <SectionHeading id="certs-title" title="Certs" comment="gpg --verify" />
            <ul className="space-y-4">
                {certifications.map((cert) => {
                    const url = cert.credentialURL || cert.verificationLink;
                    return (
                        <li key={cert.id} className="tm-card p-5">
                            <div className="flex justify-between gap-4 text-xs text-tm-dim">
                                <span>{cert.organization}{cert.issueDate ? ` · ${monthOf(cert.issueDate)}` : ""}</span>
                                {url && <span className="text-tm-green">✔ verified</span>}
                            </div>
                            <h3 className="mt-2.5 font-display text-xl font-bold text-tm-white">{cert.name}</h3>
                            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                                {cert.credentialID && <span className="text-tm-dim">id: {cert.credentialID}</span>}
                                {url && (
                                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-tm-green hover:underline">
                                        view credential ↗
                                    </a>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

export default CertificationsSection
