// Quiz Data

const quiz = [
{
    question: "HTML stands for?",
    answer: "HyperText Markup Language"
}
];

// Display Question

document.getElementById("question").innerText =
quiz[0].question;

let score = 0;

// Check Answer

function checkAnswer(){

    let userAnswer =
    document.getElementById("answer").value;

    if(
        userAnswer.toLowerCase() ===
        quiz[0].answer.toLowerCase()
    ){
        score = 1;
    }
    else{
        score = 0;
    }

    document.getElementById("score").innerText =
    "Your Score: " + score + "/1";
}


// Weather Dashboard
// Uses Open-Meteo (No API Key Required)

async function getWeather(){

    const city =
    document.getElementById("city").value;

    if(city === ""){
        alert("Please enter a city");
        return;
    }

    try{

        // Get Coordinates

        const geoResponse =
        await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData =
        await geoResponse.json();

        if(!geoData.results){
            document.getElementById(
            "weatherResult"
            ).innerHTML =
            "City not found";
            return;
        }

        const lat =
        geoData.results[0].latitude;

        const lon =
        geoData.results[0].longitude;

        // Get Weather

        const weatherResponse =
        await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`
        );

        const weatherData =
        await weatherResponse.json();

        document.getElementById(
        "weatherResult"
        ).innerHTML = `
        <h3>${geoData.results[0].name}</h3>
        <p>Temperature:
        ${weatherData.current.temperature_2m}°C</p>
        `;

    }
    catch(error){

        document.getElementById(
        "weatherResult"
        ).innerHTML =
        "Error fetching weather data";

        console.log(error);
    }
}