import { useEffect, useState } from "react"
import "./App.css"
import Sun from "./assets/sun.png"
import Cloud from "./assets/rain_with_cloud.png"
import Thunder from "./assets/thunder.png"
// import Tornado from "./assets/Tornado.png"


const App = () => {
  const [cityName, setCityName] = useState("");
  const [temp, setTemp] = useState("")
  const [history, setHistory] = useState([]);
  const [feelsLike, setFeelsLike] = useState("");
  const [weatherName, setWeatherName] = useState("")
  const API_KEY = "e3e150c49696a166ef71f25727d53412"

  const fetchWeather = async () => {
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`)
      const data = await response.json();
      setTemp(data.main.temp);
      setFeelsLike(data.main.feels_like);
      setWeatherName(data.weather[0].main)
      setHistory((prev) =>
        [
          ...prev,
          {
            name: cityName,
            temp: temp,
          }
        ]
      );
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    console.log("history", history);
  }, [history])
  const weatherImg = {
    Clouds: Cloud,
    Clear: Sun,
    Rain: Thunder,
  }
  const weatherImage = weatherImg[weatherName] || Sun



  return (
    <>
      <div className="container">
        <div className="card">
          {/* <div className="card-container"> */}
            <h3>14 June, 2026</h3>
            <div className="city">{cityName}</div>
            <img src={weatherImage} alt="" width={200} />
            <h4>{temp}</h4>
            {
              feelsLike ? <span>Feels like: {feelsLike}</span> : null
            }

            <h5>{weatherName}</h5>
            <div className="btn-container">
              <input className="input-box" type="text" name="city" value={cityName} id="city" placeholder="Enter a city name"
                onChange={(e) => setCityName(e.target.value)}
              />
              <button className="btn" onClick={fetchWeather}>Get Weather</button>

            </div>
          {/* </div> */}

          {/* <div className="history-container">
            <h2>History</h2>

            {
              history.map((item, index) => (
                <p key={index}>{item.name}</p>
              ))
            }

          </div> */}
        </div>
      </div >
    </>
  )
}

export default App