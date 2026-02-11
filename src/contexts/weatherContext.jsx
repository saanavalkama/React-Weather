import { createContext, useContext, useEffect, useReducer } from "react";
import { getWeather } from "../services/getWeather";
import { useLocation } from "./locationContext";


const WeatherContext = createContext()

function WeatherProvider({children}){

  const {lat, lng} = useLocation()

  const initialState = {
    weather:[],
    isLoadingWeather: false,
    error: ""
  }

  function reducer(state,action){
    switch(action.type){
    
      case 'LOADING':
        return {
          ...state,
          isLoadingWeather: true
        }

      case 'WEATHER/LOADED':
        return{
          ...state,
          weather: action.payload,
          isLoadingWeather: false,
          error:""
        }

      case 'REJECTED':
        return {
          ...state,
          error: action.payload,
          isLoadingWeather: false
        }
        
      default:
        throw new Error("Unknown action type")
    }
  }

  
  const [state, dispatch] = useReducer(reducer, initialState)
  const {weather, isLoadingWeather, error} = state


  useEffect(()=>{

    if(!lat || !lng) return

    async function fetchWeather(){
      try{
        dispatch({type:'LOADING'})
        const data = await getWeather(lat,lng)
        if (!data) throw new Error("No data returned from weather API")
        dispatch({type:'WEATHER/LOADED',payload:data})
      } catch(err) {
        dispatch({type:'REJECTED',payload:`loading weather failed. Error: ${err.message}`})
      } 
    }
    fetchWeather()
  },[lat,lng])



    return(
      <WeatherContext.Provider value={{weather, isLoadingWeather, error}}>
        {children}
      </WeatherContext.Provider>
    )
}

function useWeather(){
    const context = useContext(WeatherContext)
    if(context === undefined){
        throw new Error("WeatherContext was used outside its scope")
    }
    return context
}

// eslint-disable-next-line react-refresh/only-export-components
export {WeatherProvider, useWeather}