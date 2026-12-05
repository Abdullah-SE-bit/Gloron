export type SearchItem = {
  href: string;
  label: string;
  kind: "Page" | "Project" | "Question";
  keywords?: string;
};

// Every typed word must appear. Title matches come before keyword-only matches.
export function search(items: SearchItem[], query: string, limit = 8) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return items.filter((item) => item.kind === "Page").slice(0, limit);
  const has = (text: string) => words.every((word) => text.toLowerCase().includes(word));
  const inLabel = items.filter((item) => has(item.label));
  const elsewhere = items.filter(
    (item) => !has(item.label) && has(`${item.label} ${item.keywords ?? ""}`),
  );
  return [...inLabel, ...elsewhere].slice(0, limit);
}
