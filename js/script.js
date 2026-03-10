const apiKey = "c82f5225afd6c18ec4fdeba930fc2cb0"

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const temp = document.getElementById("temp");
const cityName = document.getElementById("cityName");
const description = document.getElementById("description");
const icon = document.getElementById("icon");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const startBtn = document.getElementById("startBtn");
const startPage = document.getElementById("startPage");
const weatherApp = document.getElementById("app");

startBtn.addEventListener("click",()=>{

startPage.style.display="none";
weatherApp.style.display="block";

});

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") {
        localStorage.removeItem("lastCity");
        clearWeather();
        return;
    }
    handleWeather(city);
});

cityInput.addEventListener("input", (e) => {

    const value = e.target.value;
    if (value === "") {
        localStorage.removeItem("lastCity");
        clearWeather();

    }
});


const handleWeather = async (city) => {
    try {

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);
        const data = await response.json();
        displayWeather(data);
        localStorage.setItem("lastCity", city);
    }

    catch (error) {
        alert("City not found");
        console.log(error);

    }
}


const displayWeather = (data) => {

    temp.innerText = `${data.main.temp} °C`;
    cityName.innerText = data.name;
    description.innerText = data.weather[0].description;
    const iconCode = data.weather[0].icon
    icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    humidity.innerText = `Humidity: ${data.main.humidity}%`;
    wind.innerText = `Wind Speed: ${data.wind.speed} m/s`;

}

window.addEventListener("load", () => {
    const savedCity = localStorage.getItem("lastCity");
    if (savedCity) {
        handleWeather(savedCity);
    }
});

const clearWeather = () => {
    temp.innerText = "";
    cityName.innerText = "";
    description.innerText = "";
    icon.src = "";
    humidity.innerText = "";
    wind.innerText = "";

}