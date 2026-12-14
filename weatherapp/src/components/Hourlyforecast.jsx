
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { DynamicIcon } from "lucide-react/dynamic";
import { CityContext } from "../Context/CityContext";

function HourlyForecast() {

    const { selectedCity } = useContext(CityContext);

    const [forecast, setForecast] = useState([]);
    const [timezone, setTimezone] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        if (
            selectedCity?.latitude == null ||
            selectedCity?.longitude == null
        ) return;

        setLoading(true);
        setError("");
        setForecast([]);

        axios.get("https://api.open-meteo.com/v1/forecast", {
            params: {
                latitude: selectedCity.latitude,
                longitude: selectedCity.longitude,
                hourly: "temperature_2m,weather_code",
                forecast_hours: 24,
                timezone: "auto",
                timeformat: "unixtime"
            }
        })
        .then((res) => {

            const hourlyData = res.data.hourly;
            const cityTimezone = res.data.utc_offset_seconds;

            setTimezone(cityTimezone);

            // Get the current hour in the forecast
            const currentTimestamp = Math.floor(Date.now() / 1000);

            const startIndex = hourlyData.time.findIndex(
                (time) => time >= currentTimestamp
            );

            // Get the next 24 hourly forecasts
            const next24Hours = hourlyData.time
                .slice(startIndex, startIndex + 24)
                .map((time, index) => {

                    const actualIndex = startIndex + index;

                    return {
                        time: time,
                        temperature: hourlyData.temperature_2m[actualIndex],
                        weatherCode: hourlyData.weather_code[actualIndex]
                    };

                });

            setForecast(next24Hours);

            console.log("Hourly forecast:", next24Hours);

        })
        .catch((err) => {

            console.log("Hourly forecast error:", err.response?.data || err.message);
            setError("Unable to load hourly forecast.");

        })
        .finally(() => {
            setLoading(false);
        });

    }, [selectedCity.latitude, selectedCity.longitude]);


    // Get weather icon based on Open-Meteo weather code
    function getWeatherIcon(code) {

        if (code === 0) {
            return "sun";
        }
        else if (code <= 3) {
            return "cloud-sun";
        }
        else if (code === 45 || code === 48) {
            return "cloud-fog";
        }
        else if (code >= 51 && code <= 57) {
            return "cloud-drizzle";
        }
        else if (code >= 61 && code <= 67 || code >= 80 && code <= 82) {
            return "cloud-rain";
        }
        else if (code >= 71 && code <= 77 || code >= 85 && code <= 86) {
            return "cloud-snow";
        }
        else if (code >= 95) {
            return "cloud-lightning";
        }

        return "cloud";
    }


    if (loading) {
        return (
            <div className="hourly-forecast">
                Loading hourly forecast...
            </div>
        );
    }

    if (error) {
        return (
            <div className="hourly-forecast">
                {error}
            </div>
        );
    }

    return (

        <div className="hourly-forecast">

            <h2 className="text-2xl font-black">Hourly Forecast</h2>

            <div className="hourly-forecast-list">

                {forecast.map((item, index) => {

                    // Convert UTC timestamp to searched city's local time
                    const localTime = new Date(
                        (item.time + timezone) * 1000
                    );

                    const hour = localTime.getUTCHours();

                    const formattedHour = `${hour.toString().padStart(2, "0")}:00`;

                    return (

                        <div className="hourly-card" key={item.time}>

                            <p className="hourly-time">
                                {index === 0 ? "Now" : formattedHour}
                            </p>

                            <DynamicIcon
                                name={getWeatherIcon(item.weatherCode)}
                                size={28}
                            />

                            <h3 className="hourly-temperature">
                                {Math.round(item.temperature)}°C
                            </h3>

                        </div>

                    );

                })}

            </div>

        </div>

    );
}

export default HourlyForecast;
