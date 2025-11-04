function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const resultDiv = document.getElementById('weatherResult');

  const weatherData = {
    "Mumbai": { temp: "32°C", condition: "Sunny ☀", humidity: "60%" },
    "Delhi": { temp: "28°C", condition: "Hazy 🌫", humidity: "55%" },
    "Chennai": { temp: "34°C", condition: "Humid 🌦", humidity: "70%" },
    "Bangalore": { temp: "26°C", condition: "Cloudy ☁", humidity: "65%" },
    "Guwahati": { temp: "29°C", condition: "Rainy 🌧", humidity: "80%" }
  };

  if (city === "") {
    resultDiv.innerHTML = "Please enter a city name!";
    return;
  }

  const weather = weatherData[city.charAt(0).toUpperCase() + city.slice(1).toLowerCase()];

  if (weather) {
    resultDiv.innerHTML = `
      <h3>${city}</h3>
      <p>Temperature: ${weather.temp}</p>
      <p>Condition: ${weather.condition}</p>
      <p>Humidity: ${weather.humidity}</p>
    `;
  } else {
    resultDiv.innerHTML = "Sorry! Weather data not available for this city.";
  }
}