"use client";

import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { search, type SearchItem } from "../lib/search";

// A native modal dialog gives the focus trap and Escape for free.
export default function SiteSearch({ items }: { items: SearchItem[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const results = search(items, query);

  function open() {
    setQuery("");
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  useEffect(() => {
    function shortcut(event: globalThis.KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  function go(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.current?.close();
    const url = new URL(href, location.href);
    if (url.pathname !== location.pathname) router.push(href);
    else if (!url.hash) window.scrollTo({ top: 0 });
    // Same page: setting the hash fires hashchange, which opens and focuses the target.
    else if (url.hash !== location.hash) location.hash = url.hash;
    else window.dispatchEvent(new Event("hashchange"));
  }

  function keys(event: KeyboardEvent<HTMLDialogElement>) {
    const links = [...event.currentTarget.querySelectorAll<HTMLElement>("li a")];
    const at = links.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = at + (event.key === "ArrowDown" ? 1 : -1);
      (links[next] ?? event.currentTarget.querySelector("input"))?.focus();
    }
    if (event.key === "Enter" && event.target instanceof HTMLInputElement) {
      event.preventDefault();
      links[0]?.click();
    }
  }

  return (
    <>
      <button type="button" className="icon-button" onClick={open} aria-label="Search the site" title="Search (Ctrl+K)">
        <Search aria-hidden="true" size={20} />
      </button>
      <dialog
        ref={dialog}
        className="search"
        aria-label="Search the site"
        onKeyDown={keys}
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}
      >
        <div className="search-panel">
          <div className="search-bar">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the site"
              aria-label="Search pages, projects and questions"
              autoFocus
            />
            <button type="button" className="icon-button" onClick={() => dialog.current?.close()} aria-label="Close search">
              <X aria-hidden="true" size={20} />
            </button>
          </div>
          <ul>
            {results.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={(event) => go(event, item.href)}>
                  <span>{item.label}</span>
                  <small>{item.kind}</small>
                </a>
              </li>
            ))}
          </ul>
          <p role="status">{results.length ? "" : "Nothing matches. Try a shorter word."}</p>
        </div>
      </dialog>
    </>
  );
}
