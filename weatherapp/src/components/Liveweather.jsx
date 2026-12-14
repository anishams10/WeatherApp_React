
import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { DynamicIcon } from "lucide-react/dynamic";
import { CityContext } from "../Context/CityContext";

function LiveWeather() {

    const { selectedCity } = useContext(CityContext);

    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const weatherBackgrounds = {
        Clear: {
            day: "https://images.unsplash.com/photo-1469362102473-8622cfb973cd?auto=format&fit=crop&w=1600&q=85",
            night: "https://images.unsplash.com/photo-1507275016429-544fc0875edd?auto=format&fit=crop&w=1600&q=85"
        },
        Clouds: {
            day: "https://images.unsplash.com/photo-1503494201477-5e04f651cfe5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

            night: "https://images.unsplash.com/photo-1591537580018-04f735250c5f?auto=format&fit=crop&w=1600&q=85"
        },
        Rain: {
            day: "https://images.unsplash.com/photo-1742183635084-64c141301176?auto=format&fit=crop&w=1600&q=85",
            night: "https://images.unsplash.com/photo-1741034793665-64c8afcf6c23?auto=format&fit=crop&w=1600&q=85"
        },
        Fog: {
            day: "https://images.unsplash.com/photo-1502136928196-0ebd524bdf97?auto=format&fit=crop&w=1600&q=85",
            night: "https://images.unsplash.com/photo-1741061467303-548c673a989e?auto=format&fit=crop&w=1600&q=85"
        }
    };

    // Get weather forecast
    useEffect(() => {

        if (!selectedCity?.name) return;

        setLoading(true);
        setError("");
        setWeatherData(null);

        axios.get("https://api.openweathermap.org/data/2.5/forecast", {
            params: {
                q: selectedCity.name,
                units: "metric",
                cnt: 7,
                appid: import.meta.env.VITE_OPENWEATHER_API_KEY
            }
        })
        .then((res) => {
            console.log("Weather API response:", res.data);
            setWeatherData(res.data);
        })
        .catch((err) => {
            console.log("Weather API error:", err.response?.data || err.message);
            setError("Unable to get weather information.");
        })
        .finally(() => {
            setLoading(false);
        });

    }, [selectedCity.name]);

    if (loading) {
        return <div className="weather-container glass-card">Loading weather...</div>;
    }

    if (error) {
        return <div className="weather-container glass-card">{error}</div>;
    }

    if (!weatherData?.list?.length) return null;

    // Get the first forecast entry
    const currentWeather = weatherData.list[0];

    // Weather information
    const weather = currentWeather.weather[0].main;
    const description = currentWeather.weather[0].description;

    // Get searched city's forecast time
    const cityTimezone = weatherData.city.timezone;

    const cityTime = new Date(
        (currentWeather.dt + cityTimezone) * 1000
    );

    const hour = cityTime.getUTCHours();

    // Check whether it is day or night in the searched city
    const timeOfDay = hour >= 6 && hour < 18 ? "day" : "night";

    const temp = Math.round(currentWeather.main.temp);
    const feelsLike = Math.round(currentWeather.main.feels_like);
    const humidity = currentWeather.main.humidity;
    const windSpeed = currentWeather.wind.speed;
    const pressure = currentWeather.main.pressure;
    const visibility = currentWeather.visibility / 1000;

    // Select background based on weather
    let backgroundType;

    if (["Drizzle", "Thunderstorm", "Snow"].includes(weather)) {
        backgroundType = "Rain";
    }
    else if (["Mist", "Haze", "Fog", "Smoke"].includes(weather)) {
        backgroundType = "Fog";
    }
    else {
        backgroundType = weatherBackgrounds[weather] ? weather : "Clouds";
    }

    const backgroundImage = weatherBackgrounds[backgroundType][timeOfDay];

    return (
        <div
            className="weather-container rounded-2xl w-full bg-linear-to-b from-blue-950"
            style={{
                backgroundImage: `
                    linear-gradient(
                        rgba(10, 30, 60, 0.15),
                        rgba(10, 30, 60, 0.35)
                    ),
                    url(${backgroundImage})
                `
            }}
        >

            <div className="weather-main ">

                <p className="greeting">
                    {timeOfDay === "day" ? "Good Day!" : "Good Evening!"}
                </p>

                <h1 className="temperature">{temp}°C</h1>

                <h2 className="weather-description">
                    {description}
                </h2>

                <p className="feels-like">
                    Feels like {feelsLike}°C
                </p>

            </div>

            <div className="weather-details">

                <div className="weather-detail">
                    <DynamicIcon name="droplets" size={28}/>
                    <div>
                        <p>Humidity</p>
                        <h3>{humidity}%</h3>
                    </div>
                </div>

                <div className="weather-detail">
                    <DynamicIcon name="wind" size={28}/>
                    <div>
                        <p>Wind Speed</p>
                        <h3>{windSpeed} m/s</h3>
                    </div>
                </div>

                <div className="weather-detail">
                    <DynamicIcon name="gauge" size={28}/>
                    <div>
                        <p>Pressure</p>
                        <h3>{pressure} hPa</h3>
                    </div>
                </div>

                <div className="weather-detail">
                    <DynamicIcon name="eye" size={28}/>
                    <div>
                        <p>Visibility</p>
                        <h3>{visibility} km</h3>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default LiveWeather;
