
import { useSearchParams } from "react-router-dom"
import { useWeather } from "../contexts/weatherContext"
import { useEffect } from "react"
import Spinner from "./Spinner"
import Forecast from "./Forecast"
import Location from "./Location"
import CurrentWeather from "./CurrentWeather"
import styles from './Dashboard.module.css'
import AppNav from "./AppNav"
import { useLocation } from "../contexts/locationContext"

export default function Dashboard(){

  
  const {isLoadingWeather} = useWeather()
  const {setCoordinates} = useLocation()
  const [searchParam] = useSearchParams()

  const lat = searchParam.get("lat")
  const lng = searchParam.get("lng")

  useEffect(()=>{
    if(lat && lng){
      setCoordinates(lat,lng)
    }
  },[lat,lng])

  if(isLoadingWeather){
    return <Spinner />
  }

  return(
    <div className={styles.dashboard}>
      <Location />
      <CurrentWeather />
      <Forecast />
    </div>
  )
}