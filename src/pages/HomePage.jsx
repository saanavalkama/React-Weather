import Header from '../components/Header'
import Footer from '../components/Footer'
import PageNav from '../components/PageNav'
import { Link } from 'react-router-dom'
import styles from './HomePage.module.css'
import { useLocation } from '../contexts/locationContext'


export default function HomePage(){

  const {lat,lng} = useLocation()


  return(
    <div className={styles.homepage}>
      <Header />
      <PageNav />
      <div className={styles.content}>
        <h2>Welcome to the weather app</h2>
        <h3>Your next adventure starts with the forecast — check the weather near you!</h3>
        <Link to={`app/?lat=${lat}&lng=${lng}`}>Check weather</Link>
      </div>
      <Footer />
    </div>
  )
}