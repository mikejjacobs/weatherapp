const userInput = document.getElementById('weather-input'); //The bar to type in the city name
const weatherResults = document.getElementById('weather-results'); //The section where results are displayed
const submitButton = document.getElementById('lookup-weather-button'); //The lookup weather button
const unitSelector = document.getElementById('unit-selector'); //Selecting celcius or fahrenehit
const weatherForm = document.getElementById('input-container'); //Select the form

userInput.placeholder = "e.g. Newark, NJ, US";
const apiKey = '14ba8ddf094218fc81a80302a18de136';

const buildApiUrl = (city, unit) => {
    return `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${unit}`;
};

const toTitleCase = (str) => { //Converts the output string to title case
    return str.split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

const fetchWeather = (event) => { //Calls the API to get the weather data
    if (event && event.type === 'submit') { 
        event.preventDefault(); //prevents the form from refreshing the page
    }

    const city = userInput.value.trim(); //Trims user input
    const currentUnit = unitSelector.value; //Gets users selection of celcius or fahrenheit
    
    if (!city) { //If the city does not exist throw this message
        //Don't show the error is the units are changed with no city info entered
        if (event && event.type !== 'submit') return;
        weatherResults.innerText = 'Please enter a city name.';
        return;
    }

    const apiUrl = buildApiUrl(city, currentUnit); //Constructs the API URL using the city and unit
    submitButton.disabled = true; //Disable the submit button while data is being fetched
    userInput.disabled = true; //Disable input to prevent changes during fetch
    unitSelector.disabled = true; //Disable selector to prevent race conditions
    weatherResults.innerText = 'Loading...'; //Show this while the API fetches the data

    fetch(apiUrl) //Fetch the data from the API
        .then(response => response.json()) //Convert to JSON format
        .then(data => {
            if (Number(data.cod) === 200) { //Check that everything loaded ok. Convert to number in case it returns string.
                const unitSymbol = currentUnit === 'imperial' ? '°F' : '°C'; //Display °F or °C depending on the dropdown selection
                const description = toTitleCase(data.weather[0].description); //Convert the lowercase description data to title case
                //Display the result in the weather-result div
                weatherResults.innerHTML = `The weather for ${data.name}, ${data.sys.country}:<hr />${description}<br />Temperature:  ${data.main.temp}${unitSymbol}`;
            } else {
                const errorMsg = data.message ? toTitleCase(data.message) : 'Unknown Error';
                weatherResults.innerText = `Error: ${errorMsg}`; //Show the error message if the city isn't found
            }
        })
        .catch(error => { //Error when fetching the data
            console.error('Error fetching weather:', error);
            weatherResults.innerText = 'Network error. Please check your internet connection.';
        })
        .finally(() => { //Always run this to re-enable controls
            submitButton.disabled = false; 
            userInput.disabled = false;
            unitSelector.disabled = false;
        });
}

unitSelector.addEventListener('change', fetchWeather); //Update the result if the unit is changed
weatherForm.addEventListener('submit', fetchWeather); //Update the result if the "Look up weather" button is clicked (form submission)