// src/components/Weather.jsx

import { useEffect, useState } from "react";
import axios from "axios";
import "./Weather.css";

function Weather() {
  const [city, setCity] = useState("Chennai");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dateTime, setDateTime] = useState("");

  const apiKey = "YOUR_API_KEY";

  // LIVE CLOCK
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      setDateTime(
        now.toLocaleString("en-IN", {
          weekday: "long",
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // DEFAULT WEATHER
  useEffect(() => {
    getWeather("Chennai");
  }, []);

  const getWeather = async (searchCity) => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${apiKey}&units=metric`
      );

      setWeather(response.data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError("City not found");
      setWeather(null);
    }
  };

  const handleSearch = () => {
    if (city.trim() === "") {
      setError("Please enter city name");
      return;
    }

    getWeather(city);
  };

  // ENTER KEY SEARCH
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="container">
      <div className="weather-card">

        <h1 className="title">Weather Report</h1>

        <p className="date">{dateTime}</p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button onClick={handleSearch}>
            Search
          </button>
        </div>

        {loading && <h3>Loading...</h3>}

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-info">

            <h2>
              {weather.name}, {weather.sys.country}
            </h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <h1 className="temp">
              {Math.round(weather.main.temp)}°C
            </h1>

            <p className="weather-type">
              {weather.weather[0].main}
            </p>

            <div className="details">

              <div className="box">
                <h4>Feels Like</h4>
                <p>{weather.main.feels_like}°C</p>
              </div>

              <div className="box">
                <h4>Humidity</h4>
                <p>{weather.main.humidity}%</p>
              </div>

              <div className="box">
                <h4>Wind Speed</h4>
                <p>{weather.wind.speed} km/h</p>
              </div>

              <div className="box">
                <h4>Pressure</h4>
                <p>{weather.main.pressure} hPa</p>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;