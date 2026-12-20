
function getWeather() {

    let city = document.getElementById("city").value;

    if (city == "") {
        alert("Please enter your city name!");
        return;
    }

    let apiKey = "YOUR_API_KEY";;

    let url = "https://api.openweathermap.org/data/2.5/weather?q="
        + city + "&appid=" + apiKey + "&units=metric";

    fetch(url)
        .then(response => response.json())
        .then(data => {

            if (data.cod != 200) {
    document.getElementById("result").innerHTML =
        "Error: " + data.message;
    return;
}

            document.getElementById("result").innerHTML =
                "<h2>🌍 " + data.name + "</h2>" +
                "<h1>🌡️ " + data.main.temp + "°C</h1>" +
                "<p>☁️ " + data.weather[0].description + "</p>" +
                "<p>💧 Humidity: " + data.main.humidity + "%</p>";

        })
        .catch(error => {
            alert("Something went wrong!");
        });
}
