<img width="1792" height="571" alt="image" src="https://github.com/user-attachments/assets/ea8b860f-1936-4e15-8cd5-bcd4d1516ee7" />

A browser-based demo of VulnVault, a Chrome extension for writing, organising and reusing penetration testing findings. The extension stores and syncs findings in your team's private repo on GitHub, so everyone with access shares one library. The demo simulates GitHub with sample data, so it never connects to a real repo, and runs in Chrome without requiring installation.

## Try the demo

[Open the live demo](https://vulnnest.github.io/VulnVault-Demo/Code/Demo.html)

1. Choose a made-up passphrase of at least 15 characters.
2. Browse and search the sample findings.
3. Add a finding and type "authorized" to see the UK spelling check.
4. Open Settings and select Lock now to try the passphrase lock.

Select Reset in the bottom bar to start again.

## Run locally

1. Download or clone this repository.
2. Open `code/demo.html` in Chrome.

## About

This is a standalone web demo made with HTML, CSS and JavaScript. It is not a packaged Chrome extension. GitHub is simulated and the findings are samples, so do not enter real tokens, passwords or client information. Changes are saved only in your own browser.

## Project files

- `code/demo.html`: demo page
- `code/demo.css`: page styles
- `code/demo.js`: demo behaviour
