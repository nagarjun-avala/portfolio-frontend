'use client';

import { useMemo, useState } from 'react';
import { Project } from '@/lib/types';
import ProjectCard from '@/components/ProjectCard';
import Filters from '@/components/site/Filters';

type Props = {
    projects: Project[];
};

export default function ProjectsListingClient({ projects }: Props) {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState<string | null>(null);

    const categories = useMemo(
        () => Array.from(new Set(projects.map((p) => p.category).filter(Boolean))),
        [projects]
    );

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return projects.filter((p) => {
            const matchesSearch =
                !q ||
                p.title.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q) ||
                p.tags.some((t) => t.toLowerCase().includes(q));
            return matchesSearch && (!category || p.category === category);
        });
    }, [projects, search, category]);

    return (
        <div className="ui-container pb-24">
            <Filters of="projects" categories={categories} category={category} onCategory={setCategory} search={search} onSearch={setSearch} />
            <p className="sr-only" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'} shown</p>
            {filtered.length === 0 ? (
                <p className="py-20 text-lg">No projects match. Try another word or category.</p>
            ) : (
                <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
                    {filtered.map((project) => <ProjectCard key={project.id} project={project} />)}
                </div>
            )}
        </div>
    );
}
