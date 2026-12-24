# Weatheroni

A browser-based weather dashboard backed by a small **Express** API proxy. The server requests weather data from Weather by API Ninjas through RapidAPI, keeping the provider credential out of browser JavaScript.

## Features

- Look up current weather by city.
- Route provider requests through the Express server.
- Validate the requested city before making an upstream request.
- Apply an upstream request timeout.

## Requirements

- Node.js and npm
- A RapidAPI account with access to the configured Weather by API Ninjas endpoint

## Setup

```bash
git clone https://github.com/harshit2k9/weatheroni.git
cd weatheroni
npm install
```

Set the RapidAPI credential in the server environment:

```bash
# macOS / Linux
export RAPIDAPI_KEY="your_api_key"

# PowerShell
$env:RAPIDAPI_KEY="your_api_key"
```

Start the application:

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## API

```http
GET /api/weather?city=Delhi
```

The endpoint validates the city parameter, requests current provider data and returns the result to the client.

## Security

The RapidAPI key is read by the server and must not be placed in browser code or committed to the repository. If a key was previously committed, rotate it with RapidAPI; a new `.gitignore` does not remove credentials from Git history.

## Known limitations and next steps

Before treating this as a public service, add rate limiting, caching, automated tests, retry-aware error handling and provider attribution/terms review. Confirm the API subscription and endpoint remain available.

## License

No license is currently declared.