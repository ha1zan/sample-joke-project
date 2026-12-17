# Random Quote Machine

A small web app that shows a random quote and its author from a public API. Press **Tell me another!**, pick a mode and copy the quote with one click.

## Features
- Two modes: Random and Short (up to 80 characters)
- Quote loaded with `fetch` and `async/await`, shown with its author
- "Copy quote" button (Clipboard API) and a counter saved in `localStorage`
- Loading state and error message if the request fails
- Responsive layout for desktop and phone, built from the Figma design
- Plain HTML, CSS and JavaScript, no libraries

## API
[DummyJSON Quotes](https://dummyjson.com/docs/quotes), free, no API key.

| Mode | Request |
| --- | --- |
| Random | `GET https://dummyjson.com/quotes/random` |
| Short | `GET https://dummyjson.com/quotes?limit=0` (loaded once, filtered by length) |

Response: `{ "id": 24, "quote": "...", "author": "..." }`

## Structure
```
index.html   page markup
style.css    styles (desktop + phone)
script.js    API calls and logic
favicon.svg  site icon
```

## Run
Open `index.html` in a browser, or serve the folder: `python -m http.server`.

## Publish on GitHub Pages
1. Push the files to a repository (file must be named `index.html`).
2. Settings, Pages, Deploy from branch `main`, folder `/ (root)`.
3. Wait a minute, the site opens at `https://<user>.github.io/<repo>/`.
