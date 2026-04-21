const API_KEY = "683fc4927a6a208db0e0d82c04afc79b";
const API_URL = `https://api.openweathermap.org/data/2.5/weather?&units=metric`;
async function checkWeather(city = "mumbai") {
    let data = null;
    try {
        const response = await fetch(
            API_URL + `&q=${city}` + `&appid=${API_KEY}`,
        );
        if (!response.ok) throw new Error("Location not Found");
        data = await response.json();
    } catch (error) {
        alert(error);
        throw new Error("Location Not Found");
    }
    console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
        Math.round(data.main.temp) + "&deg; C";
    document.querySelector(".humidity").innerHTML =
        data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "Km/h";
}
checkWeather();

const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");
const weatherIcon = document.querySelector(".weather-icon");

async function searchWeather() {
    try {
        await checkWeather(searchInput.value);
        setWeatherIcon(data.weather[0].main.toLowercase())
    } catch (error) {
        console.log(error.message);
    } finally {
        searchInput.value = "";
    }
}
function setWeatherIcon(weather = "clouds") {
    const imageList = ["clear", "clouds", 'drizzle', "humidity", "mist", "rain", "snow", "wind"]
    if (imageList.includes(weather))
        weatherIcon.setAttribute('src', `images/${weather}.png`)
    else weatherIcon.setAttribute('src', `images/clouds.png`)
}
searchBtn.addEventListener("click", searchWeather);