// Run: node lib/seo.test.ts
import assert from "node:assert";
import { register } from "node:module";

// The app imports "./site" without an extension (Next resolves it); plain Node needs ".ts" added.
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s, c, next) { try { return await next(s, c); } catch (e) { if (s.startsWith(".")) return next(s + ".ts", c); throw e; } }`,
    ),
);
const { breadcrumbs, faqPage, jsonLd, pageMetadata, siteGraph } = await import("./seo.ts");

const meta = pageMetadata("/services", "Services | Gloron", "What we build.");
assert.deepStrictEqual(meta.alternates, { canonical: "/services" });
assert.deepStrictEqual(meta.title, { absolute: "Services | Gloron" });
assert.strictEqual((meta.openGraph as { url: string }).url, "/services");
assert.strictEqual((meta.twitter as { site: string }).site, "@GloronTech");

const graph = siteGraph();
const org = graph["@graph"][0] as { sameAs: string[]; "@id": string; email: string };
assert.ok(org.sameAs.some((url) => url.includes("linkedin.com/company/gloron")));
assert.ok(org.sameAs.some((url) => url.includes("x.com/GloronTech")));
assert.ok(org["@id"].endsWith("/#organization"));
assert.strictEqual(org.email, "team@gloron.tech");
const site = graph["@graph"][1] as { publisher: { "@id": string }; name: string };
assert.strictEqual(site.name, "Gloron");
assert.strictEqual(site.publisher["@id"], org["@id"]);

const crumbs = breadcrumbs([["Home", "/"], ["Our work", "/work"]]);
assert.deepStrictEqual(crumbs.itemListElement.map((item) => item.position), [1, 2]);
assert.ok(crumbs.itemListElement[1].item.endsWith("/work"));

const faq = faqPage([{ question: "Q?", answer: "A." }]);
assert.strictEqual(faq.mainEntity[0].acceptedAnswer.text, "A.");

// Page text must not be able to close the script tag.
const hostile = jsonLd({ text: "</script><script>alert(1)</script>" });
assert.ok(!hostile.includes("</script>") && !hostile.includes("<"));
assert.strictEqual(JSON.parse(hostile).text, "</script><script>alert(1)</script>");

console.log("all checks passed");
