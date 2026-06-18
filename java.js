const weatherForm = document.querySelector('.weatherForm');
const cityInput = document.querySelector('.cityInput');
const card = document.querySelector('.card');
const apikey = "63d0d6f4332beda1f6d3e9ab215ad052";

weatherForm.addEventListener("submit", async event => {
    event.preventDefault(); //  like the page refreshes everythime we submit ( normal thing that happens in form) so we prevent that from happening
    const city =cityInput.value;
    if(city){
        try{
            const weatherdata = await getWeatherData(city);
            displayWeatherInfo(weatherdata);
        }
        catch(error){
            displayError("Error fetching weather data");
            console.error(error);
        }

    }
    else{
        displayError("Please enter a city");
    }
});

async function getWeatherData(city){
    const apiUrl =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;//Built-in API request by city name
    const response =await fetch(apiUrl);

    if (!response.ok){
        throw new Error("Error fetching weather data");  // yo khalko part always return when we have to retrieve data from API 
    }

    const data = await response.json();
return data;
}

function displayWeatherInfo(data){

    const {
        name : city ,
        main : {temp, humidity},
        weather : [{id, description}]} = data;

        card.textContent       = "";
        card.style.display = "flex";

        const cityDisplay = document.createElement("h2");
        const tempDisplay = document.createElement("p");
        const humidityDisplay = document.createElement("p");
        const descDisplay = document.createElement("p");
        const weatherEmoji = document.createElement("p");

        cityDisplay.textContent = `City: ${city}`;
        tempDisplay.textContent = `Temperature: ${temp}K`;
        humidityDisplay.textContent = `Humidity: ${humidity}%`;
        descDisplay.textContent = `Description: ${description}`;
        weatherEmoji.textContent = getWeatherEmoji(id);

        cityDisplay.classList.add("cityDisplay");
        tempDisplay.classList.add("tempDisplay");
        humidityDisplay.classList.add("humidityDisplay");
        descDisplay.classList.add("descDisplay");
        weatherEmoji.classList.add("weatherEmoji"); 

        card.appendChild(cityDisplay);
        card.appendChild(tempDisplay);
        card.appendChild(humidityDisplay);
        card.appendChild(descDisplay);
        card.appendChild(weatherEmoji);
    }

    
;

function getWeatherEmoji(weatherId){
    switch(true){
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️";
        case (weatherId >= 300 && weatherId < 400):
            return "🌧️";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case (weatherId >= 600 && weatherId < 700):
            return "❄️";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case (weatherId === 800):
            return "☀️";
        case (weatherId >= 801 && weatherId < 810):
            return "☁️";
        default:
            return "❓";
    }
};

function displayError(message){
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message; //Safely injects your text string ("Please enter a city") inside that new paragraph tag.
    errorDisplay.classList.add("errorDisplay"); //acess the errorDisplay class in css and add const errorDisplay that has new <P> , and the effect is shared over on that newly created <P> tag
    card.textContent="";
    card.style.display="flex";
    card.appendChild(errorDisplay); //Up until this exact line runs, your styled <p> tag exists only in your computer's temporary memory (RAM). It is floating in the background, invisible.
                                   //appendChild takes that floating element and physically inserts it inside your <div class="card"> element on the actual page.
}