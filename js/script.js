
// Weather API
const weather = document.getElementById("weather");

async function loadWeather() {
    weather.textContent = "Loading weather...";

    try {
        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=41.59&longitude=-93.62&current=temperature_2m,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph"
        );

        if (!response.ok) {
            throw new Error("Weather request failed");
        }

        const data = await response.json();

        weather.textContent =
            data.current.temperature_2m + " °F | Wind: " +
            data.current.wind_speed_10m + " mph";

    } catch (error) {
        weather.textContent = "Weather unavailable. Please try again.";
    }
}

if (weather) {
    loadWeather();

    document.getElementById("refresh")
        .addEventListener("click", loadWeather);
}


// Air quality API
const airQuality = document.getElementById("air-quality");

async function loadAirQuality() {
    airQuality.textContent = "Loading air quality...";

    try {
        const response = await fetch(
            "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=41.59&longitude=-93.62&current=us_aqi"
        );

        if (!response.ok) {
            throw new Error("Air quality request failed");
        }

        const data = await response.json();
        const aqi = data.current.us_aqi;

        if (aqi == null) {
            throw new Error("Air quality data unavailable");
        }

        let level;

        if (aqi <= 50) {
            level = "Good";
        } else if (aqi <= 100) {
            level = "Moderate";
        } else if (aqi <= 150) {
            level = "Unhealthy for sensitive groups";
        } else if (aqi <= 200) {
            level = "Unhealthy";
        } else if (aqi <= 300) {
            level = "Very unhealthy";
        } else {
            level = "Hazardous";
        }

        airQuality.textContent = "Air Quality Index: " + aqi + " - " + level;

    } catch (error) {
        airQuality.textContent = "Air quality unavailable. Please try again.";
    }
}

if (airQuality) {
    loadAirQuality();

    document.getElementById("refresh-air")
        .addEventListener("click", loadAirQuality);
}


// Campus event search and filters
const search = document.getElementById("event-search");

if (search) {
    const category = document.getElementById("category");

    function filterEvents() {
        let count = 0;
        const searchText = search.value.trim().toLowerCase();

        document.querySelectorAll(".event").forEach(event => {

            const matchesSearch = event.textContent
                .toLowerCase().includes(searchText);

            const matchesCategory =
                category.value === "all" ||
                event.dataset.category === category.value;

            event.hidden = !(matchesSearch && matchesCategory);

            if (!event.hidden) {
                count++;
            }
        });

        document.getElementById("event-count").textContent =
            count === 0 ? "No matching events found." : count + " events found";
    }

    search.addEventListener("input", filterEvents);
    category.addEventListener("change", filterEvents);

    // Clear search and category filters
    document.getElementById("clear-events")
        .addEventListener("click", function () {
            search.value = "";
            category.value = "all";
            filterEvents();
            search.focus();
        });

    filterEvents();
}


// Campus location search
const building = document.getElementById("building");

if (building) {

    function filterBuildings() {
        let count = 0;

        document.querySelectorAll("#locations li").forEach(item => {

            item.hidden = !item.textContent.toLowerCase()
                .includes(building.value.trim().toLowerCase());

            if (!item.hidden) {
                count++;
            }
        });

        document.getElementById("building-count").textContent =
            count === 0 ? "No matching locations found." : count + " locations found";
    }

    building.addEventListener("input", filterBuildings);
    filterBuildings();
}
