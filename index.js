const apiKey = "ede93f447792d49d16c2f8dd356471ad";
const weatherURL = "https://api.openweathermap.org/data/2.5/weather";
const forecastURL = "https://api.openweathermap.org/data/2.5/forecast";

const locationDate = document.querySelector(".location-date");
const userCityWeather = document.querySelector(".user-city-weather");
const aside = document.querySelector("aside");

function updateDateTime() {
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
    const timeStr = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });

    document.getElementById("date-span").textContent = dateStr;
    document.getElementById("time-span").textContent = timeStr;
}
setInterval(updateDateTime, 1000);
updateDateTime();

function getWeather(lat, lon) {
    fetch(`${weatherURL}?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
        .then((res) => res.json())
        .then((data) => {
            document.getElementById("city-name").textContent = data.name;
            userCityWeather.innerHTML = `
                <span class="number">${Math.round(data.main.temp)}°C</span>
                <span class="state">${data.weather[0].description}</span>
            `;
            getForecast(data.name);
        })
        .catch(() => {
            userCityWeather.innerHTML = `<span class="text-danger">⚠️ Failed to load weather</span>`;
        });
}

function getForecast(city) {
    fetch(`${forecastURL}?q=${city}&appid=${apiKey}&units=metric`)
        .then((res) => res.json())
        .then((data) => {
            const list = data.list.slice(0, 6);
            const hourlyForecast = aside.querySelector(".hourly-forecast");
            hourlyForecast.innerHTML = "";
            list.forEach((item) => {
                const time = new Date(item.dt * 1000).toLocaleTimeString("en-US", {
                    hour: "numeric",
                });
                const forecastCard = document.createElement("div");
                forecastCard.className =
                    "forecast-card d-flex flex-column justify-content-center align-items-center border p-2 m-1";
                forecastCard.innerHTML = `
                    <span>${time}</span>
                    <span>${Math.round(item.main.temp)}°C</span>
                    <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png" alt="${
                    item.weather[0].description
                }" />
                    <span>${item.weather[0].main}</span>
                `;
                hourlyForecast.appendChild(forecastCard);
            });
        })
        .catch(() => {
            aside.querySelector(
                "hourly-forecast"
            ).innerHTML = `<span class="text-danger">⚠️ Failed to load forecast</span>`;
        });
}

function updateGreeting() {
    const greetingEl = document.getElementById("greeting");
    const hour = new Date().getHours();
    let greeting = "";
    if (hour >= 5 && hour < 12) greeting = "Good Morning";
    else if (hour >= 12 && hour < 17) greeting = "Good Afternoon";
    else if (hour >= 17 && hour < 24) greeting = "Good Evening";
    else greeting = "Good Morning";
    greetingEl.textContent = greeting;
}
updateGreeting();
setInterval(updateGreeting, 60000);

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        (pos) => getWeather(pos.coords.latitude, pos.coords.longitude),
        () => getWeather(30.0444, 31.2357)
    );
} else {
    getWeather(30.0444, 31.2357);
}


document.getElementById("search-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const city = document.getElementById("search-input").value.trim();
    if (city) {
        getWeatherByCity(city);
        document.getElementById("search-input").value = "";
    }
});

function getWeatherByCity(city) {
    fetch(`${weatherURL}?q=${city}&appid=${apiKey}&units=metric`)
        .then((res) => res.json())
        .then((data) => {
            if (data.cod !== 200) throw new Error(data.message);

            document.getElementById("city-name").textContent = data.name;
            userCityWeather.innerHTML = `
                <span class="number">${Math.round(data.main.temp)}°C</span>
                <span class="state">${data.weather[0].description}</span>
            `;
            getForecast(data.name);
        })
        .catch(() => {
            userCityWeather.innerHTML = `<span class="text-danger">⚠️ City not found</span>`;
        });
}
