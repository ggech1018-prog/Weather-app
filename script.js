const apiKey = "11a0649a363f94b34d28ad0c43b11c42"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weatherDesc = document.getElementById("weatherDesc");
const errorMessage = document.getElementById("errorMessage");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (response.status === 404) {
            errorMessage.innerHTML = "City not found!";
            return;
        }

        const data = await response.json();

        cityName.innerHTML = data.name;
        temperature.innerHTML = Math.round(data.main.temp) + "°C";
        weatherDesc.innerHTML = data.weather[0].description;
        errorMessage.innerHTML = ""; 
    } catch (error) {
        errorMessage.innerHTML = "Error fetching data.";
    }
}

searchBtn.addEventListener("click", () => {
    if (searchBox.value !== "") {
        checkWeather(searchBox.value);
    }
});