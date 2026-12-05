"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { CONTACT_EMAIL } from "../lib/site";

export default function CopyEmail() {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setMessage("Copied");
    } catch {
      setMessage("Could not copy");
    }
    setTimeout(() => setMessage(""), 2500);
  }

  return (
    <button type="button" className="copy-email" onClick={copy}>
      {message === "Copied" ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
      <span aria-live="polite">{message || "Copy email"}</span>
    </button>
  );
}
