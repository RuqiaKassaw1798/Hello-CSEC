
const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const statusText = document.getElementById("status");

const resultEl = document.getElementById("result");
const placeEl = document.getElementById("place");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const rangeEl = document.getElementById("range");
const feelsEl = document.getElementById("feels");
const hourlyEl = document.getElementById("hourly");

const uvValueEl = document.getElementById("uv-value");
const uvTextEl = document.getElementById("uv-text");
const uvBarEl = document.getElementById("uv-bar");
const windEl = document.getElementById("wind");


// the Weather descriptions

const weatherCodes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snowfall",
    73: "Moderate snowfall",
    75: "Heavy snowfall",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
};


// the Weather icons

function weatherIcon(code, isDay) {
    if (code <= 1) return isDay ? "☀️" : "🌙";
    if (code === 2) return isDay ? "⛅" : "☁️";
    if (code === 3) return "☁️";

    if (code === 45 || code === 48) return "🌫️";

    if (code >= 51 && code <= 57) return "🌦️";

    if (
        (code >= 61 && code <= 67) ||
        (code >= 80 && code <= 82)
    ) return "🌧️";

    if (
        (code >= 71 && code <= 77) ||
        code === 85 ||
        code === 86
    ) return "❄️";

    if (code >= 95) return "⛈️";

    return "🌡️";
}


// the UV index descriptions

function uvLevel(uv) {
    if (uv < 3) return "Low";
    if (uv < 6) return "Moderate";
    if (uv < 8) return "High";
    if (uv < 11) return "Very high";

    return "Extreme";
}


// the city finding function

async function getCoordinates(city) {
    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("City search failed. Please try again.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error(`No city found for "${city}".`);
    }

    return data.results[0];
}


// the weather information function

async function getWeather(latitude, longitude) {
    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,apparent_temperature,wind_speed_10m,weather_code` +
        `&daily=temperature_2m_max,temperature_2m_min,uv_index_max` +
        `&hourly=temperature_2m,precipitation_probability,weather_code,is_day` +
        `&timezone=auto&forecast_days=2`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not load weather information.");
    }

    return await response.json();
}


// the location name function

async function getPlaceName(latitude, longitude) {
    try {
        const url =
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;

        const response = await fetch(url);

        if (!response.ok) {
            return "Your location";
        }

        const data = await response.json();

        const name =
            data.city ||
            data.locality ||
            data.principalSubdivision;

        return name
            ? [name, data.countryName].filter(Boolean).join(", ")
            : "Your location";

    } catch {
        return "Your location";
    }
}


// the hourly time formatting function

function formatHour(isoTime) {
    const hour = Number(isoTime.slice(11, 13));

    return `${hour % 12 || 12} ${hour >= 12 ? "pm" : "am"}`;
}


// the weather information display function

function showWeather(placeName, weather) {
    const current = weather.current;
    const units = weather.current_units;
    const daily = weather.daily;
    const hourly = weather.hourly;

    placeEl.textContent = `📍 ${placeName}`;

    temperatureEl.textContent =
        `${Math.round(current.temperature_2m)}°`;

    conditionEl.textContent =
        weatherCodes[current.weather_code] || "Unknown conditions";

    rangeEl.textContent =
        `↑ ${Math.round(daily.temperature_2m_max[0])}° / ↓ ${Math.round(daily.temperature_2m_min[0])}°`;

    feelsEl.textContent =
        `Feels like ${Math.round(current.apparent_temperature)}°`;


    // Hourly forecast

    const currentHour = current.time.slice(0, 13) + ":00";

    const start = Math.max(
        0,
        hourly.time.findIndex(time => time >= currentHour)
    );

    hourlyEl.replaceChildren();

    for (
        let i = start;
        i < start + 6 && i < hourly.time.length;
        i++
    ) {
        const item = document.createElement("li");

        const time = document.createElement("span");
        time.textContent = formatHour(hourly.time[i]);

        const icon = document.createElement("span");
        icon.className = "icon";
        icon.textContent = weatherIcon(
            hourly.weather_code[i],
            hourly.is_day[i]
        );

        const rain = document.createElement("span");
        rain.className = "rain";
        rain.textContent =
            `💧${hourly.precipitation_probability[i] ?? 0}%`;

        const temp = document.createElement("strong");
        temp.textContent =
            `${Math.round(hourly.temperature_2m[i])}°`;

        item.append(time, icon, rain, temp);

        hourlyEl.appendChild(item);
    }


    // UV index

    const uv = daily.uv_index_max[0];

    uvValueEl.textContent = Math.round(uv);
    uvTextEl.textContent = uvLevel(uv);

    uvBarEl.style.width =
        `${Math.min((uv / 11) * 100, 100)}%`;


    // Wind speed

    windEl.textContent =
        `${current.wind_speed_10m} ${units.wind_speed_10m}`;

    resultEl.hidden = false;
}


//  Handle successful location detection

async function onLocationSuccess(position) {
    const { latitude, longitude } = position.coords;

    try {
        const [weather, placeName] = await Promise.all([
            getWeather(latitude, longitude),
            getPlaceName(latitude, longitude)
        ]);

        showWeather(placeName, weather);

        statusText.textContent = "";

    } catch (error) {
        statusText.textContent = error.message;
    }
}


// Handle location errors

function onLocationError() {
    statusText.textContent =
        "Location unavailable. Search for a city instead.";
}


// to Get current location

function loadCurrentLocation() {
    if (!navigator.geolocation) {
        statusText.textContent =
            "Search for a city to see its weather.";
        return;
    }

    statusText.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
        onLocationSuccess,
        onLocationError,
        {
            timeout: 10000
        }
    );
}


// to Search for a city

async function handleSearch(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        statusText.textContent =
            "Please enter a city name.";
        return;
    }

    statusText.textContent = "Loading weather...";
    searchButton.disabled = true;

    try {
        const place = await getCoordinates(city);

        const weather = await getWeather(
            place.latitude,
            place.longitude
        );

        const label = [
            place.name,
            place.country
        ].filter(Boolean).join(", ");

        showWeather(label, weather);

        statusText.textContent = "";

    } catch (error) {
        statusText.textContent = error.message;

    } finally {
        searchButton.disabled = false;
    }
}


// to Start the application

form.addEventListener("submit", handleSearch);

loadCurrentLocation();
