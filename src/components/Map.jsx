import {MapContainer,TileLayer,Marker,Popup, useMapEvents, useMap} from 'react-leaflet'
import styles from "./Map.module.css"
import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'


export default function Map(){

  const [mapPosition, setMapPositioin] = useState([51.505,-0.09])
  const [searchParam] = useSearchParams()
  
  const lat = searchParam.get("lat")
  const lng = searchParam.get("lng")

  useEffect(()=>{
    if(lat && lng){
      setMapPositioin([lat,lng])
    }
  },[lat,lng])


  return(
    <div className={styles.mapContainer}>
      <MapContainer 
        center={mapPosition} 
        zoom={8} 
        scrollWheelZoom={true}
        className={styles.map}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
          <Marker position={mapPosition}>
            <Popup>lat: {mapPosition[0]} and long {mapPosition[1]}</Popup>
          </Marker>  
        <DetectClick/>
        <ChangeCenter position={mapPosition}/>
      </MapContainer>
    </div>   
  )
}

function ChangeCenter({position}){
  const map = useMap()
  map.setView(position)
  return null
}

function DetectClick(){

  const navigate = useNavigate()

  useMapEvents({
    click: (e) => {
      const {lat,lng} = e.latlng
      navigate(`?lat=${lat}&lng=${lng}`)
    } 
  })
}


