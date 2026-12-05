import { CONTACT_EMAIL, FORM_ENDPOINT } from "./site";

type FieldName =
  | "name"
  | "email"
  | "country"
  | "service"
  | "phone"
  | "message";
type Mode = "inquiry" | "consultation";
type Draft = {
  values: Partial<Record<FieldName, string>>;
  views: Partial<Record<Mode, { y: number; focusId: string }>>;
};

export function enhanceContact(form: HTMLFormElement) {
  const controller = new AbortController();
  const signal = controller.signal;
  const params = new URLSearchParams(location.search);
  const key = "gloron-contact-draft";
  const fields: FieldName[] = [
    "name",
    "email",
    "country",
    "service",
    "phone",
    "message",
  ];
  const getField = (id: FieldName) =>
    form.elements.namedItem(id) as HTMLInputElement | HTMLSelectElement;
  const emptyDraft = (): Draft => ({ values: {}, views: {} });
  const read = (): Draft => {
    try {
      return JSON.parse(sessionStorage.getItem(key) ?? "null") || emptyDraft();
    } catch {
      return emptyDraft();
    }
  };
  const save = (draft: Draft) => {
    try {
      sessionStorage.setItem(key, JSON.stringify(draft));
    } catch {
      // Restricted contexts can still use the current form.
    }
  };
  const clear = () => {
    try {
      sessionStorage.removeItem(key);
    } catch {
      // The current form can always be cleared.
    }
  };

  const mode: Mode =
    form.dataset.mode === "consultation" ? "consultation" : "inquiry";
  const label = form.dataset.submitLabel || "Send inquiry";
  const button = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
  const clearButton =
    form.querySelector<HTMLButtonElement>("[data-clear-draft]")!;
  const status = document.getElementById("form-status")!;
  const summary = document.getElementById("error-summary")!;
  const privacy = form.querySelector<HTMLAnchorElement>('a[href*="privacy"]')!;
  const modeLinks = [
    ...document.querySelectorAll<HTMLAnchorElement>(".intake-modes a"),
  ];
  const messages = {
    name: "Enter your full name.",
    email: "Enter a valid email address.",
    country: "Enter your country.",
    service: "Choose a service or select Help me choose.",
    phone: "Enter a valid phone number or leave it empty.",
    message: "Enter a message of at least 10 characters.",
  };
  let pending: AbortController | undefined;
  let submitted = false;

  privacy.id = "intake-privacy";
  modeLinks.forEach((link, index) => {
    link.id = "intake-mode-" + index;
    if (link.getAttribute("aria-current") !== "page") {
      const destination = new URL(link.href);
      destination.searchParams.set("switch", "1");
      link.href = destination.href;
    }
  });
  form.querySelector("fieldset")!.disabled = false;
  button.disabled = false;
  document.getElementById("intake-unavailable")!.hidden = true;

  function syncDraft() {
    const draft = read();
    draft.values = Object.fromEntries(
      fields.map((id) => [id, getField(id).value]),
    );
    const activeId = document.activeElement?.id;
    const focusTargets = [
      ...fields,
      privacy.id,
      ...modeLinks.map((link) => link.id),
    ];
    draft.views[mode] = {
      y: window.scrollY,
      focusId:
        activeId && focusTargets.includes(activeId)
          ? activeId
          : "request-heading",
    };
    save(draft);
    clearButton.hidden = !Object.values(draft.values).some(Boolean);
  }

  function hydrate(restoreView: boolean) {
    const draft = read();
    for (const id of fields) getField(id).value = draft.values[id] || "";
    clearButton.hidden = !Object.values(draft.values).some(Boolean);
    if (!restoreView) return;
    const view = draft.views[mode];
    const target = document.getElementById(view?.focusId || "request-heading");
    target?.focus({ preventScroll: true });
    if (view) window.scrollTo({ top: view.y, behavior: "instant" });
    else target?.scrollIntoView();
  }

  function setStatus(message: string, type = "") {
    status.textContent = message;
    status.className = type ? "notice " + type : "";
  }

  function validate(id: FieldName) {
    const field = getField(id);
    const value = field.value.trim();
    const invalid =
      id === "phone"
        ? value !== "" && !/^\+?[\d\s().-]{7,}$/.test(value)
        : !value ||
          !field.validity.valid ||
          (id === "country" && !/\p{L}/u.test(value)) ||
          (id === "message" && value.length < 10);
    if (invalid) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
    document.getElementById(id + "-error")!.textContent = invalid
      ? messages[id]
      : "";
    return invalid;
  }

  function updateSummary() {
    const invalid = fields.filter(
      (id) => getField(id).getAttribute("aria-invalid") === "true",
    );
    summary.hidden = !invalid.length;
    summary.replaceChildren();
    if (!invalid.length) return;
    const heading = document.createElement("strong");
    heading.textContent = "Check the highlighted fields.";
    const list = document.createElement("ul");
    for (const id of invalid) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + id;
      link.textContent = messages[id];
      link.addEventListener("click", (event) => {
        event.preventDefault();
        getField(id).focus();
      });
      item.append(link);
      list.append(item);
    }
    summary.append(heading, list);
  }

  function resetValidation() {
    for (const id of fields) {
      getField(id).removeAttribute("aria-invalid");
      document.getElementById(id + "-error")!.textContent = "";
    }
    updateSummary();
  }

  function updateField(event: Event) {
    if (!(event.target instanceof HTMLElement)) return;
    const id = fields.find(
      (field) => field === (event.target as HTMLElement).id,
    );
    if (!id) return;
    submitted = false;
    if (event.target.hasAttribute("aria-invalid")) {
      validate(id);
      updateSummary();
    }
    if (!pending && status.classList.contains("success")) setStatus("");
    syncDraft();
  }

  form.addEventListener("input", updateField, { signal });
  form.addEventListener("change", updateField, { signal });
  privacy.addEventListener("click", syncDraft, { signal });
  modeLinks.forEach((link, index) =>
    link.addEventListener(
      "click",
      () => {
        syncDraft();
        if (link.getAttribute("aria-current") === "page") return;
        const draft = read();
        const nextMode = index === 0 ? "inquiry" : "consultation";
        draft.views[nextMode] = { y: window.scrollY, focusId: link.id };
        save(draft);
      },
      { signal },
    ),
  );
  clearButton.addEventListener(
    "click",
    () => {
      if (pending) return;
      form.reset();
      clear();
      submitted = true;
      resetValidation();
      button.textContent = label;
      clearButton.hidden = true;
      setStatus("Draft cleared.");
      getField("name").focus();
    },
    { signal },
  );

  async function send() {
    const data = new FormData(form);
    const value = (id: string) => String(data.get(id) ?? "").trim();
    const request = new AbortController();
    pending = request;
    const timeout = setTimeout(() => request.abort(), 20000);
    button.setAttribute("aria-disabled", "true");
    button.textContent = "Sending…";
    setStatus("Sending your request.");
    let sent = false;
    try {
      // A filled honeypot is a bot: report success without sending.
      if (value("_honey")) sent = true;
      else {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `New ${mode} from ${value("name")}`,
            _template: "table",
            _captcha: "false",
            _replyto: value("email"),
            Name: value("name"),
            Email: value("email"),
            Country: value("country"),
            Service: value("service"),
            Phone: value("phone") || "Not provided",
            Message: value("message"),
          }),
          signal: request.signal,
        });
        const result = await response.json();
        sent = response.ok && String(result.success) === "true";
      }
    } catch {
      sent = false;
    }
    clearTimeout(timeout);
    if (signal.aborted) return;
    pending = undefined;
    button.removeAttribute("aria-disabled");

    if (!sent) {
      button.textContent = "Try again";
      setStatus(
        `Your request could not be sent. Your entries are still here. Try again or email ${CONTACT_EMAIL}.`,
        "retry",
      );
      button.focus({ preventScroll: true });
      return;
    }

    button.textContent = label;
    form.reset();
    clear();
    submitted = true;
    clearButton.hidden = true;
    resetValidation();
    setStatus("Thank you. Your request has been sent.", "success");
    status.focus();
  }

  form.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      if (pending) return;
      setStatus("");
      const invalid = fields.map(validate).some(Boolean);
      updateSummary();
      if (invalid) {
        summary.focus();
        return;
      }
      button.focus({ preventScroll: true });
      void send();
    },
    { signal },
  );

  window.addEventListener(
    "pagehide",
    () => {
      if (!submitted) syncDraft();
      if (pending) {
        pending.abort();
        pending = undefined;
        button.removeAttribute("aria-disabled");
        button.textContent = label;
        setStatus("");
      }
    },
    { signal },
  );
  function restorePage(persisted = false) {
    const restore =
      persisted ||
      params.has("resume") ||
      params.has("switch") ||
      (
        performance.getEntriesByType("navigation")[0] as
          | PerformanceNavigationTiming
          | undefined
      )?.type === "back_forward";
    if (persisted) {
      resetValidation();
      setStatus("");
      button.textContent = label;
    }
    hydrate(restore);
    if (!restore && location.hash === "#request") {
      requestAnimationFrame(() =>
        document
          .getElementById("request-heading")
          ?.focus({ preventScroll: true }),
      );
    }
  }
  window.addEventListener("pageshow", (event) => restorePage(event.persisted), {
    signal,
  });
  restorePage();
  return () => {
    controller.abort();
    pending?.abort();
  };
}
