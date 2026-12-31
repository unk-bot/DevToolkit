# DevToolkit

**Free, open-source developer utilities that run in your browser.**

DevToolkit brings small everyday tools together in one lightweight, responsive website. The initial release includes eight utilities and does not require an account or a backend.

## Features

| Tool | What it does |
|---|---|
| JSON Formatter | Validate, beautify and minify JSON |
| Base64 Encoder | Encode UTF-8 text and decode Base64 |
| UUID Generator | Generate UUID v4 identifiers using the browser crypto API |
| URL Parser | Inspect URL components and query parameters |
| Timestamp Converter | Convert Unix timestamps and local date/time values |
| Text Diff Checker | Compare text line-by-line |
| Regex Tester | Test JavaScript regular expressions |
| Hash Generator | Create SHA-256, SHA-384 and SHA-512 digests |

## Privacy

The tools process input in the browser. DevToolkit does not send tool input to a server, and the project has no account system or analytics built in. The stylesheet currently loads DM Sans and DM Mono from Google Fonts; if you need a fully offline experience, replace those font imports with locally hosted font files.

**Security note:** Do not treat Base64 as encryption. Hashes are not reversible encryption. Avoid testing complex regular expressions against untrusted, very large inputs.

## Run locally

No build step or package installation is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/DevToolkit.git
   cd DevToolkit
   ```
2. Start a local static server. For example, with Python:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in a modern browser.

Opening `index.html` directly may work for some features, but a local server is recommended. The Hash Generator uses the Web Crypto API, which requires HTTPS or localhost in supported browsers.

## Deploy with GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for the deployment URL shown in the Pages settings.

A GitHub Actions workflow is included to run basic repository checks on pushes and pull requests.

## Project structure

```text
DevToolkit/
├── index.html
├── assets/
│   ├── css/style.css
│   ├── images/favicon.svg
│   └── js/
│       ├── app.js
│       └── tools.js
├── .github/workflows/checks.yml
├── CONTRIBUTING.md
├── LICENSE
├── README.md
└── SECURITY.md
```

## Roadmap

- [x] Responsive interface and tool navigation
- [x] JSON formatter and minifier
- [x] Base64 encoder and decoder
- [x] UUID v4 generator
- [x] URL parser
- [x] Timestamp converter
- [x] Text diff checker
- [x] Regex tester
- [x] SHA-2 hash generator
- [ ] Automated browser-based tests
- [ ] Offline/local font assets
- [ ] Add more tools based on community requests
- [ ] Accessibility review and translations

## Contributing

Contributions, bug reports and suggestions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
