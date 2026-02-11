import styles from './ForecastDay.module.css'
import { useSettings } from '../contexts/settingsContext'

export default function ForecastDay({forecast}){

  const {isMetric} = useSettings()

  if(!forecast){
    return null
  }

  const date = forecast.date

  const formatDate =(date) => {
  return new Intl.DateTimeFormat("en",{
    weekday:"long"
  }).format(new Date(date))
}


  return(
    <div className={styles.day}>
        <h4>{formatDate(date)}</h4>
        <img src={forecast.day.condition.icon} alt={forecast?.day?.condition?.icon} />
        <h4>{isMetric ? forecast.day.avgtemp_c : forecast.day.avgtemp_f}{isMetric ? "°C" : "°F"}</h4>
    </div>
  )
}