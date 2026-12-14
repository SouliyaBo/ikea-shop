import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const read = (p) => readFileSync(join(root, p), "utf8");
const TEXT = new Set([".js", ".jsx", ".mjs", ".ts", ".tsx", ".json", ".css", ".svg", ".md", ".html", ".txt", ".xml"]);

function walk(dir, out = []) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walk(p, out);
		else out.push(p);
	}
	return out;
}

test("no IKEA name in source", () => {
	const files = [...walk(join(root, "src")), ...walk(join(root, "public")), join(root, "README.md")];
	for (const f of files.filter((f) => f !== fileURLToPath(import.meta.url))) {
		assert.doesNotMatch(f.slice(root.length), /ikea/i, `file name ${f}`);
		if (TEXT.has(extname(f))) assert.doesNotMatch(readFileSync(f, "utf8"), /ikea/i, f);
	}
});

test("no IKEA company facts on help page", () => {
	const help = read("src/app/[locale]/help/[id]/page.jsx");
	assert.ok(!help.includes("สวีเดน"), "mentions Sweden");
	assert.ok(!help.includes("460"), "mentions 460 branches");
});

test("IKEA blue and domain removed from layout", () => {
	const layout = read("src/app/[locale]/layout.jsx");
	assert.ok(!layout.includes("#0051ba"));
	assert.ok(layout.includes("#08418f"));
	assert.ok(!layout.includes("ikea-shop-online"));
});
