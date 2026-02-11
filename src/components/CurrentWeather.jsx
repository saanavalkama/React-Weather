import { useWeather } from "../contexts/weatherContext"
import styles from './CurrentWeather.module.css'
import { useSettings } from "../contexts/settingsContext"

export default function CurrentWeather(){

  const {weather} = useWeather()
  const {isMetric} = useSettings()

  console.log(weather)


  if(!weather){
    return null
  }

  return(
    <div className={styles.current}>
      <div className={styles.content}>
        <h4>{isMetric ? weather.temp_c : weather.temp_f}
          {isMetric ? "°C" : "°F"}
        </h4>
      </div>
      <div className={styles.content}>
        <img src={weather?.icon} alt="current weather as icon" />
      </div>
      <div className={styles.content}>
        <h4>
          <span>humidity</span>
          <span>{weather?.humidity}%</span>
        </h4>
      </div>
      <div className={styles.content}>
        <h4>
          <span>wind</span>
          <span>{isMetric? weather.wind_kph : weather.wind_mph}
          {isMetric ? " kph" : " mph"}
          </span>
        </h4>
      </div>
    </div>
  )
}