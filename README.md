# Octetec offline preview

Octetec’s service copy in the Premotio layout, with the original motion scenes and a local guest editor. The repository includes the static HTML, styles, JavaScript, images, fonts and models used by the preview.

## Run locally

Use Node.js 22 or later. On Windows, double-click `START.cmd` to start the local servers and open the homepage in your default browser. Keep the command window open while using the preview.

Start the servers from a terminal in this folder.

```sh
node serve.cjs
```

- [Octetec homepage](http://127.0.0.1:4173/)
- [Premotio guest editor](http://127.0.0.1:4174/)

The servers listen on loopback and serve the bundled assets directly. Octetec enquiry links open its live site. Sign-in, billing, cloud sync and MCP connections require the live Premotio backend.

## Files

| Path | Contents |
| --- | --- |
| `index.html` | Octetec homepage |
| `legal/` | Premotio demo policies |
| `editor/` | Guest editor entry point |
| `assets/` | Site and editor assets, including their browser bundles |
| `serve.cjs` | Local static server for the homepage and editor |
| `START.cmd` | Windows launcher |
