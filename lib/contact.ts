type FieldName = "name" | "email" | "country" | "service";
type Mode = "inquiry" | "consultation";
type Draft = {
  values: Partial<Record<FieldName, string>>;
  views: Partial<Record<Mode, { y: number; focusId: string }>>;
};

export function enhanceContact(form: HTMLFormElement) {
  const controller = new AbortController();
  const signal = controller.signal;
  const localPreview =
    location.protocol === "file:" ||
    ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const params = new URLSearchParams(location.search);
  const key = "gloron-contact-preview";
  const fields: FieldName[] = ["name", "email", "country", "service"];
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

  if (!localPreview) {
    document.getElementById("intake-unavailable")!.textContent =
      "A live contact channel is pending verification.";
    return;
  }

  const mode: Mode =
    form.dataset.mode === "consultation" ? "consultation" : "inquiry";
  const label = form.dataset.submitLabel || "Send inquiry";
  const button = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
  const clearButton =
    form.querySelector<HTMLButtonElement>("[data-clear-draft]")!;
  const status = document.getElementById("form-status")!;
  const summary = document.getElementById("error-summary")!;
  const simulation = document.querySelector<HTMLDetailsElement>(".simulation")!;
  const simulate = document.getElementById("simulate")!;
  const privacy = form.querySelector<HTMLAnchorElement>('a[href*="privacy"]')!;
  const modeLinks = [
    ...document.querySelectorAll<HTMLAnchorElement>(".intake-modes a"),
  ];
  const messages = {
    name: "Enter your full name.",
    email: "Enter a valid email address.",
    country: "Enter your country.",
    service: "Choose a service or select Help me choose.",
  };
  let pending: ReturnType<typeof setTimeout> | undefined;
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
  simulation.hidden = false;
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
    const invalid =
      !field.value.trim() ||
      !field.validity.valid ||
      (id === "country" && !/\p{L}/u.test(field.value));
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

  simulate.addEventListener(
    "click",
    () => {
      const armed = simulate.getAttribute("aria-pressed") !== "true";
      simulate.setAttribute("aria-pressed", String(armed));
      simulate.textContent = armed
        ? "Next send will fail"
        : "Simulate next send failing";
    },
    { signal },
  );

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
      button.setAttribute("aria-disabled", "true");
      button.textContent = "Sending preview…";
      setStatus("Sending your sample request.");
      const willFail = simulate.getAttribute("aria-pressed") === "true";
      pending = setTimeout(() => {
        pending = undefined;
        button.removeAttribute("aria-disabled");
        if (willFail) {
          if (simulate.getAttribute("aria-pressed") === "true")
            simulate.click();
          button.textContent = "Try again";
          setStatus(
            "Simulated send failure. Your entries are still here. Try again.",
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
        setStatus("Preview complete. No request or email was sent.", "success");
        status.focus();
      }, 450);
    },
    { signal },
  );

  window.addEventListener(
    "pagehide",
    () => {
      if (!submitted) syncDraft();
      if (pending) {
        clearTimeout(pending);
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
    clearTimeout(pending);
  };
}
