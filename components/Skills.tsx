import { TechStack } from '@/lib/types'
import SectionHeading from './site/SectionHeading';

const SkillsSection = ({ techStack }: { techStack: TechStack }) => {
    const groups = techStack.filter((group) => group.items.length > 0);
    if (groups.length === 0) return null;
    return (
        <section id="skills" aria-labelledby="skills-title" className="ui-container ui-section">
            <span id="stack" />
            <SectionHeading id="skills-title" title="Technical Skills" />
            <div className="mt-11 grid grid-cols-2 gap-x-7 gap-y-9 md:grid-cols-3 xl:auto-cols-fr xl:grid-flow-col xl:grid-cols-none">
                {groups.map((group) => (
                    <div key={group.category} className="border-t-2 border-brand-deep pt-4">
                        <h3 className="mb-3 font-display text-xl font-bold leading-tight text-strong">{group.category}</h3>
                        <ul className="space-y-1.5 text-[15px] sm:text-base">
                            {group.items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default SkillsSection
