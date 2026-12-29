"use client";

// ============================================================================
// RouterPlus /capacity-inspired progressive requirement intake:
//   Step 0: Intent buttons (Full stack / Software + harness / Not sure)
//   Step 1: Short 3-field form (Name, Work email, What should AI do?)
//   Step 2: RECEIVED confirmation + Book a demo + optional sizing details
// ============================================================================

import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Cpu,
  Layers,
  Loader2,
} from "lucide-react";
import { BOOK_DEMO_URL, CONTACT_EMAIL, DEPLOYMENT_PATHS, REPLY_PROMISE, USE_CASE_CHIPS } from "./site";

export type PathChoice = "full-stack" | "software" | "unsure";

type Stage = "select" | "form" | "received" | "details_sent";

const PATH_LABEL: Record<PathChoice, string> = {
  "full-stack": "Full stack (hardware + software + agents)",
  software: "Software + harness (on your hardware)",
  unsure: "Help me choose",
};

function makeRequestId() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export function RequirementForm({
  initialPath,
  initialPlan,
  initialIndustry,
  initialUseCase,
}: {
  initialPath?: PathChoice;
  initialPlan?: string;
  initialIndustry?: string;
  initialUseCase?: string;
}) {
  const [path, setPath] = useState<PathChoice | null>(initialPath ?? null);
  const [stage, setStage] = useState<Stage>(initialPath || initialUseCase ? "form" : "select");
  const [requestId] = useState<string>(() => makeRequestId());

  const defaultUseCases =
    initialUseCase === "custom-ml"
      ? ["Custom AI models (ML) for accuracy"]
      : initialIndustry === "clinic"
        ? ["24×7 WhatsApp / customer replies"]
        : initialIndustry === "law-firm"
          ? ["Document search & cited Q&A"]
          : initialIndustry === "hospital"
            ? ["Document search & cited Q&A", "24×7 WhatsApp / customer replies"]
            : [];

  // Step 1 fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedUseCases, setSelectedUseCases] = useState<string[]>(defaultUseCases);
  const [goalNote, setGoalNote] = useState("");
  const [honeypot, setHoneypot] = useState("");

  // Step 2 optional fields
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [startingOption, setStartingOption] = useState(
    initialPlan === "pilot"
      ? "30-day pilot (₹25K software / ₹50K hardware)"
      : initialPlan === "custom"
        ? "Custom AI / multi-site"
        : "",
  );
  const [timeline, setTimeline] = useState("");
  const [storage, setStorage] = useState("");
  const [existingHardware, setExistingHardware] = useState("");
  const [message, setMessage] = useState("");

  // Submission status
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [usedMailto, setUsedMailto] = useState(false);

  function toggleUseCase(label: string) {
    setSelectedUseCases((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]));
  }

  function pickPath(choice: PathChoice) {
    setPath(choice);
    setError("");
    setStage("form");
  }

  async function submitInitial(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and work email.");
      return;
    }
    if (selectedUseCases.length === 0 && !goalNote.trim()) {
      setError("Please pick at least one use case or describe what you want AI to do.");
      return;
    }

    const payload = {
      stage: "initial",
      requestId,
      path: path ? PATH_LABEL[path] : PATH_LABEL.unsure,
      plan: initialPlan || "",
      industry: initialIndustry || "",
      name: name.trim(),
      email: email.trim(),
      useCases: selectedUseCases.join(", "),
      goalNote: goalNote.trim(),
      website: honeypot,
    };

    setBusy(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setUsedMailto(false);
        setStage("received");
        return;
      }
      if (json.fallback === "mailto") {
        openMailto(payload);
        setUsedMailto(true);
        setStage("received");
        return;
      }
      setError(json.error || "Something went wrong. Please try again.");
    } catch {
      openMailto(payload);
      setUsedMailto(true);
      setStage("received");
    } finally {
      setBusy(false);
    }
  }

  async function submitDetails(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const payload = {
      stage: "details",
      requestId,
      path: path ? PATH_LABEL[path] : PATH_LABEL.unsure,
      plan: initialPlan || "",
      industry: initialIndustry || "",
      name: name.trim(),
      email: email.trim(),
      useCases: selectedUseCases.join(", "),
      goalNote: goalNote.trim(),
      company: company.trim(),
      city: city.trim(),
      phone: phone.trim(),
      teamSize,
      startingOption,
      timeline,
      storage,
      existingHardware: existingHardware.trim(),
      message: message.trim(),
      website: honeypot,
    };

    setBusy(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStage("details_sent");
        return;
      }
      if (json.fallback === "mailto") {
        openMailto(payload);
        setStage("details_sent");
        return;
      }
      setError(json.error || "Could not send extra details. Please try again.");
    } catch {
      openMailto(payload);
      setStage("details_sent");
    } finally {
      setBusy(false);
    }
  }

  /* ── Stage 0: Two intent choice buttons (RouterPlus /capacity style) ── */
  if (stage === "select") {
    return (
      <div className="mk-cap-select">
        {initialPlan === "pilot" && (
          <div className="mk-cap-note mk-mono">
            30-day office pilot · ₹25K (your server) or ₹50K (with our hardware) + GST · 100% credited or refunded
          </div>
        )}
        <div className="mk-cap-choices">
          {DEPLOYMENT_PATHS.map((opt) => {
            const Icon = opt.id === "full-stack" ? Cpu : Layers;
            return (
              <button
                key={opt.id}
                type="button"
                className="mk-cap-choice"
                id={`choose-${opt.id}`}
                onClick={() => pickPath(opt.id)}
              >
                <div className="mk-cap-choice-head">
                  <span className="mk-icon">
                    <Icon size={20} />
                  </span>
                  <ArrowRight size={18} className="mk-arrow" aria-hidden="true" />
                </div>
                <strong className="mk-h3">{opt.title}</strong>
                <span>{opt.desc}</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="mk-cap-unsure"
          id="choose-unsure"
          onClick={() => pickPath("unsure")}
        >
          Not sure which fits? Tell us your goal and we&apos;ll help you choose <ArrowRight size={14} />
        </button>
      </div>
    );
  }

  /* ── Stage 1: Clean 3-field requirement form ────────────────────────── */
  if (stage === "form") {
    return (
      <div className="mk-card mk-cap-panel">
        <div className="mk-cap-topbar">
          <button
            type="button"
            className="mk-cap-back"
            onClick={() => {
              setError("");
              setStage("select");
            }}
          >
            <ArrowLeft size={15} /> Back
          </button>
          <span className="mk-tag mk-mono">{path ? PATH_LABEL[path] : PATH_LABEL.unsure}</span>
        </div>

        <form className="mk-form" onSubmit={submitInitial} noValidate>
          <div className="mk-form-row">
            <div className="mk-field">
              <label htmlFor="req-name">Name *</label>
              <input
                id="req-name"
                name="name"
                required
                autoComplete="name"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mk-field">
              <label htmlFor="req-email">Work email *</label>
              <input
                id="req-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="mk-field">
            <label>What should AI do for your team? *</label>
            <div className="mk-chips" role="group" aria-label="AI use cases">
              {USE_CASE_CHIPS.map((chip) => {
                const active = selectedUseCases.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    aria-pressed={active}
                    className={`mk-chip${active ? " mk-chip-active" : ""}`}
                    onClick={() => toggleUseCase(chip)}
                  >
                    {active && <Check size={13} aria-hidden="true" />}
                    {chip}
                  </button>
                );
              })}
            </div>
            <input
              id="req-goal"
              name="goalNote"
              placeholder="Optional: add a quick note (e.g. search 20,000 scanned PDFs, or answer WhatsApp enquiries)"
              value={goalNote}
              onChange={(e) => setGoalNote(e.target.value)}
              style={{ marginTop: 6 }}
            />
          </div>

          {/* Honeypot */}
          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
            <label htmlFor="req-website">Website</label>
            <input
              id="req-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {error && (
            <div className="mk-alert mk-alert-err" role="alert">
              <AlertCircle size={18} />
              <div>{error}</div>
            </div>
          )}

          <div className="mk-form-foot">
            <span>
              By sending this you agree to our{" "}
              <Link href="/privacy" className="mk-inline-link">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms" className="mk-inline-link">
                Terms of Use
              </Link>
              .
            </span>
            <button type="submit" className="mk-btn mk-btn-primary mk-btn-lg" disabled={busy} id="req-submit">
              {busy ? (
                <>
                  <Loader2 size={17} className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Send requirement <ArrowRight size={17} className="mk-arrow" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    );
  }

  /* ── Stage 2: RECEIVED + Optional details for a closer estimate ─────── */
  return (
    <div className="mk-card mk-cap-panel">
      <div className="mk-cap-received" role="status">
        <span className="mk-received-badge mk-mono">
          <CheckCircle2 size={14} /> RECEIVED · REF #{requestId}
        </span>
        <h2 className="mk-h3" style={{ fontSize: "1.45rem", marginTop: 12 }}>
          Request received.
        </h2>
        <p className="mk-muted" style={{ marginTop: 6 }}>
          {usedMailto ? (
            <>
              Your email app should open with your requirement pre-filled. Just press send. If it didn&apos;t open,
              write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="mk-inline-link">
                {CONTACT_EMAIL}
              </a>
              .
            </>
          ) : (
            <>We have your requirement and will reply within one business day.</>
          )}
        </p>
        <div className="mk-actions" style={{ marginTop: 18 }}>
          <a
            href={BOOK_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mk-btn mk-btn-primary mk-btn-md"
            id="received-book-demo"
          >
            <Calendar size={15} /> Want to talk sooner? Book a demo <ArrowRight size={15} className="mk-arrow" />
          </a>
        </div>
      </div>

      <hr className="mk-cap-divider" />

      {stage === "details_sent" ? (
        <div className="mk-alert mk-alert-ok" role="status">
          <CheckCircle2 size={20} />
          <div>
            <strong>Details added.</strong>
            <br />
            Thanks. We&apos;ll use these details to prepare a closer first estimate. {REPLY_PROMISE}
          </div>
        </div>
      ) : (
        <form className="mk-form" onSubmit={submitDetails} noValidate>
          <div>
            <h3 className="mk-h3">Add more details for a closer first estimate</h3>
            <p className="mk-dim" style={{ fontSize: "0.9rem", marginTop: 4 }}>
              Everything below is optional. The more we know, the closer our first recommendation.
            </p>
          </div>

          <div className="mk-form-row">
            <div className="mk-field">
              <label htmlFor="det-company">Company</label>
              <input
                id="det-company"
                name="company"
                autoComplete="organization"
                placeholder="Company or organisation name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <div className="mk-field">
              <label htmlFor="det-city">City</label>
              <input
                id="det-city"
                name="city"
                placeholder="e.g. Bengaluru, Mumbai"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </div>

          <div className="mk-form-row">
            <div className="mk-field">
              <label htmlFor="det-phone">Phone / WhatsApp</label>
              <input
                id="det-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="mk-field">
              <label htmlFor="det-team">Team size</label>
              <select id="det-team" name="teamSize" value={teamSize} onChange={(e) => setTeamSize(e.target.value)}>
                <option value="">Select</option>
                <option>1–10</option>
                <option>11–50</option>
                <option>51–200</option>
                <option>200+</option>
              </select>
            </div>
          </div>

          <div className="mk-form-row">
            <div className="mk-field">
              <label htmlFor="det-option">Preferred starting option</label>
              <select
                id="det-option"
                name="startingOption"
                value={startingOption}
                onChange={(e) => setStartingOption(e.target.value)}
              >
                <option value="">Select</option>
                <option>30-day pilot (₹25K software / ₹50K hardware)</option>
                <option>Software + Harness (from ₹19,500/mo or ₹1.95L/yr)</option>
                <option>Full Stack Monthly / EMI (from ₹39,000/mo)</option>
                <option>Full Stack Own Outright (from ₹4.95L + ₹15K/mo AMC)</option>
                <option>Custom AI / multi-site</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div className="mk-field">
              <label htmlFor="det-timeline">How soon do you need it</label>
              <select id="det-timeline" name="timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)}>
                <option value="">Select</option>
                <option>ASAP</option>
                <option>Within 2 weeks</option>
                <option>Within 1 month</option>
                <option>1 to 3 months</option>
                <option>Later</option>
              </select>
            </div>
          </div>

          <div className="mk-form-row">
            <div className="mk-field">
              <label htmlFor="det-storage">Approximate data volume</label>
              <select id="det-storage" name="storage" value={storage} onChange={(e) => setStorage(e.target.value)}>
                <option value="">Select</option>
                <option>Under 5 TB</option>
                <option>5–20 TB</option>
                <option>20–100 TB</option>
                <option>100 TB+</option>
                <option>Not sure</option>
              </select>
            </div>
            {path !== "full-stack" && (
              <div className="mk-field">
                <label htmlFor="det-hw">Existing hardware (if any)</label>
                <input
                  id="det-hw"
                  name="existingHardware"
                  placeholder="e.g. Mac Studio, RTX workstation, Linux server"
                  value={existingHardware}
                  onChange={(e) => setExistingHardware(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="mk-field">
            <label htmlFor="det-msg">Anything else</label>
            <textarea
              id="det-msg"
              name="message"
              placeholder="Compliance requirements (DPDP, air-gapped network), existing tools (WhatsApp, ERP, shared drives), or specific questions."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {error && (
            <div className="mk-alert mk-alert-err" role="alert">
              <AlertCircle size={18} />
              <div>{error}</div>
            </div>
          )}

          <div className="mk-form-foot">
            <span>All fields optional · Ref #{requestId}</span>
            <button type="submit" className="mk-btn mk-btn-secondary mk-btn-md" disabled={busy} id="det-submit">
              {busy ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Send details <ArrowRight size={16} className="mk-arrow" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function openMailto(data: Record<string, string>) {
  const lines = [
    data.requestId && `Ref: #${data.requestId}`,
    data.path && `Deployment: ${data.path}`,
    data.plan && `Plan interest: ${data.plan}`,
    `Name: ${data.name ?? ""}`,
    `Work email: ${data.email ?? ""}`,
    data.useCases && `Use cases: ${data.useCases}`,
    data.goalNote && `Notes: ${data.goalNote}`,
    data.company && `Company: ${data.company}`,
    data.city && `City: ${data.city}`,
    data.phone && `Phone: ${data.phone}`,
    data.teamSize && `Team size: ${data.teamSize}`,
    data.startingOption && `Starting option: ${data.startingOption}`,
    data.timeline && `Timeline: ${data.timeline}`,
    data.storage && `Data volume: ${data.storage}`,
    data.existingHardware && `Existing hardware: ${data.existingHardware}`,
    data.message && `\n${data.message}`,
  ].filter(Boolean);
  const subject = `DysoSphere requirement: ${data.company || data.name || "website"}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

