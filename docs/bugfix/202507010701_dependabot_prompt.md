# 20250701\_dependabot\_prompt.md

## Task: Fix all Dependabot Alerts in react-techs repository

Please fix all vulnerabilities listed in the GitHub Dependabot alerts dashboard.

### 🛠 Scope:

All packages listed below should be updated safely:

* `axios` (SSRF, High)
* `react-router` (spoofing, High)
* `nth-check` (regex complexity, High)
* `webpack-dev-server` (non-Chromium attacks, Moderate)
* `babel` (`.replace` inefficiency, Moderate)
* `http-proxy-middleware` (body parsing, Moderate)
* `prismjs` (DOM clobbering, Moderate)
* `postcss` (parser error, Moderate)
* `brace-expansion` (regex DoS, Low)

### 💡 Instructions:

* Use `npm install` or direct `package.json` edits to update versions.
* Update `package-lock.json` accordingly.
* Ensure all test scripts still pass (`npm run test`, `npm run build`).
* If any breaking changes are detected, propose code fixes.
* Add commit messages like: `chore(deps): upgrade <package> to fix security alert`

### 🤟 Testing:

* Ensure that `npm run dev` and `npm run build` still work.
* Confirm that the browser app renders correctly in dev mode.

---

Reply with:

1. A summary of what was upgraded and why
2. Code diffs for each significant change
3. Confirmation that tests/build passed
