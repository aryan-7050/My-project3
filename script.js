document.getElementById('fetchBtn').addEventListener('click', getWeather);

async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const weatherCard = document.getElementById('weatherDisplay');
    const errorMsg = document.getElementById('errorMsg');

    if (!city) return alert("Please enter a city name");

    try {
        // 1. Get Coordinates (Lat/Lon) for the city name
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
        const geoData = await geoRes.json();

        if (!geoData.results) {
            throw new Error("City not found");
        }

        const { latitude, longitude, name } = geoData.results[0];

        // 2. Fetch actual weather using coordinates
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
        const weatherData = await weatherRes.json();

        // 3. Display the data
        displayWeather(name, weatherData.current_weather);
        
        weatherCard.classList.remove('hidden');
        errorMsg.classList.add('hidden');

    } catch (error) {
        weatherCard.classList.add('hidden');
        errorMsg.classList.remove('hidden');
    }
}

function displayWeather(name, data) {
    document.getElementById('cityName').innerText = name;
    document.getElementById('temp').innerText = `${data.temperature}°C`;
    document.getElementById('wind').innerText = `${data.windspeed} km/h`;
}