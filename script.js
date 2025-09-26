const apiKey = "eee6f6ff0fc8f951e6c8789a97e11a0f";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherDiv = document.querySelector(".weather");
const errorDiv = document.querySelector(".error");
const card = document.querySelector("#card");
const body = document.body;
const animationContainer = document.querySelector(".weather-animation");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        const data = await response.json();

        animationContainer.innerHTML = ''; // clear previous animations

        if (data.cod === "404") {
            weatherDiv.style.display = "none";
            errorDiv.style.display = "block";
            card.style.background = "#333";
            body.style.background = "#222";
            return;
        }

        errorDiv.style.display = "none";
        weatherDiv.style.display = "block";

        document.querySelector(".city").innerText = data.name;
        document.querySelector(".temp").innerText = Math.round(data.main.temp) + "°c";
        document.querySelector(".humidity-value").innerText = data.main.humidity + "%";
        document.querySelector(".wind-value").innerText = data.wind.speed + " km/h";

        const weatherIcon = document.querySelector(".weather-icon");
        const weatherMain = data.weather[0].main;
        const windSpeed = data.wind.speed;

        // Reset defaults
        card.style.background = "#333";
        body.style.background = "#222";
        weatherIcon.src = "images/weather.png";

        switch(weatherMain){
            case "Rain":
                weatherIcon.src = "images/rain.png";
                card.style.background = "linear-gradient(135deg,#4e54c8,#8f94fb)";
                body.style.background = "#5a67d8";
                createRain();
                break;
            case "Clouds":
                weatherIcon.src = "images/cloud.png";
                card.style.background = "linear-gradient(135deg,#bdc3c7,#2c3e50)";
                body.style.background = "#2c3e50";
                createClouds();
                break;
            case "Clear":
                weatherIcon.src = "images/clear.png";
                card.style.background = "linear-gradient(135deg,#f7971e,#ffd200)";
                body.style.background = "#fbb034";
                createSun();
                break;
            case "Snow":
                weatherIcon.src = "images/snow.png";
                card.style.background = "linear-gradient(135deg,#83a4d4,#b6fbff)";
                body.style.background = "#83a4d4";
                createSnow();
                break;
            default:
                weatherIcon.src = "images/weather.png";
        }

        if(windSpeed > 10){ createWind(); }

    } catch (error) {
        alert("Something went wrong!");
        console.error(error);
    }
}

// Search button
searchBtn.addEventListener("click", () => {
    const city = searchBox.value.trim();
    if(city) checkWeather(city);
});

// Enter key
searchBox.addEventListener("keyup", (e) => {
    if(e.key === "Enter"){
        const city = searchBox.value.trim();
        if(city) checkWeather(city);
    }
});

// Animations
function createRain(){
    for(let i=0;i<50;i++){
        const drop = document.createElement('div');
        drop.classList.add('rain');
        drop.style.left = Math.random()*100+'%';
        drop.style.animationDuration = (0.5 + Math.random()*0.5)+'s';
        drop.style.height = (10 + Math.random()*15)+'px';
        animationContainer.appendChild(drop);
    }
}

function createSnow(){
    for(let i=0;i<30;i++){
        const flake = document.createElement('div');
        flake.classList.add('snow');
        flake.style.left = Math.random()*100+'%';
        flake.style.animationDuration = (2 + Math.random()*2)+'s';
        animationContainer.appendChild(flake);
    }
}

function createClouds(){
    for(let i=0;i<3;i++){
        const cloud = document.createElement('div');
        cloud.classList.add('cloud');
        cloud.style.top = (10 + i*30)+'px';
        cloud.style.animationDuration = (15 + i*5)+'s';
        animationContainer.appendChild(cloud);
    }
}

function createSun(){
    for(let i=0;i<12;i++){
        const ray = document.createElement('div');
        ray.classList.add('sun-ray');
        ray.style.transform = `rotate(${i*30}deg) translateX(60px)`;
        animationContainer.appendChild(ray);
    }
}

function createWind(){
    for(let i=0;i<20;i++){
        const line = document.createElement('div');
        line.classList.add('wind-line');
        line.style.top = Math.random()*100+'%';
        line.style.left = Math.random()*100+'%';
        line.style.animationDuration = (0.3 + Math.random()*0.5)+'s';
        animationContainer.appendChild(line);
    }
}
