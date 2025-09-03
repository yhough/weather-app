async function getWeather(){
    let input = document.getElementById("cityInput").value;
    const weatherDataSection = document.getElementById("weatherResult");
    weatherDataSection.style.display = "block";
    const apiKey = "99bcbb7bba069b568a5d86ea756e3645";

    if(input =="" || input == null){
        weatherDataSection.innerHTML=`
        <div>
            <h2>Empty Input</h2>
            <p>Please enter a valid city name.</p>
        </div>
        `;

        return;
     
    }

    async function getLonAndLat(){
        const countryCode=1; //for USA
        const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${input.replace(" ", "%20")},${countryCode}&limit=1&appid=${apiKey}`;
        const response = await fetch(geocodeURL);
        if (!response.ok) {
        console.log("Bad response! ", response.status);
        return;
    }
        const data = await response.json();
        if(data.length === 0){
            weatherDataSection.innerHTML=`
            <div>
                <h2>City Not Found</h2>
                <p>Please enter a valid city name.</p>
            </div>
            `;
            return;
        } else {
            return data[0];

    }
}
    
    async function getWeatherData(lat, lon){
        const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;
        const response = await fetch(weatherURL);
        if (!response.ok) {
            console.log("Bad response! ", response.status);
            return;
        }
        const data = await response.json();
        weatherDataSection.style.display="flex";
        weatherDataSection.innerHTML=`
        <div>
            <h2>Weather in ${data.name}, ${data.sys.country}</h2>
            <p>Temperature: ${Math.round(data.main.temp - 273.15)}°C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        </div>
        `;
    }

document.getElementById("cityInput").value = "";
const geocodeData = await getLonAndLat();
getWeatherData(geocodeData.lat, geocodeData.lon);
}