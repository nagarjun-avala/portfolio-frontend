"use client";
import { Search } from "lucide-react";

type Props = {
    /** What is listed, e.g. "projects" */
    of: string;
    categories: string[];
    category: string | null;
    onCategory: (category: string | null) => void;
    search: string;
    onSearch: (search: string) => void;
};

/** Category buttons and a search box above a listing. */
export default function Filters({ of, categories, category, onCategory, search, onSearch }: Props) {
    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter by category">
                {[null, ...categories].map((c) => (
                    <button key={c ?? ""} type="button" className="ui-chip" aria-pressed={category === c} onClick={() => onCategory(c)}>{c ?? "All"}</button>
                ))}
            </div>
            <label className="relative lg:w-80 lg:shrink-0">
                <span className="sr-only">Search {of}</span>
                <Search size={18} aria-hidden className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dim" />
                <input type="search" value={search} onChange={(e) => onSearch(e.target.value)} placeholder={`Search ${of}`} className="ui-input pl-11!" />
            </label>
        </div>
    );
}
