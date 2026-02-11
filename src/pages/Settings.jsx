import Header from "../components/Header"
import Footer from "../components/Footer"
import PageNav from "../components/PageNav"
import { useSettings } from "../contexts/settingsContext"


export default function Settings(){

    const {unit, setUnit} = useSettings()

    

    return( 
        <div className="settings">
            <Header />
            <PageNav />
            <h1>Settings</h1>
            <label>metric</label>
            <input 
                type="radio" 
                id="metric" 
                name="units" 
                value="metric"
                onChange={(e)=>setUnit(e.target.value)}
                checked={unit === "metric"}
                />
            <label>imperial</label>
            <input 
                type="radio" 
                id="imperial" 
                name="units" 
                value="imperial" 
                onChange={(e)=>setUnit(e.target.value)}
                checked={unit === "imperial"}
                />      
            <Footer />
        </div>
    )
}