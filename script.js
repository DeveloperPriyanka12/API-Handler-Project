document.addEventListener("DOMContentLoaded", () => {

    const cityInput = document.getElementById('city-input');
    const getWeatherBtn = document.getElementById('get-weather-btn');
    const WeatherInfo = document.getElementById('weather-info');
    const cityName = document.getElementById('city-name');
    const Temperature = document.getElementById('temperature');
    const Description = document.getElementById('description');
    const ErrorMsg = document.getElementById('error-message');

    const API_KEY = '5f56d525d1619d0a2cd2eac4ce55588e'; // Replace with your OpenWeatherMap API key

    getWeatherBtn.addEventListener('click', async () => {

        const city = cityInput.value.trim();
        if (!city) return;

        try {  

         const weatherData = await fetchWeatherInfo(city);
        displayWeatherInfo(weatherData); 

        } catch (error) {
            console.error('Error fetching weather data:', error);
            showError();
        }   
    })
    async function fetchWeatherInfo(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }   
        const data = await response.json();
        return data;
    }
    function displayWeatherInfo(display) {
        const { name, main, weather } = display;

        cityName.textContent = `City: ${name}`;
        Temperature.textContent = `Temperature: ${main.temp} °C`;
        Description.textContent = `Description: ${weather[0].description}`;
        WeatherInfo.classList.remove('hidden');
        ErrorMsg.classList.add('hidden');

    }
    function showError() {
        WeatherInfo.classList.add('hidden');
        ErrorMsg.classList.remove('hidden');

    }
    })