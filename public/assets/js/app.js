const API_KEY = "92a9f17ca7c349e79c7185138261506";

const citySelect = document.getElementById("city-select");
const result = document.getElementById("result");

async function getWeather(city) {
  const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`;

  result.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(url);
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    result.innerHTML = "<p>Sorry, could not load the weather.</p>";
  }
}

function displayWeather(data) {
  const cityName = data.location.name;
  const temp = data.current.temp_c;
  const description = data.current.condition.text;
  const icon = data.current.condition.icon;

  result.innerHTML = `
    <h2>${cityName}</h2>
    <img src="https:${icon}" alt="${description}" />
    <p class="temp">${temp}&deg;C</p>
    <p class="description">${description}</p>
  `;
}

citySelect.addEventListener("change", function () {
  getWeather(citySelect.value);
});

getWeather(citySelect.value);