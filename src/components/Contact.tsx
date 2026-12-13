"use client";
import { Briefcase, Check, Code2, Copy, Mail, Send } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { mailto } from "@/lib/mailto";
import Butterfly from "./Butterfly";
import Reveal from "./Reveal";

const field = "mt-1 w-full rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-blush/50";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const [name, subject, message] = ["name", "subject", "message"].map((k) => String(data.get(k) ?? "").trim());
    window.location.href = mailto(profile.email, subject, `${message}\n\n${name}`);
    setOpened(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* the address is visible on screen, so it can still be selected */ }
  };

  return (
    <section id="contact" className="dark-zone section relative overflow-hidden bg-deep text-white">
      <div aria-hidden="true" className="absolute top-0 left-1/3 size-[36rem] rounded-full bg-royal/40 blur-[130px]" />
      <div className="wrap relative grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-[clamp(2.3rem,5vw,3.8rem)] font-medium">Have an idea? Let&apos;s build something extraordinary.</h2>
          <p className="mt-5 max-w-md text-lg text-blush/80">For a hackathon or ideathon team, an internship or a collaboration, I&apos;d be glad to hear from you.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-pink" href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" />Email</a>
            <a className="btn btn-line" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Briefcase size={18} aria-hidden="true" />LinkedIn</a>
            <a className="btn btn-line" href={profile.github} target="_blank" rel="noopener noreferrer"><Code2 size={18} aria-hidden="true" />GitHub</a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-blush">
            <span className="break-all select-all">{profile.email}</span>
            <button type="button" onClick={copy} className="btn !min-h-11 !px-3 text-sm">
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="glass rounded-[2rem] p-6 sm:p-8">
            <label className="block text-sm font-semibold">Your name<input name="name" required autoComplete="name" className={field} /></label>
            <label className="mt-4 block text-sm font-semibold">Subject<input name="subject" required className={field} /></label>
            <label className="mt-4 block text-sm font-semibold">Message<textarea name="message" required rows={5} className={field} /></label>
            <button type="submit" className="btn btn-pink mt-5 w-full"><Send size={18} aria-hidden="true" />Open in your email app</button>
            <p className="mt-3 text-sm text-blush/70" role="status">
              {opened
                ? "Your email app should now show the message. Press send there to deliver it. If nothing opened, copy the address and write to me directly."
                : "Nothing is sent from this page. The button opens your email app with the message filled in, ready for you to send."}
            </p>
          </form>
        </Reveal>
      </div>
      <div className="wrap relative mt-24 text-center">
        <Flight />
        <p className="mx-auto max-w-2xl font-display text-[clamp(1.6rem,3.5vw,2.4rem)] leading-snug text-blush">{profile.closing}</p>
      </div>
    </section>
  );
}

// A small flock that takes off once, as the closing line comes into view.
function Flight() {
  return (
    <div aria-hidden="true" className="relative mx-auto mb-6 h-44 max-w-xl">
      {[
        { x: "50%", y: 45, w: 112, d: 0 },
        { x: "20%", y: 90, w: 62, d: 0.2 },
        { x: "77%", y: 15, w: 52, d: 0.35 },
        { x: "34%", y: 5, w: 36, d: 0.5 },
        { x: "68%", y: 105, w: 42, d: 0.65 },
      ].map((b) => (
        <Takeoff key={b.x} {...b} />
      ))}
    </div>
  );
}

function Takeoff({ x, y, w, d }: { x: string; y: number; w: number; d: number }) {
  return (
    <div className="absolute -translate-x-1/2" style={{ left: x, top: y, width: w }}>
      <Reveal delay={d}>
        <Butterfly className="drift w-full" style={{ animationDelay: `${-d * 8}s` }} />
      </Reveal>
    </div>
  );
}
