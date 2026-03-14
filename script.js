document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityName = document.getElementById("city-name");
  const temperature = document.getElementById("temperature");
  const description = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  // ❗ DO NOT COMMIT REAL API KEY TO GITHUB
  const API_KEY = "ea64a1d405f83d9c597c4f84039077a6";

  getWeatherBtn.addEventListener("click", getWeather);
  cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") getWeather();
  });

  async function getWeather() {
    const city = cityInput.value.trim();
    if (!city) return;

    try {
      const data = await fetchWeather(city);
      showWeather(data);
    } catch (error) {
      showError();
    }
  }

  async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    return response.json();
  }

  function showWeather(data) {
    cityName.textContent = data.name;
    temperature.textContent = `🌡️ Temperature: ${data.main.temp} °C`;
    description.textContent = `☁️ Condition: ${data.weather[0].description}`;

    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }

  function showError() {
    weatherInfo.classList.add("hidden");
    errorMessage.classList.remove("hidden");
  }
});
