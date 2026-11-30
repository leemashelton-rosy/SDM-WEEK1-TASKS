var inputdata = document.getElementById("inputdata");
var btn = document.getElementById("btn");
var msg = document.getElementById("msg");
var weather1 = document.getElementById("weather1");

// Search button event
btn.addEventListener("click", function () {
    getWeather();
});

// Async function
async function getWeather() {

    let city = inputdata.value.trim();

    if (city === "") {
        msg.innerHTML = "Please enter a city name!";
        weather1.innerHTML = "";
        return;
    }

    try {
        msg.innerHTML = "Loading...";
        weather1.innerHTML = "";

        // API 1: Get city coordinates
        var url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to fetch city details");
        }

        let data = await response.json();

        if (!data.results || data.results.length === 0) {
            throw new Error("City not found!");
        }

        let latitude = data.results[0].latitude;
        let longitude = data.results[0].longitude;
        let cityName = data.results[0].name;
        let country = data.results[0].country;

        // API 2: Get weather details
        var weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m`;

        let weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather details");
        }

        let weatherData = await weatherResponse.json();

        let current = weatherData.current;

        msg.innerHTML = "";

        // Display weather details
        weather1.innerHTML = `
            <h2>${cityName}, ${country}</h2>
            <h1>${current.temperature_2m} °C</h1>
            <p>Feels Like: ${current.apparent_temperature} °C</p>
            <p>Humidity: ${current.relative_humidity_2m}%</p>
            <p>Wind Speed: ${current.wind_speed_10m} km/h</p>
            <p>Precipitation: ${current.precipitation} mm</p>
            <p>Weather Code: ${current.weather_code}</p>
        `;

    }
    catch (error) {
        msg.innerHTML = error.message;
        weather1.innerHTML = "";
    }
}
