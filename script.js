const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".enterCity")
const title = document.querySelector(".title")
const box1 = document.querySelector(".box1");
const box2 = document.querySelector(".box2");
const forecast = document.querySelector(".forecast");
const temp2 = document.querySelector(".temp2");

const apiKey = "8a4a0f2404b903730ef6c501791ea1a9"; 

weatherForm.addEventListener("submit", async event => {
event.preventDefault();
const city = cityInput.value
if (city) {
try{
const weatherData = await getWeatherData(city); //await only works under async
displayWeatherInfo(weatherData)
}
catch(error){
console.log(error);
displayError(error);
}
}
else{
    displayError("Please enter a city")
    console.log("error")
}
});

async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
    const response = await fetch(apiUrl)
    console.log(response)
    if(!response.ok){
        throw new Error ("Could not fetch weather data")
    }
    return await response.json()
}
function displayWeatherInfo(data){
console.log(data)
const {name: city, 
        main: {temp, humidity}, 
            weather: [{description, id}]} = data;
          title.textContent = "";
          title.style.display = "flex";
           temp2.textContent = "";
        temp2.style.display = "flex";

           box2.textContent = "";
           box2.style.display = "flex";
     
           const cityDisplay = document.createElement("p");
           const tempDisplay = document.createElement("p");
            const humidityDisplay = document.createElement("p");
         
                 
             tempDisplay.textContent = `${Math.floor(temp - 273.15)}°`; //To convert Kelvin (K) to Celsius (°C), subtract 273.15 from the Kelvin temperature
             cityDisplay.textContent = city;
            humidityDisplay.textContent = `${humidity}%`;
          
            temp2.appendChild(tempDisplay);
          box2.appendChild(humidityDisplay);
           title.appendChild(cityDisplay);
            
            temp2.classList.add("temp2");
             box1.classList.add("box1");
           title.classList.add("title");
};

function getWeatherIcon(weatherId){

}
function displayError(message){

}