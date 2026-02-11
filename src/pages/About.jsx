import Header from "../components/Header";
import PageNav from "../components/PageNav";
import Footer from "../components/Footer";
import styles from './About.module.css'

export default function About(){
  return(
    <div className={styles.about}>
      <Header />
      <PageNav />
      <div className={styles.content}>
        <h2>Don’t let the weather catch you off guard — see what’s coming today.</h2>
        <p>A demo weather app built for my bachelor’s thesis — 
            exploring the differences between React and Angular 
            in building modern Single Page Applications. Users 
            can view live weather data from an interactive map 
            or search by city name, and registered users can 
            save their favorite locations for easy access.
        </p>
      </div>
      <Footer />
    </div>
  )
}