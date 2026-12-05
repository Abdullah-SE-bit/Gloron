"use client";

import { useEffect } from "react";
import { enhanceContact } from "../lib/contact";

export default function ContactEnhancement() {
  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>("#intake");
    if (form) return enhanceContact(form);
  }, []);
  return null;
}
