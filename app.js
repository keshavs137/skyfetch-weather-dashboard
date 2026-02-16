// OpenWeatherMap API configuration
const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your real key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Fetch weather data using async/await
async function getWeather(city) {
    if (!city || city.trim() === '') {
        showError('Please enter a city name.');
        return;
    }

    const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    // Show loading message
    document.getElementById('weather-display').innerHTML =
        '<p class="loading">Loading weather data...</p>';

    try {
        const response = await axios.get(url);
        displayWeather(response.data);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            showError('City not found. Please check the spelling.');
        } else {
            showError('Unable to fetch weather data. Please try again later.');
        }
        console.error('Weather API Error:', error);
    }
}

// Display weather data
function displayWeather(data) {
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;

    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
            <p>💧 Humidity: ${humidity}%</p>
            <p>🌬 Wind Speed: ${windSpeed} m/s</p>
        </div>
    `;

    document.getElementById('weather-display').innerHTML = weatherHTML;
}

// Show error messages
function showError(message) {
    document.getElementById('weather-display').innerHTML =
        `<p class="error">${message}</p>`;
}

// Optional: Search button handler
function handleSearch() {
    const cityInput = document.getElementById('city-input').value;
    getWeather(cityInput);
}

// Load default city on page load
window.addEventListener('DOMContentLoaded', () => {
    getWeather('London');
});
