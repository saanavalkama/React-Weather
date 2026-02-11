import { useWeather } from "../contexts/weatherContext";
import ForecastDay from "./ForecastDay";
import styles from './Forecast.module.css'

export default function Forecast(){

  const {weather} = useWeather()

  const forecastday = weather?.forecastDays

  return(
    <div className={styles.forecast}>
      <h2>Forecast</h2>
      <div className={styles.content}>
        <ForecastDay forecast={forecastday?.[0]} />
        <ForecastDay forecast={forecastday?.[1]} />
        <ForecastDay forecast={forecastday?.[2]} />
      </div>
    </div>
  )

}

