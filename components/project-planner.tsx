"use client";

import { ArrowRight, Check, Copy, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { buildBrief, mergeBrief, projectTypes, stages, timings, type Answers } from "../lib/brief";
import { whatsappLink } from "../lib/site";

// The same key the contact form reads its draft from.
const DRAFT = "gloron-contact-draft";

function Question({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="question">
      <legend>{title}</legend>
      <div className="choices">{children}</div>
    </fieldset>
  );
}

function Choice({
  type,
  name,
  label,
  checked,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="choice">
      <input type={type} name={name} checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}

export default function ProjectPlanner() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>({ type: "", features: [], stage: "", timing: "", details: "" });
  const [copied, setCopied] = useState("");
  const project = projectTypes.find((item) => item.id === answers.type);
  const brief = buildBrief(answers);

  function set(change: Partial<Answers>) {
    setAnswers((current) => ({ ...current, ...change }));
    setCopied("");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied("Copied");
    } catch {
      setCopied("Could not copy");
    }
  }

  function useInForm() {
    try {
      const draft = JSON.parse(sessionStorage.getItem(DRAFT) ?? "null") || { values: {}, views: {} };
      draft.values.message = mergeBrief(draft.values.message ?? "", brief, draft.plan);
      draft.values.service ||= project!.service;
      draft.plan = brief;
      delete draft.views.inquiry;
      sessionStorage.setItem(DRAFT, JSON.stringify(draft));
    } catch {
      // Storage is blocked: leave the brief on the clipboard instead.
      void copy();
    }
    router.push("/contact?resume=1#request");
  }

  return (
    <div className="shell section planner">
      <form onSubmit={(event) => event.preventDefault()}>
        <Question title="What are you building?">
          {projectTypes.map((item) => (
            <Choice key={item.id} type="radio" name="type" label={item.label} checked={answers.type === item.id} onChange={() => set({ type: item.id })} />
          ))}
        </Question>
        {project && project.features.length > 0 && (
          <Question title="What does it need? Pick any.">
            {project.features.map((feature) => {
              const on = answers.features.includes(feature);
              return (
                <Choice
                  key={feature}
                  type="checkbox"
                  name="features"
                  label={feature}
                  checked={on}
                  onChange={() => set({ features: on ? answers.features.filter((f) => f !== feature) : [...answers.features, feature] })}
                />
              );
            })}
          </Question>
        )}
        <Question title="Where are you now?">
          {stages.map((stage) => (
            <Choice key={stage} type="radio" name="stage" label={stage} checked={answers.stage === stage} onChange={() => set({ stage })} />
          ))}
        </Question>
        <Question title="When do you need it?">
          {timings.map((timing) => (
            <Choice key={timing} type="radio" name="timing" label={timing} checked={answers.timing === timing} onChange={() => set({ timing })} />
          ))}
        </Question>
        <div className="intake-field">
          <label htmlFor="plan-details">Anything else? (optional)</label>
          <textarea id="plan-details" rows={4} maxLength={1000} value={answers.details} onChange={(event) => set({ details: event.target.value })} />
        </div>
      </form>
      {brief && (
        <div className="planner-bar">
          <a className="secondary" href="#brief-heading">
            Review brief
          </a>
          <a className="button" href={whatsappLink(brief)} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" size={18} />
            Send on WhatsApp
          </a>
        </div>
      )}
      <aside className="brief" aria-labelledby="brief-heading">
        <h2 id="brief-heading" tabIndex={-1}>Your brief</h2>
        {brief ? (
          <>
            <pre>{brief}</pre>
            <p>Nothing is sent until you choose how.</p>
            <div className="row-actions">
              <a className="button" href={whatsappLink(brief)} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" size={18} />
                Send on WhatsApp
              </a>
              <button type="button" className="secondary" onClick={useInForm}>
                Use in the contact form
                <ArrowRight aria-hidden="true" size={18} />
              </button>
              <button type="button" className="copy-email" onClick={copy}>
                {copied === "Copied" ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
                <span aria-live="polite">{copied || "Copy brief"}</span>
              </button>
            </div>
          </>
        ) : (
          <p>Choose what you’re building and your brief appears here.</p>
        )}
        <noscript>
          <p>
            The planner needs JavaScript. You can <a href="/contact#request">use the contact page</a> instead.
          </p>
        </noscript>
      </aside>
    </div>
  );
}
