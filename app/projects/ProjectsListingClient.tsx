'use client';

import { useMemo, useState } from 'react';
import { Project } from '@/lib/types';
import ProjectCard from '@/components/ProjectCard';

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
        <div className="tm-container pb-12">
            <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center">
                <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter by category">
                    <span className="text-tm-dim">$ grep --category=</span>
                    <button type="button" className="tm-chip" aria-pressed={!category} onClick={() => setCategory(null)}>
                        all ({projects.length})
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            className="tm-chip"
                            aria-pressed={category === cat}
                            onClick={() => setCategory(category === cat ? null : cat)}
                        >
                            {cat.toLowerCase()}
                        </button>
                    ))}
                </div>
                <label className="relative lg:ml-auto lg:w-80">
                    <span className="sr-only">Search projects</span>
                    <span aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-tm-dim">/</span>
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="search projects…"
                        className="tm-input py-2.5 pl-9 text-sm"
                    />
                </label>
            </div>

            {filtered.length === 0 ? (
                <p className="py-20 text-center text-tm-dim" role="status">
                    grep: no projects match{search ? ` “${search}”` : ""} — try another filter
                </p>
            ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {filtered.map((project) => (
                        <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} headingLevel="h2" />
                    ))}
                </div>
            )}

            <p className="mt-7 text-center text-tm-dim" aria-live="polite">
                -- {filtered.length} item{filtered.length === 1 ? '' : 's'} · end of listing --
            </p>
        </div>
    );
}
