import { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';
import Breadcrumb from '@/components/site/Breadcrumb';

export const metadata: Metadata = {
    title: 'Uses | Nagarjun Avala',
    description: "The hardware, software, and tools that power Nagarjun Avala's development workflow.",
};

const neofetch: [string, string][] = [
    ['OS', 'Ubuntu · WSL'],
    ['Host', 'ASUS VivoBook 15'],
    ['Shell', 'zsh + oh-my-zsh'],
    ['Editor', 'VS Code (vim keys)'],
    ['Cloud', 'AWS · Vercel · Render'],
];

const sections = [
    {
        title: 'Hardware',
        path: '/dev',
        items: [
            { name: 'Laptop', desc: 'ASUS VivoBook 15 — workhorse for everything' },
            { name: 'Monitor', desc: '24" FHD IPS — secondary display for extra screen real estate' },
            { name: 'Keyboard', desc: 'Mechanical keyboard for tactile feedback during long coding sessions' },
            { name: 'Mouse', desc: 'Wireless ergonomic mouse' },
        ],
    },
    {
        title: 'Editor & Terminal',
        path: '~/.config',
        items: [
            { name: 'VS Code', desc: 'Primary editor — clean, fast, and extensible' },
            { name: 'Zsh + Oh My Zsh', desc: 'Terminal setup with aliases and plugins for speed' },
            { name: 'GitHub Copilot', desc: 'AI pair programmer to accelerate boilerplate workflows' },
            { name: 'Vim keybindings', desc: 'Muscle memory for cursor movement inside VS Code' },
        ],
    },
    {
        title: 'Cloud & DevOps',
        path: '/opt/cloud',
        items: [
            { name: 'AWS (EC2, S3, Lambda)', desc: 'Primary cloud provider — used for production workloads' },
            { name: 'Docker + Docker Compose', desc: 'Containerization for consistent dev/prod environments' },
            { name: 'GitHub Actions', desc: 'CI/CD pipelines — lint, test, build, deploy' },
            { name: 'Vercel', desc: 'Frontend deployments with zero-config Next.js support' },
        ],
    },
    {
        title: 'Backend & Databases',
        path: '/srv',
        items: [
            { name: 'Node.js + Express', desc: 'RESTful API server with TypeScript' },
            { name: 'PostgreSQL', desc: 'Primary relational database for production apps' },
            { name: 'Redis', desc: 'Caching layer for high-frequency reads' },
            { name: 'Prisma', desc: 'Type-safe ORM with migrations and schema management' },
        ],
    },
    {
        title: 'Productivity',
        path: '/usr/bin',
        items: [
            { name: 'Linear', desc: 'Project and issue tracking' },
            { name: 'Notion', desc: 'Documentation and knowledge base' },
            { name: 'Figma', desc: 'UI/UX design and prototyping' },
            { name: 'Postman', desc: 'API testing and documentation' },
        ],
    },
    {
        title: 'This Site',
        path: './portfolio',
        items: [
            { name: 'Next.js 16 (App Router)', desc: 'SSR + ISR for performance and SEO' },
            { name: 'Tailwind CSS + shadcn/ui', desc: 'Utility-first styling with accessible components' },
            { name: 'Motion', desc: 'Animations and micro-interactions' },
            { name: 'Cloudinary', desc: 'Media storage and optimized image delivery' },
        ],
    },
];

export default function UsesPage() {
    return (
        <PageShell>
            <Breadcrumb segments={[{ label: "uses" }]} />
            <header className="tm-container pb-9 pt-10">
                <p className="tm-prompt mb-4">~ neofetch</p>
                <div className="tm-card flex w-fit flex-col gap-6 px-7 py-6 sm:flex-row sm:items-center sm:gap-10 md:px-9">
                    <pre aria-hidden className="text-lg leading-[1.15] text-tm-green md:text-[22px]">{"   ▄▄▄▄▄▄▄\n  █ ▄▄ ▄▄ █\n  █ ██ ██ █\n  █ ▀▀ ▀▀ █\n   ▀▀▀▀▀▀▀"}</pre>
                    <div className="leading-[1.9]">
                        <p><span className="text-tm-green">nagarjun</span>@<span className="text-tm-green">avala</span></p>
                        <p aria-hidden className="text-tm-dim">-----------------</p>
                        <dl>
                            {neofetch.map(([key, value]) => (
                                <div key={key}><dt className="inline text-tm-green">{key}</dt>: <dd className="inline">{value}</dd></div>
                            ))}
                        </dl>
                    </div>
                </div>
                <h1 className="tm-h1 mt-9">Uses<span className="tm-cursor" aria-hidden /></h1>
                <p className="mt-6 max-w-2xl leading-relaxed md:text-[17px]">
                    Hardware, software, and tools I reach for every day. Updated as my workflow evolves.
                </p>
            </header>

            <div className="tm-container grid gap-5 pb-12 md:grid-cols-2 lg:grid-cols-3">
                {sections.map((section, i) => (
                    <section key={section.title} className="tm-card p-6 md:p-7" aria-labelledby={`uses-${i}`}>
                        <div className="flex justify-between text-xs text-tm-dim">
                            <span className="text-tm-green">{section.path}</span>
                            <span>{section.items.length} items</span>
                        </div>
                        <h2 id={`uses-${i}`} className="mb-2.5 mt-3 font-display text-2xl font-bold text-tm-white">{section.title}</h2>
                        <ul>
                            {section.items.map((item) => (
                                <li key={item.name} className="border-t border-dashed border-tm-line py-3">
                                    <p className="font-bold text-tm-white">{item.name}</p>
                                    <p className="mt-0.5 text-[13px] text-tm-dim">{item.desc}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </PageShell>
    );
}
