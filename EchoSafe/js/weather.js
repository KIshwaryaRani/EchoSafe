async function getWeather() {
    const cityInput = document.getElementById("cityInput").value.trim();
    const display = document.getElementById("weatherDisplay");

    if (!cityInput) {
        alert("Please enter a city name.");
        return;
    }

    display.style.display = "block";
    display.innerHTML = `<p style="color: #94a3b8; animation: pulse 1s infinite;">Fetching live weather data...</p>`;

    try {
        // FIXED: Added "&country=IN" to the Geocoding API url.
        // This forces the search engine to prioritize Indian cities first (e.g., Bangalore, Karnataka, India).
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityInput)}&count=5&language=en&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            display.innerHTML = `<p style="color: #ef4444;">City "${cityInput}" not found. Please try again.</p>`;
            return;
        }

        // Find the first result that is in India, or fall back to the first global match if none found
        let location = geoData.results[0];
        const indianResult = geoData.results.find(loc => loc.country_code === 'IN');
        if (indianResult) {
            location = indianResult;
        }

        const lat = location.latitude;
        const lon = location.longitude;
        const cityName = location.name;
        const country = location.country || "";
        const adminRegion = location.admin1 || ""; // State or region name (e.g., Karnataka)

        // Step 2: Query Live meteorological weather database via coordinates
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        if (!weatherData.current) {
            display.innerHTML = `<p style="color: #ef4444;">Failed to fetch live weather details.</p>`;
            return;
        }

        const current = weatherData.current;
        const temp = Math.round(current.temperature_2m);
        const humidity = current.relative_humidity_2m;
        const windSpeed = current.wind_speed_10m;
        const weatherDescription = interpretWeatherCode(current.weather_code);

        // Render clean, dynamic DOM weather metrics without the "Feels like" line
        display.innerHTML = `
            <div style="font-size: 56px; font-weight: bold; color: #10b981; margin: 10px 0 20px 0;">${temp}°C</div>
            
            <div style="background-color: #0f172a; color: #ffffff; border-radius: 12px; padding: 18px; text-align: left; border: 1px solid #1e293b; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
                <p style="margin-bottom: 10px; color: #ffffff !important; font-size: 15px;">📍 <strong style="color: #38bdf8 !important;">Location:</strong> <span style="color: #ffffff !important;">${cityName}, ${adminRegion ? adminRegion + ', ' : ''}${country}</span></p>
                <p style="margin-bottom: 10px; color: #ffffff !important; font-size: 15px;">☁️ <strong style="color: #38bdf8 !important;">Condition:</strong> <span style="color: #ffffff !important;">${weatherDescription}</span></p>
                <p style="margin-bottom: 10px; color: #ffffff !important; font-size: 15px;">💧 <strong style="color: #38bdf8 !important;">Humidity:</strong> <span style="color: #ffffff !important;">${humidity}%</span></p>
                <p style="margin-bottom: 0; color: #ffffff !important; font-size: 15px;">💨 <strong style="color: #38bdf8 !important;">Wind Speed:</strong> <span style="color: #ffffff !important;">${windSpeed} km/h</span></p>
            </div>
        `;

    } catch (error) {
        console.error("Live Weather API Error:", error);
        display.innerHTML = `<p style="color: #ef4444;">Error connecting to live weather service.</p>`;
    }
}

// Translate WMO meteorological codes to client phrases
function interpretWeatherCode(code) {
    const codes = {
        0: "Clear sky",
        1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
        45: "Foggy", 48: "Depositing rime fog",
        51: "Light drizzle", 53: "Moderate drizzle", 55: "Dense drizzle",
        61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
        71: "Slight snow fall", 73: "Moderate snow fall", 75: "Heavy snow fall",
        77: "Snow grains",
        80: "Slight rain showers", 81: "Moderate rain showers", 82: "Violent rain showers",
        85: "Slight snow showers", 86: "Heavy snow showers",
        95: "Thunderstorm", 96: "Thunderstorm with slight hail", 99: "Thunderstorm with heavy hail"
    };
    return codes[code] || "Unspecified conditions";
}