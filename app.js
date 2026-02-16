// ===============================
// OpenWeatherMap Configuration
// ===============================
const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your real key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

let currentUnit = 'metric'; // metric = Celsius, imperial = Fahrenheit
const weatherDisplay = document.getElementById('weather-display');

// ===============================
// Fetch Weather Data
// ===============================
async function getWeather(city) {
    if (!city || city.trim() === '') {
        showError('Please enter a city name.');
        return;
    }

    weatherDisplay.innerHTML =
        '<p class="loading">Loading weather data...</p>';

    const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${currentUnit}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling.');
            }
            throw new Error('Unable to fetch weather data.');
        }

        const data = await response.json();

        // Save last searched city
        localStorage.setItem('lastCity', city);

        displayWeather(data);

    } catch (error) {
        showError(error.message);
        console.error('Weather API Error:', error);
    }
}

// ===============================
// Display Weather Data
// ===============================
function displayWeather(data) {
    const {
        name,
        sys,
        main,
        weather,
        wind
    } = data;

    const temperature = Math.round(main.temp);
    const feelsLike = Math.round(main.feels_like);
    const minTemp = Math.round(main.temp_min);
    const maxTemp = Math.round(main.temp_max);
    const description = weather[0].description;
    const icon = weather[0].icon;
    const humidity = main.humidity;
    const pressure = main.pressure;
    const windSpeed = wind.speed;

    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    const unitSymbol = currentUnit === 'metric' ? '°C' : '°F';

    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${name}, ${sys.country}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            
            <div class="temperature">
                ${temperature}${unitSymbol}
            </div>

            <p class="description">${description}</p>

            <div class="extra-details">
                <p>🌡 Feels Like: ${feelsLike}${unitSymbol}</p>
                <p>⬇ Min: ${minTemp}${unitSymbol} | ⬆ Max: ${maxTemp}${unitSymbol}</p>
                <p>💧 Humidity: ${humidity}%</p>
                <p>🌬 Wind Speed: ${windSpeed} ${currentUnit === 'metric' ? 'm/s' : 'mph'}</p>
                <p>🔽 Pressure: ${pressure} hPa</p>
            </div>

            <button onclick="toggleUnit()" class="unit-toggle">
                Switch to ${currentUnit === 'metric' ? '°F' : '°C'}
            </button>
        </div>
    `;

    weatherDisplay.innerHTML = weatherHTML;
}

// ===============================
// Toggle Temperature Unit
// ===============================
function toggleUnit() {
    currentUnit = currentUnit === 'metric' ? 'imperial' : 'metric';

    const lastCity = localStorage.getItem('lastCity');
    if (lastCity) {
        getWeather(lastCity);
    }
}

// ===============================
// Error Handling
// ===============================
function showError(message) {
    weatherDisplay.innerHTML =
        `<p class="error">${message}</p>`;
}

// ===============================
// Search Handler
// ===============================
function handleSearch() {
    const cityInput = document.getElementById('city-input').value.trim();
    getWeather(cityInput);
}

// Allow Enter key to search
document.getElementById('city-input')
    ?.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

// ===============================
// Load Last Searched City
// ===============================
window.addEventListener('DOMContentLoaded', () => {
    const lastCity = localStorage.getItem('lastCity') || 'London';
    getWeather(lastCity);
});
