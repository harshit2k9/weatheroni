const express = require('express');
const path = require('path');

const app = express();
const port = Number(process.env.PORT) || 3000;
const apiKey = process.env.RAPIDAPI_KEY;

app.use(express.static(__dirname));
app.get('/api/weather', async (req, res) => {
  const city = typeof req.query.city === 'string' ? req.query.city.trim() : '';
  if (!city || city.length > 80) return res.status(400).json({ error: 'Enter a valid city name.' });
  if (!apiKey) return res.status(503).json({ error: 'Weather service is not configured.' });
  const url = new URL('https://weather-by-api-ninjas.p.rapidapi.com/v1/weather');
  url.searchParams.set('city', city);
  try {
    const response = await fetch(url, {
      headers: { 'X-RapidAPI-Key': apiKey, 'X-RapidAPI-Host': 'weather-by-api-ninjas.p.rapidapi.com' },
      signal: AbortSignal.timeout(10000),
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status === 429 ? 429 : 502).json({ error: 'Weather provider request failed.' });
    return res.json(data);
  } catch (error) {
    console.error('Weather provider request failed:', error.message);
    return res.status(502).json({ error: 'Weather service is temporarily unavailable.' });
  }
});
app.get('/', (_req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.listen(port, () => console.log(`Weatheroni listening on port ${port}`));
