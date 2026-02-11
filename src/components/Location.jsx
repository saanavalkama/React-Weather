import { useWeather } from "../contexts/weatherContext"
import styles from './Location.module.css'
import { useAuth } from "../contexts/authContext"
import { useFavorites } from "../contexts/favoritesContext"

export default function Location(){

  const {weather} = useWeather()
  const {user} = useAuth()
  const {addFav, isFav} = useFavorites()

  function handleAddFavorite(){
    if(!weather) return
    addFav(weather.name, weather.lat, weather.lon)
  }

  const isFavorite = isFav(weather?.lat, weather?.lon)

  
  

  return(
    <div className={styles.location}>
      <div>
        <h2>{weather?.name}</h2>
        {user && !isFavorite && <button onClick={handleAddFavorite}>Add to favorite</button>}
        {user && isFavorite && <p>Already in favorites</p>}
      </div>
      <div>
        <h4>{weather.lat}&deg;</h4>
        <h4>{weather.lon}&deg;</h4>
      </div>
    </div>
  )
}