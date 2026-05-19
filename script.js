const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const loading = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const condition = document.getElementById("condition");
const weatherIcon = document.getElementById("weatherIcon");

async function getWeather(city) {
    try {
        loading.classList.remove("hidden");
        errorDiv.classList.add("hidden");
        weatherCard.classList.add("hidden");

        // Get city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found");
        }

        const latitude = geoData.results[0].latitude;
        const longitude = geoData.results[0].longitude;
        const name = geoData.results[0].name;

        // Get weather data
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
        );

        const weatherData = await weatherResponse.json();

        cityName.textContent = name;
        temperature.textContent = `Temperature: ${weatherData.current.temperature_2m} °C`;
        humidity.textContent = `Humidity: ${weatherData.current.relative_humidity_2m}%`;
        windSpeed.textContent = `Wind Speed: ${weatherData.current.wind_speed_10m} km/h`;
        condition.textContent = `Weather Code: ${weatherData.current.weather_code}`;

        weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png";

        weatherCard.classList.remove("hidden");

    } catch (error) {
        errorDiv.textContent = error.message;
        errorDiv.classList.remove("hidden");
    } finally {
        loading.classList.add("hidden");
    }
}

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        errorDiv.textContent = "Please enter a city name";
        errorDiv.classList.remove("hidden");
        return;
    }

    getWeather(city);
});

cityInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});