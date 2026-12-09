// Run: node lib/contact-mail.test.ts
import assert from "node:assert";
import { buildMail, readSubmission } from "./contact-mail.ts";

const good = { mode: "consultation", name: "Ada Lovelace", email: "ada@example.com", country: "UK", service: "AI", phone: "", message: "Hello" };
const read = readSubmission(good);
assert.ok(read);
const mail = buildMail(read, "team@gloron.tech");
assert.strictEqual(mail.subject, "New consultation from Ada Lovelace");
assert.match(mail.text, /Phone: Not provided/);

assert.match(mail.text, /^New consultation request\n/);
assert.match(mail.text, /Message:\nHello$/);
assert.match(mail.html, /<td[^>]*>Ada Lovelace<\/td>/);

// The "Not sure yet" option sends the code "help"; the email must say it in words.
const unsure = buildMail(readSubmission({ ...good, service: "help" })!, "team@gloron.tech");
assert.match(unsure.text, /Service: Not sure yet\. Help me choose/);
assert.ok(!/Service: help/.test(unsure.text) && !/>help</.test(unsure.html));

// Visitor text must not become markup in the HTML copy.
const markup = buildMail(readSubmission({ ...good, message: "<script>alert(1)</script> & more" })!, "team@gloron.tech");
assert.ok(!markup.html.includes("<script>"));
assert.match(markup.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; more/);

// A line break in the name must not add a header.
const hostile = readSubmission({ ...good, name: "Eve\r\nBcc: spy@example.com" });
assert.ok(hostile);
const hostileMail = buildMail(hostile, "team@gloron.tech");
assert.ok(!/[\r\n]/.test(hostileMail.subject) && !/[\r\n]/.test(hostileMail.replyTo));

assert.strictEqual(readSubmission({ ...good, email: "not-an-email" }), null);
assert.strictEqual(readSubmission({ ...good, message: "" }), null);
assert.strictEqual(readSubmission({ ...good, message: "x".repeat(5001) }), null);
assert.strictEqual(readSubmission(null), null);
assert.strictEqual(readSubmission({ ...good, name: 42 }), null);
assert.strictEqual(readSubmission({ ...good, mode: "weird" })?.mode, "inquiry");
console.log("all checks passed");
