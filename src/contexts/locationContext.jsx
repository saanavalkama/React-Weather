import { createContext, useReducer, useContext} from "react";

const LocationContext = createContext()

function LocationProvider({children}){
    
    const initialState = {
        lat: 51.505,
        lng: -0.09,
    }

    function reducer(state, action){
        switch(action.type){
          case 'SET_COORDINATES':
            return({
                ...state,
                lat: action.payload.lat,
                lng: action.payload.lng
            }) 
           default:
                throw new Error("Unknow action type")
        }
    }

    const [state, dispatch] = useReducer(reducer, initialState)

    const {lat, lng} = state

    function setCoordinates(latitude,longitude){
        if (lat === latitude && lng === longitude) return
        dispatch({type:'SET_COORDINATES', payload: {lat: latitude, lng: longitude}})
    }

    return(
        <LocationContext.Provider value={{lat,lng, setCoordinates}}>
            {children}
        </LocationContext.Provider>
        )
}
    
    function useLocation(){
        const context = useContext(LocationContext)
        if(context === undefined){
            throw new Error("WeatherContext was used outside its scope")
        }
        return context
    }
    
    // eslint-disable-next-line react-refresh/only-export-components
    export {LocationProvider, useLocation}



