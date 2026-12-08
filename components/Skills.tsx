import { TechStack } from '@/lib/types'
import SectionHeading from './site/SectionHeading';

type Props = {
    techStack: TechStack
}

const SkillsSection = ({ techStack }: Props) => {
    if (!techStack || techStack.length === 0) return null;

    return (
        <section id="stack" aria-labelledby="stack-title" className="tm-container py-12">
            <SectionHeading id="stack-title" title="Stack" comment="pipeline.yml" />
            <ol className="grid grid-cols-1 overflow-hidden rounded-lg border border-tm-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                {techStack.map((stack, i) => (
                    <li key={stack.category} className="-mb-px -mr-px border-b border-r border-tm-line bg-tm-panel p-5">
                        <p className="text-xs text-tm-dim">
                            {String(i + 1).padStart(2, "0")} {stack.category.toLowerCase()}
                        </p>
                        <p className="mt-2 font-bold text-tm-white">{stack.items.slice(0, 2).join(" · ")}</p>
                        {stack.items.length > 2 && (
                            <p className="mt-1 text-xs leading-relaxed text-tm-dim">{stack.items.slice(2).join(" · ")}</p>
                        )}
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default SkillsSection
