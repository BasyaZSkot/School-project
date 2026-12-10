const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("login form submits credentials with POST and carries CSRF state", () => {
  const html = read("backend/static/login.html");
  assert.match(html, /<form[^>]*id="password-form"[^>]*method="post"[^>]*action="\/api\/auth\/login"/i);
  assert.match(html, /name="_csrf" value="{{csrf_token}}"/);
  assert.match(html, /name="next" value="{{next_path}}"/);
});

test("malformed login return URLs fall back instead of stopping the page script", () => {
  const script = read("backend/static/login.js");
  assert.match(script, /let next = "\/account";\s*try\s*\{/);
  assert.match(script, /catch\s*\{\s*\/\/ Malformed return paths fall back to the account page\./);
});

test("admin labels local accounts as password accounts", () => {
  const script = read("backend/static/admin.js");
  assert.match(script, /local:\s*"Почта и пароль"/);
});
