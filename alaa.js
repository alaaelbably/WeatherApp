function updateDateTime() {
    const now = new Date();
    const dateOptions = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    };
    const formattedDate = now.toLocaleDateString("en-US", dateOptions);
    const formattedTime = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" , second:"2-digit" });

    document.getElementById("date").textContent = formattedDate;
    document.getElementById("time").textContent = formattedTime;
}

updateDateTime();
setInterval(updateDateTime, 1000);

const API_KEY = "ede93f447792d49d16c2f8dd356471ad";
function fetchWeather(lat, lon) {
    const url = ` https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            const temp = Math.round(data.main.temp)+ '°';
            const city = data.name ;
            const weather = data.weather[0].main.toLowerCase();
            const iconCode = data.weather[0].icon; 
            const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
            document.querySelector(".banner-weather img").src = iconUrl;
            document.getElementById("temp").textContent = temp;
            document.getElementById("city").textContent = city;
        })
        .catch((err) => console.error("Weather error:", err));
}
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            fetchWeather(pos.coords.latitude, pos.coords.longitude);
        },
        (err) => {
            console.warn("Location denied, using Cairo fallback");
            fetchWeather(30.0444, 31.2357);
        }
    );
} else {
    fetchWeather(30.0444, 31.2357);
}
