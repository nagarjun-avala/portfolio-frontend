"use client"
import { useState } from "react";
import { Turnstile } from '@marsidev/react-turnstile';
import { Send } from "lucide-react";
import { api } from "@/lib/fetchApi";

type Status = "idle" | "sending" | "sent" | "error";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE;
const EMPTY = { name: "", email: "", subject: "", message: "" };
const labelClass = "mb-2 block text-[15px]";

export default function ContactForm() {
    const [form, setForm] = useState(EMPTY);
    const [token, setToken] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState("");

    const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };
    const fail = (message: string) => {
        setStatus("error");
        setError(message);
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return fail("Please fill in your name, email and message.");
        if (TURNSTILE_SITE_KEY && !token) return fail("Please complete the captcha.");
        setStatus("sending");
        setError("");
        try {
            await api.post("/contact", { ...form, 'cf-turnstile-response': token });
            setStatus("sent");
            setForm(EMPTY);
            setToken("");
        } catch (err: unknown) {
            fail((err as Error).message || "Your message couldn't be sent. Please try again.");
        }
    };

    const busy = status === "sending";
    const common = { onChange: update, disabled: busy, className: "ui-input" };

    return (
        <form onSubmit={submit} noValidate aria-label="Contact" className="grid content-start gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="contact-name" className={labelClass}>Name</label>
                    <input id="contact-name" name="name" autoComplete="name" required maxLength={100} value={form.name} {...common} />
                </div>
                <div>
                    <label htmlFor="contact-email" className={labelClass}>Email</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={form.email} {...common} />
                </div>
            </div>
            <div>
                <label htmlFor="contact-subject" className={labelClass}>Subject <span className="text-dim">(optional)</span></label>
                <input id="contact-subject" name="subject" maxLength={150} value={form.subject} {...common} />
            </div>
            <div>
                <label htmlFor="contact-message" className={labelClass}>Message</label>
                <textarea id="contact-message" name="message" required rows={6} maxLength={5000} value={form.message} {...common} className="ui-input resize-y leading-relaxed" />
            </div>
            {TURNSTILE_SITE_KEY && <Turnstile siteKey={TURNSTILE_SITE_KEY} onSuccess={setToken} options={{ theme: 'dark' }} />}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button type="submit" disabled={busy} className="ui-btn">{busy ? "Sending…" : "Send message"} <Send size={17} aria-hidden /></button>
                <p role="status" aria-live="polite">
                    {status === "sent" && <span className="text-success">Message sent. I&apos;ll get back to you soon.</span>}
                    {status === "error" && <span className="text-danger">{error}</span>}
                </p>
            </div>
        </form>
    );
}
