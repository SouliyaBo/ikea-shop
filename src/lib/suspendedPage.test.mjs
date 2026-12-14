import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { SUPPORT_URL_FALLBACK, supportUrl } from "./supportUrl.mjs";

const dir = new URL("../../messages/", import.meta.url);
const load = (file) => JSON.parse(readFileSync(new URL(file, dir), "utf8"));

test("every language names the state and tells members where to ask about their balance", () => {
	const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
	assert.equal(files.length, 7);
	for (const file of files) {
		const m = load(file);
		for (const key of ["systemSuspendedTitle", "systemSuspendedBody", "systemSuspendedContact"]) assert.ok(m[key]?.trim(), `${file} ${key}`);
		assert.equal(m.systemSuspendedRetry, undefined, `${file} still has the retry label`);
	}
	assert.equal(load("th.json").systemSuspendedTitle, "ขณะนี้ระบบไม่พร้อมให้บริการ");
});

test("the contact link is never missing or unsafe", () => {
	assert.equal(supportUrl("https://line.me/ti/p/abc"), "https://line.me/ti/p/abc");
	for (const v of [undefined, "", "  ", "javascript:alert(1)", "not a url", "http://x.com"]) assert.equal(supportUrl(v), SUPPORT_URL_FALLBACK);
});
