let apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=";
let apiKey = "1e2f9d4dd7344b239caf89dbe423162a";

let temp = document.getElementById("temp");
let city = document.getElementById("city");
let humidity = document.getElementById("dh");
let wind = document.getElementById("dw");
let search = document.querySelector(".search input");
let btn = document.getElementById("btn");

let image = document.querySelector(".weather-icon");
let weatherStatus = document.querySelector(".weatherStatus");
let card = document.querySelector(".card");
let back = document.querySelector(".back");
let Invalid = document.getElementById("Invalid")


async function checkWeather(cityy) {
    let response = await fetch(apiUrl + cityy + `&units=metric&appid=${apiKey}`);
    let data = await response.json();

    if (data.cod == "404") {
        Invalid.style = "display:block"
        weatherStatus.style = "display:none"
        card.style = "height:160px"

    }
    else {
        temp.innerHTML = Math.round(data.main.temp) + "°C";
        city.innerHTML = data.name;
        humidity.innerHTML = data.main.humidity + "%";
        wind.innerHTML = data.wind.speed + "km/h";
        Invalid.style = "display:none"

        if (data.weather[0].main == "Clouds") {
            image.src = "cloudy.svg"
        }
        else if (data.weather[0].main == "Rain") {
            image.src = "rainy-1.svg"
        }
        card.style = "height:540px ; transition:height 0.5s"
        weatherStatus.style = "display:block"
    }
}

btn.addEventListener("click", function () {
    checkWeather(search.value);
});

