// import { apiKey } from "./config/api_key";

let cityWeather = "";
const apiKey = "325ce77a7b4c74228a9ccb22abc1834c";

class Weather {
  id;
  name;
}

async function fetchWeatherInfo(city, id) {
  if (!city) {
    alert("Please enter the name of right city.");
    return;
  }
  let url =
    "https://api.openweathermap.org/data/2.5/weather?q=" +
    city +
    "&appid=" +
    apiKey;

  if (!apiKey) {
    alert("API Key error");
    return -1;
  }

  try {
    let response = await fetch(url);

    if (response.ok) {
      // 200
      let json = await response.json();
      let weather = new Weather();
      weather.id = id;
      weather.name = json.weather[0].main;

      console.log(weather);

      return weather;
    } else {
      if (response.status == 404) {
        alert("City not found. Please enter proper city name.");
        return -1;
      }
      alert("error: " + response.statusText);
    }
  } catch (e) {
    alert("error: " + e);
  }
}
