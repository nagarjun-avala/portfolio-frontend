/** The AV mark. Also in app/icon.svg. */
export default function LogoMark({ className }: { className?: string }) {
    return (
        <svg width="40" height="30" viewBox="0 0 40 30" aria-hidden className={className}>
            <path d="M2 28 11 2h6l9 26h-6L14 10 8 28z" fill="#A78BFA" />
            <path d="M20 2h6l6 17 3-9h4l-5 18h-5z" fill="#7C5CE0" />
        </svg>
    );
}
