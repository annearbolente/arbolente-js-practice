const url =
  "https://api.open-meteo.com/v1/forecast" +
  "?latitude=14.6&longitude=121.0" +
  "&current=temperature_2m,relative_humidity_2m";

async function getWeather() {
  try {
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    const data = await res.json();
    const { temperature_2m, relative_humidity_2m } = data.current;

    console.log(`Temperature: ${temperature_2m}°C`);
    console.log(`Humidity: ${relative_humidity_2m}%`);
  } catch (err) {
    console.log("Sorry, could not get the weather. Check your internet connection.");
  }
}

getWeather();