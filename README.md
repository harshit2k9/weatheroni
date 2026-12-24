# Weatheroni

A browser-based weather dashboard using Weather by API Ninjas through a small Express proxy.

## Run locally

```bash
npm install
```

Set `RAPIDAPI_KEY` in the server environment, then run `npm start` and open `http://localhost:3000`.

The RapidAPI key is now read on the server and is not sent to browser JavaScript. Rotate the key previously committed in `script.js` before deploying. Never commit API credentials.

## API

`GET /api/weather?city=Delhi` validates the city, applies a request timeout, and returns current provider data.

## Limitations

Add rate limiting, caching, provider attribution/terms review, automated tests, and a retry-friendly error UI before production use.
