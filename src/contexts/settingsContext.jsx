import { createContext, useState, useContext, useEffect} from "react";


const SettingsContext = createContext()

function SettingsProvider({children}){  
    const [unit, setUnit] = useState(()=>{
        return localStorage.getItem("unit") || "metric"
    })

    useEffect(()=>{
        localStorage.setItem("unit", unit)
    }, [unit])

    const isMetric = unit === "metric"
   

    return <SettingsContext.Provider value={{isMetric, setUnit, unit}}>
        {children}
    </SettingsContext.Provider>
}

function useSettings(){
    const context = useContext(SettingsContext)
    if(context === undefined){
        throw new Error("SettingsContext was used outside its scope")
    }
    return context
}

// eslint-disable-next-line react-refresh/only-export-components
export {SettingsProvider, useSettings}