"use client"
import { useState } from "react";
import { Turnstile } from '@marsidev/react-turnstile';
import { api } from "@/lib/fetchApi";

type Status = "idle" | "sending" | "sent" | "error";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE;

export default function ContactForm() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [token, setToken] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState("");

    const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) {
            setStatus("error");
            setError("all fields are required");
            return;
        }
        if (TURNSTILE_SITE_KEY && !token) {
            setStatus("error");
            setError("please complete the captcha");
            return;
        }
        setStatus("sending");
        setError("");
        try {
            await api.post("/contact", { ...form, 'cf-turnstile-response': token });
            setStatus("sent");
            setForm({ name: "", email: "", message: "" });
            setToken("");
        } catch (err: unknown) {
            setStatus("error");
            setError((err as Error).message || "failed to send, please try again");
        }
    };

    const busy = status === "sending";

    return (
        <div className="tm-card self-start overflow-hidden">
            <div className="flex items-center gap-2 border-b border-tm-line px-4 py-3 text-xs text-tm-dim" aria-hidden>
                <i className="h-2.5 w-2.5 rounded-full bg-[#2a3530]" />
                <i className="h-2.5 w-2.5 rounded-full bg-[#2a3530]" />
                <i className="h-2.5 w-2.5 rounded-full bg-[#2a3530]" />
                <span className="ml-2">new-message.sh</span>
            </div>
            <form onSubmit={submit} noValidate className="space-y-5 p-5 md:p-7">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="contact-name" className="mb-2 block text-[13px] text-tm-dim">--name</label>
                        <input id="contact-name" name="name" autoComplete="name" required value={form.name} onChange={update} disabled={busy} className="tm-input" placeholder="Your name" />
                    </div>
                    <div>
                        <label htmlFor="contact-email" className="mb-2 block text-[13px] text-tm-dim">--email</label>
                        <input id="contact-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update} disabled={busy} className="tm-input" placeholder="you@company.com" />
                    </div>
                </div>
                <div>
                    <label htmlFor="contact-message" className="mb-2 block text-[13px] text-tm-dim">--message</label>
                    <textarea id="contact-message" name="message" required rows={6} value={form.message} onChange={update} disabled={busy} className="tm-input resize-y leading-relaxed" placeholder="Tell me about your project, role or idea…" />
                </div>
                {TURNSTILE_SITE_KEY && (
                    <Turnstile siteKey={TURNSTILE_SITE_KEY} onSuccess={setToken} options={{ theme: 'dark' }} />
                )}
                <button type="submit" disabled={busy} className="tm-btn w-full">
                    {busy ? "$ sending…" : "$ send --message ⏎"}
                </button>
                <pre role="status" aria-live="polite" className="min-h-[1.8em] border-t border-dashed border-tm-line pt-4 font-mono text-[13px] leading-[1.8] whitespace-pre-wrap">
                    {status === "sending" && <><span className="text-tm-dim">→</span> sending ............ <span className="text-tm-amber">…</span></>}
                    {status === "sent" && <><span className="text-tm-dim">→</span> sending ............ <span className="text-tm-green">200 OK</span>{"\n"}<span className="text-tm-green">✔ message delivered.</span> <span className="text-tm-dim">I&apos;ll get back to you soon.</span></>}
                    {status === "error" && <><span className="text-tm-red">✖ error:</span> {error}</>}
                    {status === "idle" && <span className="text-tm-dim"># fill in the fields and press send</span>}
                </pre>
            </form>
        </div>
    );
}
