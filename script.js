const cityInput = document.getElementById("city");
const submitButton = document.getElementById("submit");
const cityName = document.getElementById("cityName");

const fields = {
  cloud_pct: "cloud_pct",
  feels_like: "feels_like",
  humidity: "humidity",
  max_temp: "max_temp",
  min_temp: "min_temp",
  temp: "temp",
  wind_degrees: "wind_degrees",
  wind_speed: "wind_speed",
};

async function getWeather(city) {
  const normalizedCity = city.trim();
  if (!normalizedCity || normalizedCity.length > 80) {
    window.alert("Enter a valid city name.");
    return;
  }
  submitButton.disabled = true;
  submitButton.textContent = "Loading…";
  try {
    const response = await fetch("/api/weather?" + new URLSearchParams({ city: normalizedCity }));
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Unable to load weather.");
    cityName.textContent = normalizedCity;
    for (const [key, elementId] of Object.entries(fields)) {
      const value = data[key];
      document.getElementById(elementId).textContent =
        Number.isFinite(Number(value)) ? String(value) : "—";
    }
  } catch (error) {
    window.alert(error.message || "Weather lookup failed.");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Search";
  }
}

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  getWeather(cityInput.value);
});

document.getElementById("info").addEventListener("click", () => {
  window.location.href = "/info.html";
});
document.getElementById("feedback").addEventListener("click", () => {
  window.location.href = "/info.html";
});
