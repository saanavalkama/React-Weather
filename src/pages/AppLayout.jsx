import Footer from '../components/Footer'
import Header from '../components/Header'
import Map from '../components/Map'
import styles from "./AppLayout.module.css"
import Search from '../components/Search'
import AppNav from '../components/AppNav'
import PageNav from '../components/PageNav'
import Dashboard from '../components/Dashboard'

export default function AppLayout(){
  return(
    <div className={styles.app}>
      <Header />
      <PageNav />
      <AppNav />
      <div className={styles.content}>
        <Map />
        <Dashboard />
      </div>
      <Search />
      <Footer />
    </div>  
  )
}