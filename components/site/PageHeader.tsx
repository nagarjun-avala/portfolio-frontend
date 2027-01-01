/** Title and intro at the top of a page. */
export default function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
    return (
        <header className="ui-container pb-12 pt-10">
            <h1 className="ui-h1">{title}</h1>
            {children && <p className="mt-6 max-w-2xl whitespace-pre-line text-lg leading-relaxed">{children}</p>}
        </header>
    );
}
